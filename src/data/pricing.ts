export interface ModelPricing {
  modelId: string;
  provider: string;
  inputPrice: number;
  outputPrice: number;
  currency: "USD";
  unit: "per_1m_tokens";
  status: "deprecated" | "active";
  source: string;
  lastVerified: string;
}

export const modelPricing: ModelPricing[] = [
  {
    modelId: "gpt-4.1",
    provider: "OpenAI",
    inputPrice: 2.0,
    outputPrice: 8.0,
    currency: "USD",
    unit: "per_1m_tokens",
    status: "deprecated",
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
    source: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-17",
  },
];
