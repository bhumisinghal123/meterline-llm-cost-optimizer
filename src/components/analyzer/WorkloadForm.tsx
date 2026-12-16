import { useState } from "react";
import { Trash2 } from "lucide-react";
import { models, providers } from "../../data/models";
import type {
  Provider,
  QualityRequirement,
  Workload,
  WorkloadType,
} from "../../types/workload";

interface Props {
  workload: Workload;
  onChange: (workload: Workload) => void;
  onRemove: () => void;
  canRemove: boolean;
}

const taskTypes: WorkloadType[] = [
  "Chatbot",
  "Code generation",
  "Content generation",
  "Summarization",
  "Classification",
  "Other",
];

const qualityOptions: QualityRequirement[] = [
  "High",
  "Balanced",
  "Cost efficient",
];

export default function WorkloadForm({
  workload,
  onChange,
  onRemove,
  canRemove,
}: Props) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const update = (field: keyof Workload, value: string | number) => {
    onChange({ ...workload, [field]: value });
  };

  const availableModels = models.filter(
    (model) => model.provider === workload.provider
  );

  const selectClass =
    "mt-2 w-full rounded-lg border border-white/10 bg-[#101B2D] px-4 py-3 text-sm text-white outline-none focus:border-teal-400";

  const inputClass =
    "mt-2 w-full rounded-lg border border-white/10 bg-[#101B2D] px-4 py-3 text-sm text-white outline-none focus:border-teal-400";

  const labelClass = "text-sm font-medium text-slate-300";

  return (
    <div className="rounded-2xl border border-white/10 bg-[#101B2D] p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-white">{workload.name}</h3>
          <p className="mt-1 text-xs text-slate-400">Configure your AI usage</p>
        </div>

        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${workload.name}`}
            className="rounded-lg p-2 text-red-400 hover:bg-red-400/10"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <label className={labelClass}>
          AI Provider
          <select
            className={selectClass}
            value={workload.provider}
            onChange={(e) => {
              const provider = e.target.value as Provider;
              const firstModel = models.find(
                (model) => model.provider === provider
              );

              onChange({
                ...workload,
                provider,
                model: firstModel?.id ?? "",
              });
            }}
          >
            {providers.map((provider) => (
              <option key={provider} value={provider}>
                {provider}
              </option>
            ))}
          </select>
        </label>

        <label className={labelClass}>
          AI Model
          <select
            className={selectClass}
            value={workload.model}
            onChange={(e) => update("model", e.target.value)}
          >
            {availableModels.map((model) => (
              <option key={model.id} value={model.id}>
                {model.name} ({model.tier})
              </option>
            ))}
          </select>
        </label>

        <label className={labelClass}>
          Monthly API Requests
          <input
            type="number"
            min="1"
            className={inputClass}
            value={workload.monthlyRequests}
            onChange={(e) => update("monthlyRequests", Number(e.target.value))}
            placeholder="e.g. 100000"
          />
        </label>

        <label className={labelClass}>
          Average Input Tokens / Request
          <input
            type="number"
            min="0"
            className={inputClass}
            value={workload.inputTokens}
            onChange={(e) => update("inputTokens", Number(e.target.value))}
            placeholder="e.g. 1500"
          />
        </label>

        <label className={labelClass}>
          Average Output Tokens / Request
          <input
            type="number"
            min="0"
            className={inputClass}
            value={workload.outputTokens}
            onChange={(e) => update("outputTokens", Number(e.target.value))}
            placeholder="e.g. 500"
          />
        </label>

        <label className={labelClass}>
          Workload Type
          <select
            className={selectClass}
            value={workload.taskType}
            onChange={(e) => update("taskType", e.target.value as WorkloadType)}
          >
            {taskTypes.map((task) => (
              <option key={task} value={task}>
                {task}
              </option>
            ))}
          </select>
        </label>

        <label className={labelClass}>
          Quality Requirement
          <select
            className={selectClass}
            value={workload.quality}
            onChange={(e) =>
              update("quality", e.target.value as QualityRequirement)
            }
          >
            {qualityOptions.map((quality) => (
              <option key={quality} value={quality}>
                {quality}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="mt-6 text-sm font-medium text-teal-400 hover:text-teal-300"
      >
        {showAdvanced ? "Hide" : "Show"} advanced optimization settings
      </button>

      {showAdvanced && (
        <div className="mt-5 grid gap-5 border-t border-white/10 pt-5 md:grid-cols-2">
          <label className={labelClass}>
            Prompt caching percentage: {workload.cachingPercentage}%
            <input
              type="range"
              min="0"
              max="100"
              value={workload.cachingPercentage}
              onChange={(e) =>
                update("cachingPercentage", Number(e.target.value))
              }
              className="mt-4 w-full accent-teal-400"
            />
          </label>

          <label className={labelClass}>
            Batch processing percentage: {workload.batchPercentage}%
            <input
              type="range"
              min="0"
              max="100"
              value={workload.batchPercentage}
              onChange={(e) =>
                update("batchPercentage", Number(e.target.value))
              }
              className="mt-4 w-full accent-teal-400"
            />
          </label>
        </div>
      )}
    </div>
  );
}
