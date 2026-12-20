import type { Workload } from "../types/workload";
import { modelPricing } from "../data/pricing";

// Planning assumptions only; actual discounts vary by provider/model.
const CACHE_DISCOUNT_RATE = 0.5;
const BATCH_DISCOUNT_RATE = 0.5;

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
  cachingSavings: number;
  batchSavings: number;
  optimizedMonthlyCost: number;
  potentialSavings: number;
  savingsPercentage: number;
}

const clampPercentage = (value: number): number => {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, value));
};

export function calculateWorkloadCost(workload: Workload): WorkloadCost | null {
  const pricing = modelPricing.find((item) => item.modelId === workload.model);

  if (!pricing) return null;

  const totalInputTokens = workload.monthlyRequests * workload.inputTokens;

  const totalOutputTokens = workload.monthlyRequests * workload.outputTokens;

  const inputCost = (totalInputTokens / 1_000_000) * pricing.inputPrice;

  const outputCost = (totalOutputTokens / 1_000_000) * pricing.outputPrice;

  // Original monthly cost
  const monthlyCost = inputCost + outputCost;

  const cachingPercentage = clampPercentage(workload.cachingPercentage);

  const batchPercentage = clampPercentage(workload.batchPercentage);

  // Estimated prompt caching savings
  const cachingSavings =
    inputCost * (cachingPercentage / 100) * CACHE_DISCOUNT_RATE;

  // Estimated batch processing savings
  const remainingCost = monthlyCost - cachingSavings;

  const batchSavings =
    remainingCost * (batchPercentage / 100) * BATCH_DISCOUNT_RATE;

  // Final optimized cost
  const optimizedMonthlyCost = Math.max(
    0,
    monthlyCost - cachingSavings - batchSavings
  );

  const potentialSavings = monthlyCost - optimizedMonthlyCost;

  const savingsPercentage =
    monthlyCost > 0 ? (potentialSavings / monthlyCost) * 100 : 0;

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
    cachingSavings,
    batchSavings,
    optimizedMonthlyCost,
    potentialSavings,
    savingsPercentage,
  };
}

export function calculateTotalCost(workloads: Workload[]) {
  const results = workloads.map(calculateWorkloadCost);

  const supportedResults = results.filter(
    (result): result is WorkloadCost => result !== null
  );

  const totalMonthlyCost = supportedResults.reduce(
    (total, item) => total + item.monthlyCost,
    0
  );

  const totalCachingSavings = supportedResults.reduce(
    (total, item) => total + item.cachingSavings,
    0
  );

  const totalBatchSavings = supportedResults.reduce(
    (total, item) => total + item.batchSavings,
    0
  );

  const totalOptimizedCost = supportedResults.reduce(
    (total, item) => total + item.optimizedMonthlyCost,
    0
  );

  const totalPotentialSavings = supportedResults.reduce(
    (total, item) => total + item.potentialSavings,
    0
  );

  const overallSavingsPercentage =
    totalMonthlyCost > 0 ? (totalPotentialSavings / totalMonthlyCost) * 100 : 0;

  return {
    results,
    totalMonthlyCost,
    totalCachingSavings,
    totalBatchSavings,
    totalOptimizedCost,
    totalPotentialSavings,
    overallSavingsPercentage,
    supportedWorkloads: supportedResults.length,
    unsupportedWorkloads: results.filter((result) => result === null).length,
  };
}
