import { z } from "zod";

export const AI_MODELS = [
  { id: "openai/gpt-6-astra", label: "GPT-6 Astra (recomendado)" },
  { id: "openai/gpt-5.6-sol", label: "GPT-5.6 Sol (mais preciso)" },
  { id: "openai/gpt-5.5", label: "GPT-5.5" },
  { id: "openai/gpt-5.4", label: "GPT-5.4" },
  { id: "openai/gpt-5.4-mini", label: "GPT-5.4 Mini (mais rápido)" },
] as const;

export const modelSchema = z.enum(["openai/gpt-6-astra", "openai/gpt-5.6-sol", "openai/gpt-5.5", "openai/gpt-5.4", "openai/gpt-5.4-mini"]);
export type AiModel = z.infer<typeof modelSchema>;
