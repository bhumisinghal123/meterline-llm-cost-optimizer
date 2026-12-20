# Model Quality Tiers — Meterline

## 1. Overview

Meterline classifies AI models into three quality tiers to help users compare alternative models while considering their workload requirements.

The classification is maintained in the local pricing catalog at `src/data/pricing.ts`.

## 2. Quality Categories

### High

Designed for workloads where higher output quality and capability are important.

### Balanced

Designed for workloads that need a balance between model capability and cost.

### Cost Efficient

Designed for workloads where reducing API expenses is a priority.

## 3. Model Classification

The current project catalog uses the following classifications:

| Model           | Provider | Quality Tier   |
| --------------- | -------- | -------------- |
| gpt-6.3-astra   | OpenAI   | High           |
| gpt-6.2-sol     | OpenAI   | High           |
| gpt-6.1-terra   | OpenAI   | Balanced       |
| gpt-6-luna      | OpenAI   | Cost efficient |
| deepseek-flash  | DeepSeek | Cost efficient |
| deepseek-v4-pro | DeepSeek | High           |

Deprecated models are retained in the catalog but excluded from active recommendations.

## 4. Recommendation Rules

Meterline applies the following quality restrictions:

| User Requirement | Eligible Alternative Tiers     |
| ---------------- | ------------------------------ |
| High             | High                           |
| Balanced         | High, Balanced                 |
| Cost efficient   | High, Balanced, Cost efficient |

The recommendation engine:

1. Reads the workload's current model.
2. Calculates its estimated monthly cost.
3. Filters active alternative models.
4. Applies the selected quality requirement.
5. Calculates alternative model costs.
6. Removes alternatives that are not cheaper.
7. Sorts recommendations by estimated monthly cost.

## 5. Important Limitations

Quality tiers are predefined project classifications.

They do not guarantee equivalent model performance, accuracy, reasoning ability, or output quality.

Users should benchmark alternative models against their actual workloads before switching models in production.

## 6. Implementation

The classification is maintained in:

`src/data/pricing.ts`

The recommendation logic is implemented in:

`src/utils/modelOptimizer.ts`
