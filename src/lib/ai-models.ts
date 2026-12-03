import { z } from "zod";

export const AI_MODELS = [
  { id: "openai/gpt-6-astra", label: "GPT-6 Astra (recomendado)" },
  { id: "openai/gpt-5.6-sol", label: "GPT-5.6 Sol (mais preciso)" },
  { id: "openai/gpt-5.5", label: "GPT-5.5" },
  { id: "openai/gpt-5.4", label: "GPT-5.4" },
  { id: "openai/gpt-5.4-mini", label: "GPT-5.4 Mini (mais rápido)" },
  { id: "google/gemini-3.8-flash", label: "Gemini 3.8 Flash" },
  { id: "google/gemini-3.7-flash", label: "Gemini 3.7 Flash" },
  { id: "google/gemini-3.5-flash", label: "Gemini 3.5 Flash" },
  { id: "google/gemini-3.1-pro-preview", label: "Gemini 3.1 Pro (prévia)" },
  { id: "google/gemini-3.1-flash-lite", label: "Gemini 3.1 Flash Lite (mais barato)" },
] as const;

export const modelSchema = z.enum(["openai/gpt-6-astra", "openai/gpt-5.6-sol", "openai/gpt-5.5", "openai/gpt-5.4", "openai/gpt-5.4-mini", "google/gemini-3.8-flash", "google/gemini-3.7-flash", "google/gemini-3.5-flash", "google/gemini-3.1-pro-preview", "google/gemini-3.1-flash-lite"]);
export type AiModel = z.infer<typeof modelSchema>;
