import { z } from "zod";

export const AI_PROVIDERS = [
  { id: "gemini", label: "Google Gemini" },
  { id: "openai", label: "OpenAI" },
] as const;

export const providerSchema = z.enum(["gemini", "openai"]);
export type AiProvider = z.infer<typeof providerSchema>;
