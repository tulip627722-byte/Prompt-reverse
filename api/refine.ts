import { GoogleGenAI, Type } from "@google/genai";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { originalPrompts, chatHistory, message } = req.body;

    if (!originalPrompts || !message) {
      return res.status(400).json({ error: "Missing originalPrompts or message." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is not configured in Vercel environment variables.",
      });
    }

    const ai = new GoogleGenAI({ apiKey });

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
            explanation: { type: Type.STRING, description: "修改说明，用中文解释" },
            optimizedPrompts: {
              type: Type.OBJECT,
              properties: {
                midjourney: { type: Type.STRING, description: "更新后的 Midjourney 提示词" },
                stableDiffusion: { type: Type.STRING, description: "更新后的 Stable Diffusion XL 提示词" },
                naturalLanguage: { type: Type.STRING, description: "更新后的 DALL-E 3 自然语言提示词" }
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
    return res.status(200).json(jsonResult);

  } catch (error: any) {
    console.error("Vercel Serverless Refine Error:", error);
    return res.status(500).json({
      error: error.message || "An unexpected error occurred during prompt refinement.",
    });
  }
}
