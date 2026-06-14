import { GoogleGenAI, Type } from "@google/genai";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { fileType, fileData, fileMimeType, customInstructions } = req.body;

    if (!fileType || !fileData || !fileMimeType) {
      return res.status(400).json({
        error: "Missing required parameters: fileType, fileData, or fileMimeType are required.",
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is not configured in Vercel environment variables.",
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    // Optimize prompting for Prompt Engineering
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
                  name: { type: Type.STRING, description: "颜色说明" },
                  hex: { type: Type.STRING, description: "十六进制颜色值" }
                }
              },
              description: "5个画面的主色调配比"
            },
            optimizedPrompts: {
              type: Type.OBJECT,
              properties: {
                midjourney: { type: Type.STRING, description: "Midjourney 优化提示词" },
                stableDiffusion: { type: Type.STRING, description: "Stable Diffusion 风格权重标签化提示词" },
                naturalLanguage: { type: Type.STRING, description: "通用/DALL-E 3 自然语言描述提示词" }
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
    return res.status(200).json(jsonResult);

  } catch (error: any) {
    console.error("Vercel Serverless Analyze Error:", error);
    return res.status(500).json({
      error: error.message || "An unexpected error occurred during analysis.",
    });
  }
}
