import type { Provider } from "../types/workload";

export interface ModelOption {
  id: string;
  name: string;
  tier: "Flagship" | "Mid-tier" | "Smallest";
  provider: Provider;
}

export const providers: Provider[] = [
  "OpenAI",
  "Anthropic",
  "Google",
  "Mistral",
  "DeepSeek",
  "Open-weight",
];

export const models: ModelOption[] = [
  // OpenAI - Current models
  {
    id: "gpt-6.3-astra",
    name: "GPT-6.3 Astra",
    tier: "Flagship",
    provider: "OpenAI",
  },
  {
    id: "gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    tier: "Mid-tier",
    provider: "OpenAI",
  },
  {
    id: "gpt-6.1-terra",
    name: "GPT-6.1 Terra",
    tier: "Mid-tier",
    provider: "OpenAI",
  },
  {
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    tier: "Smallest",
    provider: "OpenAI",
  },
  {
    id: "gpt-4.1",
    name: "GPT-4.1 (Deprecated)",
    tier: "Flagship",
    provider: "OpenAI",
  },

  // Anthropic
  {
    id: "claude-opus-4",
    name: "Claude Opus 4",
    tier: "Flagship",
    provider: "Anthropic",
  },
  {
    id: "claude-sonnet-4",
    name: "Claude Sonnet 4",
    tier: "Mid-tier",
    provider: "Anthropic",
  },
  {
    id: "claude-haiku-3.5",
    name: "Claude 3.5 Haiku",
    tier: "Smallest",
    provider: "Anthropic",
  },

  // Google
  {
    id: "gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    tier: "Flagship",
    provider: "Google",
  },
  {
    id: "gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    tier: "Mid-tier",
    provider: "Google",
  },
  {
    id: "gemini-2.5-flash-lite",
    name: "Gemini 2.5 Flash-Lite",
    tier: "Smallest",
    provider: "Google",
  },

  // Mistral
  {
    id: "mistral-large",
    name: "Mistral Large",
    tier: "Flagship",
    provider: "Mistral",
  },
  {
    id: "mistral-small",
    name: "Mistral Small",
    tier: "Mid-tier",
    provider: "Mistral",
  },
  {
    id: "ministral-8b",
    name: "Ministral 8B",
    tier: "Smallest",
    provider: "Mistral",
  },

  // DeepSeek
  {
    id: "deepseek-r1",
    name: "DeepSeek R1",
    tier: "Flagship",
    provider: "DeepSeek",
  },
  {
    id: "deepseek-v3",
    name: "DeepSeek V3",
    tier: "Mid-tier",
    provider: "DeepSeek",
  },
  {
    id: "deepseek-chat",
    name: "DeepSeek Chat",
    tier: "Smallest",
    provider: "DeepSeek",
  },

  // Hosted open-weight models
  {
    id: "llama-3.3-70b",
    name: "Llama 3.3 70B",
    tier: "Flagship",
    provider: "Open-weight",
  },
  {
    id: "qwen-2.5-32b",
    name: "Qwen 2.5 32B",
    tier: "Mid-tier",
    provider: "Open-weight",
  },
  {
    id: "llama-3.2-3b",
    name: "Llama 3.2 3B",
    tier: "Smallest",
    provider: "Open-weight",
  },
];
