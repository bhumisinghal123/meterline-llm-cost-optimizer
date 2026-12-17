import type { Workload } from "../types/workload";
import { modelPricing } from "../data/pricing";

export interface WorkloadCost {
  workloadId: string;
  workloadName: string;
  provider: string;
  model: string;
  totalInputTokens: number;
  totalOutputTokens: number;
  inputCost: number;
  outputCost: number;
  monthlyCost: number;
}

export function calculateWorkloadCost(workload: Workload): WorkloadCost | null {
  const pricing = modelPricing.find((item) => item.modelId === workload.model);

  if (!pricing) {
    return null;
  }

  const totalInputTokens = workload.monthlyRequests * workload.inputTokens;

  const totalOutputTokens = workload.monthlyRequests * workload.outputTokens;

  const inputCost = (totalInputTokens / 1_000_000) * pricing.inputPrice;

  const outputCost = (totalOutputTokens / 1_000_000) * pricing.outputPrice;

  const monthlyCost = inputCost + outputCost;

  return {
    workloadId: workload.id,
    workloadName: workload.name,
    provider: workload.provider,
    model: workload.model,
    totalInputTokens,
    totalOutputTokens,
    inputCost,
    outputCost,
    monthlyCost,
  };
}

export function calculateTotalCost(workloads: Workload[]) {
  const results = workloads.map(calculateWorkloadCost);

  const supportedResults = results.filter((result) => result !== null);

  const totalMonthlyCost = supportedResults.reduce(
    (total, item) => total + item.monthlyCost,
    0
  );

  return {
    results,
    totalMonthlyCost,
    supportedWorkloads: supportedResults.length,
    unsupportedWorkloads: results.filter((result) => result === null).length,
  };
}
