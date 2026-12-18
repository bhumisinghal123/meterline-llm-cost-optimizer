import type { Workload } from "../types/workload";
import { modelPricing } from "../data/pricing";

export interface ModelRecommendation {
  modelId: string;
  provider: string;
  monthlyCost: number;
  originalCost: number;
  monthlySavings: number;
  savingsPercentage: number;
}

export function getModelRecommendations(
  workload: Workload
): ModelRecommendation[] {
  // Find original pricing regardless of model status
  const originalPricing = modelPricing.find(
    (item) => item.modelId === workload.model
  );

  if (!originalPricing) {
    return [];
  }

  // Calculate original monthly cost
  const originalCost =
    (workload.monthlyRequests *
      workload.inputTokens *
      originalPricing.inputPrice) /
      1_000_000 +
    (workload.monthlyRequests *
      workload.outputTokens *
      originalPricing.outputPrice) /
      1_000_000;

  // Define quality requirements
  const allowedQualityTiers = {
    High: ["High"],
    Balanced: ["High", "Balanced"],
    "Cost efficient": ["High", "Balanced", "Cost efficient"],
  };

  // Find cheaper active alternatives
  const recommendations = modelPricing
    .filter(
      (item) =>
        item.status === "active" &&
        item.modelId !== workload.model &&
        allowedQualityTiers[workload.quality].includes(item.qualityTier)
    )
    .map((item) => {
      const inputCost =
        (workload.monthlyRequests * workload.inputTokens * item.inputPrice) /
        1_000_000;

      const outputCost =
        (workload.monthlyRequests * workload.outputTokens * item.outputPrice) /
        1_000_000;

      const monthlyCost = inputCost + outputCost;
      const monthlySavings = originalCost - monthlyCost;

      return {
        modelId: item.modelId,
        provider: item.provider,
        monthlyCost,
        originalCost,
        monthlySavings,
        savingsPercentage:
          originalCost > 0 ? (monthlySavings / originalCost) * 100 : 0,
      };
    })
    .filter((item) => item.monthlySavings > 0)
    .sort((a, b) => a.monthlyCost - b.monthlyCost);

  return recommendations;
}
