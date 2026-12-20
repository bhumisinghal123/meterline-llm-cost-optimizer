import type { Workload, QualityRequirement } from "../types/workload";
import { modelPricing } from "../data/pricing";

export interface ModelRecommendation {
  modelId: string;
  provider: string;
  monthlyCost: number;
  originalCost: number;
  monthlySavings: number;
  savingsPercentage: number;
  qualityTier: string;
  isBestRecommendation: boolean;
}

const allowedQualityTiers: Record<QualityRequirement, string[]> = {
  High: ["High"],
  Balanced: ["High", "Balanced"],
  "Cost efficient": ["High", "Balanced", "Cost efficient"],
};

export function getModelRecommendations(
  workload: Workload
): ModelRecommendation[] {
  // Find original model pricing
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

  // Find suitable active alternatives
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
        qualityTier: item.qualityTier,
        isBestRecommendation: false,
      };
    })
    // Only recommend models that actually save money
    .filter((item) => item.monthlySavings > 0)
    // Cheapest model comes first
    .sort((a, b) => a.monthlyCost - b.monthlyCost);

  // Mark the cheapest suitable model as the best recommendation
  if (recommendations.length > 0) {
    recommendations[0].isBestRecommendation = true;
  }

  return recommendations;
}
