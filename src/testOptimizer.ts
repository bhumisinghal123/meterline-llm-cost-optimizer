import { getModelRecommendations } from "./utils/modelOptimizer";
import type { Workload } from "./types/workload";

const testWorkload: Workload = {
  id: "test-1",
  name: "Test Chatbot",
  provider: "OpenAI",
  model: "gpt-6.3-astra",
  monthlyRequests: 100000,
  inputTokens: 1500,
  outputTokens: 500,
  taskType: "Chatbot",
  quality: "Cost efficient",
  cachingPercentage: 0,
  batchPercentage: 0,
};

const recommendations = getModelRecommendations(testWorkload);

console.log("Model Recommendations:");
console.table(recommendations);
