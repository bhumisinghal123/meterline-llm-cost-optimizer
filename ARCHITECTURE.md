# Meterline — System Architecture

## 1. Project Overview

Meterline is an AI workload cost analysis and optimization application built with React and TypeScript.

It helps users estimate monthly AI model costs, understand potential savings from usage optimization, and compare alternative models while considering quality requirements.

The current implementation uses a predefined model pricing catalog and deterministic TypeScript calculations.

## 2. Technology Stack

- **Frontend:** React
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router
- **Icons:** Lucide React
- **Testing:** Standalone TypeScript test script using `tsx`

## 3. High-Level Architecture

The application follows a component-based architecture with separate layers for UI, data, types, and business logic.

The main layers are:

1. **Presentation Layer:** Displays landing page, workload forms, workload cards, and optimization results.
2. **Application Layer:** Manages workload input and navigation between application pages.
3. **Data Layer:** Stores model information and the pricing catalog.
4. **Business Logic Layer:** Calculates workload costs and generates model recommendations.
5. **Type Layer:** Defines shared TypeScript interfaces and allowed values.

## 4. Project Structure

```text
src/
├── components/
│   ├── analyzer/
│   │   ├── WorkloadCard.tsx
│   │   └── WorkloadForm.tsx
│   ├── common/
│   ├── landing/
│   │   └── LandingPage.tsx
│   └── layout/
├── data/
│   ├── models.ts
│   └── pricing.ts
├── hooks/
├── pages/
│   └── AnalyzerPage.tsx
├── results/
│   └── ResultsPage.tsx
├── types/
│   └── workload.ts
├── utils/
│   ├── costCalculator.ts
│   └── modelOptimizer.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## 5. Core Modules

### Workload Input

`WorkloadForm.tsx` collects workload configuration such as provider, model, monthly requests, input tokens, output tokens, task type, quality requirement, caching percentage, and batch-processing percentage.

`WorkloadCard.tsx` represents workload information in the analyzer interface.

### Model and Pricing Data

`models.ts` stores model-related information.

`pricing.ts` contains the model pricing catalog, including provider, model name, input and output token rates, quality tier, and pricing status.

The catalog is maintained locally in the frontend.

### Cost Calculation

`costCalculator.ts` implements deterministic cost calculations.

It calculates:

- Total monthly input and output tokens.
- Original estimated monthly cost.
- Estimated caching savings.
- Estimated batch-processing savings.
- Optimized monthly cost.
- Potential savings and savings percentage.

Caching and batch discount rates are planning assumptions, not guaranteed provider discounts.

### Model Optimization

`modelOptimizer.ts` identifies cheaper model alternatives based on the workload's quality requirement.

The recommendation logic:

- Considers active models from the pricing catalog.
- Filters alternatives according to the selected quality tier.
- Calculates the estimated cost of each alternative.
- Identifies cheaper alternatives.
- Sorts recommendations by estimated monthly cost.

### Results Dashboard

`ResultsPage.tsx` displays the optimization summary, including estimated monthly cost, optimized monthly cost, potential savings, overall savings percentage, workload usage details, and alternative model recommendations.

## 6. Application Data Flow

1. The user opens the landing page.
2. The user navigates to the workload analyzer.
3. The user enters workload configuration details.
4. The analyzer passes configured workloads to the results page through navigation state.
5. The cost calculator estimates original and optimized workload costs.
6. The model optimizer evaluates cheaper alternatives.
7. The results page displays cost estimates and optimization recommendations.

## 7. Calculation Architecture

Cost calculations are handled locally using TypeScript functions.

The basic token cost calculation is:

`Token Cost = (Number of Tokens / 1,000,000) × Price per Million Tokens`

The application estimates caching savings on input-token cost and batch-processing savings on the remaining cost after caching.

Model recommendations are calculated separately from caching and batch-processing savings.

## 8. Current Implementation Scope

- Model information and pricing are maintained in local data files.
- Cost calculations run locally in TypeScript.
- Model recommendations use predefined pricing and quality-tier rules.
- Workload data is passed between application pages using navigation state.
- No backend database or external AI inference service is required for the current calculations.

## 9. Assumptions and Limitations

- Pricing values are based on the local catalog and should be verified against official provider pricing.
- Caching and batch-processing discounts are configurable planning assumptions.
- Actual costs may differ because of provider-specific pricing rules and usage patterns.
- Model quality tiers are predefined classifications, not guarantees of equivalent output quality.
- Recommendations should be validated with real workload benchmarks before production adoption.

## 10. Future Improvements

- Integrate live provider pricing updates.
- Add persistent workload storage.
- Introduce backend APIs for workload management.
- Add historical cost tracking and usage analytics.
- Support custom pricing and provider configurations.
- Add automated unit and integration test coverage.