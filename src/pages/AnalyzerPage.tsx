import { useState } from "react";
import { ArrowLeft, ArrowRight, Plus, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import WorkloadForm from "../components/analyzer/WorkloadForm";
import type { Workload } from "../types/workload";

function createWorkload(index: number): Workload {
  return {
    id: crypto.randomUUID(),
    name: `Workload ${index}`,
    provider: "OpenAI",
    model: "gpt-4.1",
    monthlyRequests: 100000,
    inputTokens: 1500,
    outputTokens: 500,
    taskType: "Chatbot",
    quality: "Balanced",
    cachingPercentage: 0,
    batchPercentage: 0,
  };
}

export default function AnalyzerPage() {
  const navigate = useNavigate();

  const [workloads, setWorkloads] = useState<Workload[]>([createWorkload(1)]);

  const updateWorkload = (updated: Workload) => {
    setWorkloads((current) =>
      current.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  const addWorkload = () => {
    setWorkloads((current) => [...current, createWorkload(current.length + 1)]);
  };

  const removeWorkload = (id: string) => {
    setWorkloads((current) => current.filter((item) => item.id !== id));
  };

  const handleContinue = () => {
    const invalidWorkload = workloads.find(
      (item) =>
        !item.name.trim() ||
        !item.model ||
        !Number.isInteger(item.monthlyRequests) ||
        item.monthlyRequests <= 0 ||
        !Number.isInteger(item.inputTokens) ||
        item.inputTokens < 0 ||
        !Number.isInteger(item.outputTokens) ||
        item.outputTokens < 0
    );

    if (invalidWorkload) {
      alert("Please enter valid workload values before continuing.");
      return;
    }

    navigate("/results", {
      state: { workloads },
    });
  };

  return (
    <main className="min-h-screen bg-[#080F1E] px-5 py-10 md:px-8">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={() => navigate("/")}
          className="mb-10 flex items-center gap-2 text-sm text-slate-400 transition hover:text-teal-400"
        >
          <ArrowLeft size={17} />
          Back to home
        </button>

        <div className="mb-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-sm text-teal-300">
            <Sparkles size={15} />
            LLM Cost Optimizer
          </div>

          <h1 className="text-3xl font-bold text-white md:text-5xl">
            Configure your AI workloads
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Tell us how your application uses AI. We'll analyze your current
            usage and identify potential cost-saving opportunities.
          </p>
        </div>

        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-400 font-bold text-slate-950">
            1
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              Workload configuration
            </p>
            <p className="text-xs text-slate-400">
              Add your providers, models and usage details
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {workloads.map((workload) => (
            <WorkloadForm
              key={workload.id}
              workload={workload}
              onChange={updateWorkload}
              onRemove={() => removeWorkload(workload.id)}
              canRemove={workloads.length > 1}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={addWorkload}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-teal-400/40 py-4 font-medium text-teal-400 transition hover:bg-teal-400/5"
        >
          <Plus size={19} />
          Add another workload
        </button>

        <div className="mt-10 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-400">
            {workloads.length} workload{workloads.length !== 1 ? "s" : ""}{" "}
            configured
          </p>

          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-400 px-7 py-4 font-semibold text-slate-950 transition hover:bg-teal-300"
          >
            Continue to analysis
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </main>
  );
}
