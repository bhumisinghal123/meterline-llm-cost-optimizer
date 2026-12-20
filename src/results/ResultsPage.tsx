import { calculateTotalCost } from "../utils/costCalculator";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BarChart3,
  DollarSign,
  Layers3,
  TrendingDown,
  Zap,
} from "lucide-react";
import type { Workload } from "../types/workload";
import { getModelRecommendations } from "../utils/modelOptimizer";

export default function ResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const workloads = (location.state?.workloads ?? []) as Workload[];

  const costSummary = calculateTotalCost(workloads);

  // Overall Optimization Summary
  const totalOptimizedCost = costSummary.totalOptimizedCost;

  const totalPotentialSavings = costSummary.totalPotentialSavings;

  const overallSavingsPercentage = costSummary.overallSavingsPercentage;

  // Usage Statistics
  const totalRequests = workloads.reduce(
    (total, item) => total + item.monthlyRequests,
    0
  );

  const totalInputTokens = workloads.reduce(
    (total, item) => total + item.monthlyRequests * item.inputTokens,
    0
  );

  const totalOutputTokens = workloads.reduce(
    (total, item) => total + item.monthlyRequests * item.outputTokens,
    0
  );

  // Empty Workload State
  if (workloads.length === 0) {
    return (
      <main className="min-h-screen bg-[#080F1E] p-8 text-white">
        <h1 className="text-2xl font-bold">No workload data found</h1>

        <p className="mt-3 text-slate-400">
          Please configure your workloads first.
        </p>

        <button
          onClick={() => navigate("/analyze")}
          className="mt-6 rounded-xl bg-teal-400 px-6 py-3 font-semibold text-slate-950"
        >
          Go to Analyzer
        </button>
      </main>
    );
  }

  // Dashboard Statistics
  const stats = [
    {
      title: "Estimated Monthly Cost",
      value: `$${costSummary.totalMonthlyCost.toFixed(2)}`,
      icon: DollarSign,
    },
    {
      title: "Optimized Monthly Cost",
      value: `$${totalOptimizedCost.toFixed(2)}`,
      icon: TrendingDown,
    },
    {
      title: "Potential Monthly Savings",
      value: `$${totalPotentialSavings.toFixed(2)}`,
      icon: BarChart3,
    },
    {
      title: "Overall Savings",
      value: `${overallSavingsPercentage.toFixed(1)}%`,
      icon: Zap,
    },
    {
      title: "Total Workloads",
      value: workloads.length.toString(),
      icon: Layers3,
    },
    {
      title: "Monthly Requests",
      value: totalRequests.toLocaleString(),
      icon: BarChart3,
    },
    {
      title: "Input Tokens",
      value: totalInputTokens.toLocaleString(),
      icon: DollarSign,
    },
    {
      title: "Output Tokens",
      value: totalOutputTokens.toLocaleString(),
      icon: BarChart3,
    },
  ];

  return (
    <main className="min-h-screen bg-[#080F1E] px-5 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back Navigation */}
        <button
          onClick={() => navigate("/analyze")}
          className="mb-10 flex items-center gap-2 text-sm text-slate-400 transition hover:text-teal-400"
        >
          <ArrowLeft size={17} />
          Back to Analyzer
        </button>

        {/* Dashboard Header */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-400">
            Analysis Dashboard
          </p>

          <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl">
            Your AI workload overview
          </h1>

          <p className="mt-4 text-slate-400">
            Review your configured workloads and monthly usage.
          </p>
        </div>

        {/* Statistics Dashboard */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {stats.map(({ title, value, icon: Icon }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-[#101B2D] p-6"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">{title}</p>

                <Icon className="text-teal-400" size={22} />
              </div>

              <h2 className="mt-5 text-2xl font-bold text-white">{value}</h2>
            </div>
          ))}
        </div>

        {/* Optimization Explanation */}
        <div className="mt-8 rounded-2xl border border-teal-400/20 bg-teal-400/5 p-6">
          <div className="flex items-center gap-3">
            <TrendingDown className="text-teal-400" size={24} />

            <h3 className="text-lg font-semibold text-white">
              Cost Optimization Summary
            </h3>
          </div>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            Your optimized cost estimates include potential savings from prompt
            caching and batch processing. These are planning estimates based on
            assumed discount rates, not guaranteed provider savings.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-sm text-slate-400">Caching savings</p>
              <p className="mt-2 text-xl font-bold text-teal-400">
                $
                {costSummary.results
                  .reduce(
                    (total, item) => total + (item?.cachingSavings ?? 0),
                    0
                  )
                  .toFixed(2)}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">Batch savings</p>
              <p className="mt-2 text-xl font-bold text-teal-400">
                $
                {costSummary.results
                  .reduce((total, item) => total + (item?.batchSavings ?? 0), 0)
                  .toFixed(2)}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">Total estimated savings</p>
              <p className="mt-2 text-xl font-bold text-green-400">
                ${totalPotentialSavings.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        {/* Unsupported Pricing Warning */}
        {costSummary.unsupportedWorkloads > 0 && (
          <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-5">
            <p className="font-semibold text-amber-400">Pricing unavailable</p>

            <p className="mt-2 text-sm text-slate-400">
              {costSummary.unsupportedWorkloads} workload(s) could not be
              calculated because pricing information is unavailable. Please
              update the pricing catalog.
            </p>
          </div>
        )}

        {/* Configured Workloads */}
        <section className="mt-12">
          <h2 className="text-xl font-bold text-white">Configured workloads</h2>

          <div className="mt-6 space-y-4">
            {workloads.map((item) => {
              const cost = costSummary.results.find(
                (result) => result?.workloadId === item.id
              );

              const recommendations = getModelRecommendations(item);

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-[#101B2D] p-6"
                >
                  {/* Workload Information */}
                  <div className="flex flex-col justify-between gap-4 sm:flex-row">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-sm text-teal-400">
                        {item.provider} · {item.model}
                      </p>
                    </div>

                    <span className="h-fit rounded-lg bg-teal-400/10 px-3 py-2 text-sm text-teal-300">
                      {item.taskType}
                    </span>
                  </div>

                  {/* Individual Workload Cost */}
                  <div className="mt-5 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-white/10 bg-[#080F1E] p-4">
                      <p className="text-sm text-slate-400">
                        Estimated monthly cost
                      </p>

                      <p className="mt-2 text-2xl font-bold text-white">
                        {cost ? `$${cost.monthlyCost.toFixed(2)}` : "N/A"}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#080F1E] p-4">
                      <p className="text-sm text-slate-400">
                        Optimized monthly cost
                      </p>

                      <p className="mt-2 text-2xl font-bold text-teal-400">
                        {cost
                          ? `$${cost.optimizedMonthlyCost.toFixed(2)}`
                          : "N/A"}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-[#080F1E] p-4">
                      <p className="text-sm text-slate-400">
                        Potential savings
                      </p>

                      <p className="mt-2 text-2xl font-bold text-green-400">
                        {cost ? `$${cost.potentialSavings.toFixed(2)}` : "N/A"}
                      </p>
                    </div>
                  </div>

                  {/* Workload Usage Statistics */}
                  <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">
                    <div>
                      <p className="text-xs text-slate-400">Monthly requests</p>

                      <p className="mt-2 font-semibold text-white">
                        {item.monthlyRequests.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">
                        Input tokens / request
                      </p>

                      <p className="mt-2 font-semibold text-white">
                        {item.inputTokens.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">
                        Output tokens / request
                      </p>

                      <p className="mt-2 font-semibold text-white">
                        {item.outputTokens.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">
                        Quality requirement
                      </p>

                      <p className="mt-2 font-semibold text-white">
                        {item.quality}
                      </p>
                    </div>
                  </div>

                  {/* Caching and Batch Details */}
                  {cost && (
                    <div className="mt-6 rounded-xl border border-white/10 bg-[#080F1E] p-5">
                      <h4 className="font-semibold text-white">
                        Usage Optimization Details
                      </h4>

                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-sm text-slate-400">
                            Caching savings
                          </p>

                          <p className="mt-2 font-semibold text-teal-400">
                            ${cost.cachingSavings.toFixed(2)}
                          </p>
                        </div>

                        <div>
                          <p className="text-sm text-slate-400">
                            Batch processing savings
                          </p>

                          <p className="mt-2 font-semibold text-teal-400">
                            ${cost.batchSavings.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Model Recommendations */}
                  <div className="mt-6 rounded-xl border border-teal-400/20 bg-teal-400/5 p-5">
                    <h4 className="flex items-center gap-2 text-lg font-semibold text-white">
                      <Zap size={19} className="text-teal-400" />
                      Recommended cheaper models
                    </h4>

                    <p className="mt-2 text-sm text-slate-400">
                      Alternative models based on your workload quality
                      requirement. Savings here are model-price comparisons and
                      are separate from the usage optimization above.
                    </p>

                    {recommendations.length > 0 ? (
                      <div className="mt-5 space-y-3">
                        {recommendations.map((recommendation, index) => (
                          <div
                            key={recommendation.modelId}
                            className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-[#101B2D] p-4 sm:flex-row sm:items-center"
                          >
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="font-semibold text-white">
                                  {recommendation.modelId}
                                </p>

                                {index === 0 && (
                                  <span className="rounded-full bg-teal-400/10 px-2 py-1 text-xs text-teal-300">
                                    Cheapest option
                                  </span>
                                )}
                              </div>

                              <p className="mt-1 text-sm text-slate-400">
                                {recommendation.provider}
                              </p>
                            </div>

                            <div>
                              <p className="font-semibold text-teal-400">
                                ${recommendation.monthlyCost.toFixed(2)}
                                /month
                              </p>

                              <p className="mt-1 text-sm text-green-400">
                                Save ${recommendation.monthlySavings.toFixed(2)}{" "}
                                ({recommendation.savingsPercentage.toFixed(1)}%)
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-4 text-sm text-amber-400">
                        No cheaper alternatives found for this workload.
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Next Steps */}
        <div className="mt-10 rounded-2xl border border-teal-400/20 bg-teal-400/5 p-7">
          <h3 className="text-lg font-semibold text-white">
            AI Cost Optimization Complete
          </h3>

          <p className="mt-3 leading-7 text-slate-400">
            Meterline has analyzed your AI workloads, calculated estimated API
            costs, evaluated caching and batch processing opportunities, and
            identified cheaper model alternatives to help reduce your monthly AI
            expenses.
          </p>

          <button
            onClick={() => navigate("/analyze")}
            className="mt-6 rounded-xl bg-teal-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-teal-300"
          >
            Analyze More Workloads
          </button>
        </div>
      </div>
    </main>
  );
}
