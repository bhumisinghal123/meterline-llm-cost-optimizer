export type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google"
  | "Mistral"
  | "DeepSeek"
  | "Open-weight";

export type WorkloadType =
  | "Chatbot"
  | "Code generation"
  | "Content generation"
  | "Summarization"
  | "Classification"
  | "Other";

export type QualityRequirement = "High" | "Balanced" | "Cost efficient";

export interface Workload {
  id: string;
  name: string;
  provider: Provider;
  model: string;
  monthlyRequests: number;
  inputTokens: number;
  outputTokens: number;
  taskType: WorkloadType;
  quality: QualityRequirement;
  cachingPercentage: number;
  batchPercentage: number;
}
