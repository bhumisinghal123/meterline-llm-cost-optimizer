# Testing Documentation — Meterline

## 1. Overview

This document describes the testing approach used to validate Meterline's workload cost calculations, model recommendations, and application functionality.

Testing focuses on ensuring that calculations are consistent and recommendation results follow the configured quality requirements.

## 2. Testing Environment

| Tool       | Purpose                                     |
| ---------- | ------------------------------------------- |
| TypeScript | Type checking                               |
| Vite       | Development and production builds           |
| tsx        | Running standalone TypeScript test scripts  |
| Browser    | Manual UI testing                           |
| React      | Component testing through application usage |

## 3. Cost Calculation Testing

The cost calculator is implemented in `src/utils/costCalculator.ts`.

The following scenarios should be validated:

- Correct input token cost calculation.
- Correct output token cost calculation.
- Correct total monthly cost.
- Correct caching savings estimation.
- Correct batch-processing savings estimation.
- Correct optimized monthly cost.
- Correct potential savings percentage.
- Handling of unsupported model pricing.

## 4. Model Recommendation Testing

The recommendation logic is implemented in `src/utils/modelOptimizer.ts`.

Testing scenarios include:

- Only active models should be recommended.
- The current model should not appear as its own alternative.
- Recommendations should respect quality requirements.
- More expensive alternatives should be excluded.
- Recommendations should be sorted by estimated monthly cost.
- Savings amounts and percentages should be calculated correctly.

## 5. Manual Application Testing

The following application flows should be checked:

| Test Scenario                | Expected Result                                    |
| ---------------------------- | -------------------------------------------------- |
| Open landing page            | Landing page displays correctly                    |
| Navigate to analyzer         | Analyzer page opens                                |
| Configure a workload         | Workload details are accepted                      |
| Enter token usage            | Usage values are captured                          |
| Select quality requirement   | Selected requirement is retained                   |
| Generate results             | Results dashboard displays                         |
| Review cost summary          | Cost metrics are calculated                        |
| Review recommendations       | Eligible cheaper alternatives appear               |
| Configure multiple workloads | Aggregate calculations include supported workloads |

## 6. Standalone Test Script

A standalone TypeScript test script was created to validate model recommendation behavior.

Run it using:

```bash
npx tsx src/testOptimizer.ts
```

The script prints model recommendations, estimated monthly costs, savings, quality tiers, and best recommendation information.

## 7. Build Validation

Run the following commands before deployment:

```bash
npx tsc --noEmit
npm run build
```

Expected results:

- TypeScript should report no type errors.
- Vite should complete the production build successfully.

## 8. Known Testing Limitations

- Comprehensive automated unit test coverage has not yet been established.
- Provider pricing is not validated automatically against live APIs.
- Caching and batch-processing savings use planning assumptions.
- Model quality equivalence requires real-world benchmarking.
- Production behavior should be validated before commercial use.

## 9. Future Testing Improvements

- Introduce Vitest for automated unit testing.
- Add React component tests.
- Add integration tests for workload configuration and results.
- Test boundary conditions and invalid inputs.
- Add regression tests for cost calculations.
- Introduce automated testing into the deployment workflow.
