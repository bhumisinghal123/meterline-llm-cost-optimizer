# Pricing Sources — Meterline

## 1. Overview

Meterline uses a predefined local pricing catalog to estimate the monthly cost of AI model workloads.

The catalog contains input-token and output-token prices expressed in USD per one million tokens.

These values are used by the frontend cost calculator and model recommendation logic. They are reference values stored in the project and are not fetched dynamically from provider APIs.

## 2. Pricing Sources

The pricing catalog references the following provider documentation:

| Provider | Source                        | URL                             |
| -------- | ----------------------------- | ------------------------------- |
| OpenAI   | API Pricing                   | https://openai.com/api/pricing/ |
| DeepSeek | API Documentation and Pricing | https://api-docs.deepseek.com/  |

The source URLs are maintained in `src/data/pricing.ts`.

## 3. Pricing Structure

Each model entry contains pricing and classification information, including:

- Model identifier
- Provider
- Input price per million tokens
- Output price per million tokens
- Quality tier
- Model status, where applicable

The calculator uses the following formula:

Monthly Input Cost = (Monthly Input Tokens / 1,000,000) × Input Price

Monthly Output Cost = (Monthly Output Tokens / 1,000,000) × Output Price

Estimated Monthly Cost = Monthly Input Cost + Monthly Output Cost

## 4. Pricing Catalog

The local catalog includes OpenAI and DeepSeek model entries.

The following values describe the project's configured catalog, not independently verified live provider prices.

| Model Identifier | Provider | Input Price (USD / 1M tokens) | Output Price (USD / 1M tokens) | Quality Tier   |
| ---------------- | -------- | ----------------------------: | -----------------------------: | -------------- |
| gpt-6.3-astra    | OpenAI   |                          8.00 |                          40.00 | High           |
| gpt-6.2-sol      | OpenAI   |                          2.00 |                          10.00 | High           |
| gpt-6.1-terra    | OpenAI   |                          1.00 |                           5.00 | Balanced       |
| gpt-6-luna       | OpenAI   |                          0.10 |                           0.50 | Cost Efficient |
| deepseek-flash   | DeepSeek |                          0.30 |                           1.20 | Cost Efficient |
| deepseek-v4-pro  | DeepSeek |                          1.32 |                           3.96 | High           |

The catalog also contains deprecated OpenAI entries, including GPT-4.1, GPT-4.1 mini, and GPT-4.1 nano.

Deprecated entries are retained for catalog/reference purposes and should not be treated as active recommendations.

## 5. Pricing Assumptions

Meterline makes the following assumptions:

- Prices are represented in USD.
- Token prices are defined per one million tokens.
- Input and output tokens are billed separately.
- Monthly usage is estimated using the workload's configured request volume and average token usage.
- The application uses predefined local pricing values.
- No live provider pricing API is integrated.

Actual provider billing may differ due to model versions, pricing changes, cached input rates, batch processing, regional pricing, and other provider-specific conditions.

## 6. Optimization Assumptions

Meterline estimates potential savings from caching and batch processing using configurable workload percentages.

The current implementation uses a 50% discount assumption for both caching and batch processing.

These are simplified planning assumptions used by the calculator. They are not guaranteed discounts or confirmed provider billing rates.

Model recommendations are calculated separately by comparing the estimated costs of alternative models.

## 7. Verification and Limitations

The catalog includes source references, but the configured values should be checked against the official provider pricing pages before being used for production budgeting.

Pricing may change over time. Meterline currently does not automatically synchronize or validate its local catalog against provider pricing pages.

The application is intended for comparative cost estimation and optimization planning, not as a replacement for official provider billing information.

## 8. Source File

The pricing catalog is maintained in:

`src/data/pricing.ts`

The calculation logic is maintained in:

`src/utils/costCalculator.ts`

The model comparison logic is maintained in:

`src/utils/modelOptimizer.ts`
