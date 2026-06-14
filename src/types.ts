export interface Color {
  name: string;
  hex: string;
}

export interface OptimizedPrompts {
  midjourney: string;
  stableDiffusion: string;
  naturalLanguage: string;
}

export interface AnalysisResult {
  subject: string;
  style: string;
  composition: string;
  lighting: string;
  colors: Color[];
  optimizedPrompts: OptimizedPrompts;
  refinementSuggestions: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
  updatedPrompts?: OptimizedPrompts; // If active refinement changed prompts
  explanation?: string;            // Explanation of what was changed
}

export interface PresetShowcase {
  id: string;
  name: string;
  type: "image" | "video";
  src: string;
  coverSrc?: string;
  description: string;
  result: AnalysisResult;
}
