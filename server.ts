import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Set maximum body parser size to 30mb for base64 images and videos
app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));

// Lazy initializer for GoogleGenAI
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY environment variable is missing. Please configure it in the Secrets panel."
    );
  }
  
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  
  return aiClient;
}

// API Routes

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY,
  });
});

// Analyze Image or Video to Reverse-Engineer AI Prompt
app.post("/api/analyze", async (req, res): Promise<any> => {
  try {
    const { fileType, fileData, fileMimeType, customInstructions } = req.body;

    if (!fileType || !fileData || !fileMimeType) {
      return res.status(400).json({
        error: "Missing required parameters: fileType, fileData, or fileMimeType are required.",
      });
    }

    const ai = getAiClient();

    // Optimize prompting for Prompt Engineering反推提示词
    const systemInstruction = `You are an expert AI Art Director, Prompt Engineer, and Creative Visionary. 
Your task is to analyze the provided ${fileType} (image or video frames) and reverse-engineer the exact, optimized text descriptions and prompts required to reproduce its style, subject, composition, mood, and camera setup in state-of-the-art AI generation models (such as Midjourney v6, Stable Diffusion XL, DALL-E 3, and Gemini).

Analyze the input in depth focusing on:
1. **Subject**: Detail the main scene, characters, props, actions, and materials.
2. **Style**: Identify the artistic genre, medium (e.g., 3D Render, analog photo, Ghibli anime, oil painting, surrealism, claymation), and the overall aesthetic vibe.
3. **Composition**: Describe the camera angle (e.g., extreme close-up, wide drone angle, bird's-eye view, eye-level), camera settings, aspect ratio, framing (e.g., rule of thirds, symmetric), and depth of field.
4. **Lighting**: Specify the lighting setup (e.g., moody neon, golden hour backlight, soft volumetric studio lights, lens flare).
5. **Colors**: List 4-5 dominant colors, including hex code strings and descriptive names.
6. **Optimized Prompts**:
   - **Midjourney**: Fully formatted Midjourney v6 prompt with descriptive tags, artistic mediums, and parameters like aspect ratios (e.g., --ar 16:9) or style controls (e.g., --style raw, --stylize 250).
   - **Stable Diffusion**: Formatted SDXL prompt emphasizing high-priority descriptive tokens, lighting keywords, rendering style tags, and quality tags.
   - **Natural Language (DALL-E 3/Gemini)**: Highly descriptive, natural, grammatical paragraph specifying the scene with vivid details.

${customInstructions ? `Special User Instruction: ${customInstructions}` : ""}`;

    const promptText = `Analyze this ${fileType} thoroughly. Extract all visual characteristics and return them as a JSON object adhering exactly to the requested schema. Provide your descriptions in polite, informative Chinese. Keep the generated optimized prompts in English (as AI models generate best in English) but explain them in Chinese.`;

    const filePart = {
      inlineData: {
        mimeType: fileMimeType,
        data: fileData, // Base64 string
      },
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [filePart, { text: promptText }],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING, description: "主体描述 (Chinese)" },
            style: { type: Type.STRING, description: "艺术风格与类型 (Chinese)" },
            composition: { type: Type.STRING, description: "画面构图与镜头视角 (Chinese)" },
            lighting: { type: Type.STRING, description: "光影设计与氛围 (Chinese)" },
            colors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "颜色说明 e.g. 珊瑚橙" },
                  hex: { type: Type.STRING, description: "十六进制颜色值 e.g. #FF7F50" }
                }
              },
              description: "5个画面的主色调配比"
            },
            optimizedPrompts: {
              type: Type.OBJECT,
              properties: {
                midjourney: { type: Type.STRING, description: "Midjourney 优化提示词 (English art prompts + tags and parameters)" },
                stableDiffusion: { type: Type.STRING, description: "Stable Diffusion 风格权重标签化提示词 (English)" },
                naturalLanguage: { type: Type.STRING, description: "通用/DALL-E 3 自然语言描述提示词 (English)" }
              }
            },
            refinementSuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3条针对该图像类型的优化、改写对话微调建议"
            }
          },
          required: ["subject", "style", "composition", "lighting", "colors", "optimizedPrompts", "refinementSuggestions"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response received from the Gemini model.");
    }

    const jsonResult = JSON.parse(resultText.trim());
    return res.json(jsonResult);

  } catch (error: any) {
    console.error("Analysis API Error:", error);
    return res.status(500).json({
      error: error.message || "An unexpected error occurred during analysis.",
    });
  }
});

// Prompt Refinement Endpoint (Conversational Agent)
app.post("/api/refine", async (req, res): Promise<any> => {
  try {
    const { originalPrompts, chatHistory, message } = req.body;

    if (!originalPrompts || !message) {
      return res.status(400).json({ error: "Missing originalPrompts or message." });
    }

    const ai = getAiClient();

    // Setup conversation system prompt
    const systemInstruction = `You are an AI Prompt Refinement Assistant. 
The user has a set of base AI prompts (Midjourney, Stable Diffusion, Natural Language) which were reverse-engineered from an image/video.
The user wants to refine, tweak, or modify these prompts based on their direct feedback (e.g. "make it more neon", "change day to sunset", "add a retro 90s aesthetic").

Based on their feedback, adjust and rewrite the prompts. Keep the main core style unless they ask to replace it.
Explain briefly in Chinese what modifications you made, and return the modified prompt options in the structured JSON payload.`;

    const chatHistoryParts = (chatHistory || []).map((msg: any) => ({
      text: `${msg.role === "user" ? "User" : "Assistant"}: ${msg.text}`
    }));

    const promptText = `Original Prompts:
Midjourney: "${originalPrompts.midjourney}"
Stable Diffusion: "${originalPrompts.stableDiffusion}"
Natural Language: "${originalPrompts.naturalLanguage}"

User Feedback / Change Request: "${message}"

Please apply this change and output the updated prompts. Output the result in JSON format matching the schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [...chatHistoryParts, { text: promptText }],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            explanation: { type: Type.STRING, description: "修改说明，用中文解释调整和改变了什么 (Chinese)" },
            optimizedPrompts: {
              type: Type.OBJECT,
              properties: {
                midjourney: { type: Type.STRING, description: "更新后的 Midjourney 提示词 (English)" },
                stableDiffusion: { type: Type.STRING, description: "更新后的 Stable Diffusion XL 提示词 (English)" },
                naturalLanguage: { type: Type.STRING, description: "更新后的 DALL-E 3 自然语言提示词 (English)" }
              }
            }
          },
          required: ["explanation", "optimizedPrompts"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response received from the refinement model.");
    }

    const jsonResult = JSON.parse(resultText.trim());
    return res.json(jsonResult);

  } catch (error: any) {
    console.error("Refine API Error:", error);
    return res.status(500).json({
      error: error.message || "An unexpected error occurred during prompt refinement.",
    });
  }
});


// Dev & Production serving setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Mount Vite in middleware mode for dev
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve production static assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
