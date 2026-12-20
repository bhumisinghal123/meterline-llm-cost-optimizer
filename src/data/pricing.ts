export type ModelQualityTier = "High" | "Balanced" | "Cost efficient";

export interface ModelPricing {
  modelId: string;
  provider: string;
  inputPrice: number;
  outputPrice: number;
  cachedInputPrice?: number;
  batchInputPrice?: number;
  batchOutputPrice?: number;
  currency: "USD";
  unit: "per_1m_tokens";
  status: "deprecated" | "active";
  qualityTier: ModelQualityTier;
  source: string;
  lastVerified: string;
}

export const modelPricing: ModelPricing[] = [
  // OpenAI - Current models
  {
    modelId: "gpt-6.3-astra",
    provider: "OpenAI",
    inputPrice: 8.0,
    outputPrice: 40.0,
    currency: "USD",
    unit: "per_1m_tokens",
    status: "active",
    qualityTier: "High",
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-18",
  },
  {
    modelId: "gpt-6.2-sol",
    provider: "OpenAI",
    inputPrice: 2.0,
    outputPrice: 10.0,
    currency: "USD",
    unit: "per_1m_tokens",
    status: "active",
    qualityTier: "High",
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-18",
  },
  {
    modelId: "gpt-6.1-terra",
    provider: "OpenAI",
    inputPrice: 1.0,
    outputPrice: 5.0,
    currency: "USD",
    unit: "per_1m_tokens",
    status: "active",
    qualityTier: "Balanced",
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-18",
  },
  {
    modelId: "gpt-6-luna",
    provider: "OpenAI",
    inputPrice: 0.1,
    outputPrice: 0.5,
    currency: "USD",
    unit: "per_1m_tokens",
    status: "active",
    qualityTier: "Cost efficient",
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-18",
  },

  // DeepSeek - Current models
  {
    modelId: "deepseek-flash",
    provider: "DeepSeek",
    inputPrice: 0.3,
    outputPrice: 1.2,
    currency: "USD",
    unit: "per_1m_tokens",
    status: "active",
    qualityTier: "Cost efficient",
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: "2026-12-18",
  },
  {
    modelId: "deepseek-v4-pro",
    provider: "DeepSeek",
    inputPrice: 1.32,
    outputPrice: 3.96,
    currency: "USD",
    unit: "per_1m_tokens",
    status: "active",
    qualityTier: "High",
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: "2026-12-18",
  },

  // Deprecated historical models
  {
    modelId: "gpt-4.1",
    provider: "OpenAI",
    inputPrice: 2.0,
    outputPrice: 8.0,
    currency: "USD",
    unit: "per_1m_tokens",
    status: "deprecated",
    qualityTier: "High",
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
  {
    modelId: "gpt-4.1-mini",
    provider: "OpenAI",
    inputPrice: 0.4,
    outputPrice: 1.6,
    currency: "USD",
    unit: "per_1m_tokens",
    status: "deprecated",
    qualityTier: "Balanced",
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
  {
    modelId: "gpt-4.1-nano",
    provider: "OpenAI",
    inputPrice: 0.1,
    outputPrice: 0.4,
    currency: "USD",
    unit: "per_1m_tokens",
    status: "deprecated",
    qualityTier: "Cost efficient",
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
];
