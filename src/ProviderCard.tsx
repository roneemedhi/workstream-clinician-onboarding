import { Flag, ArrowRight, Clock, CheckCircle2 } from "lucide-react";
import type { Provider, Stage } from "./types";

interface Props {
  provider: Provider;
  onAdvance: (id: string) => void;
  onActivate: (id: string) => void;
}

export default function ProviderCard({ provider, onAdvance, onActivate }: Props) {
  const isFinal = provider.stage === "activation";

  return (
    <div className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-start gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${provider.avatarColor}`}
        >
          {provider.initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-sm font-semibold text-slate-900">
              {provider.name}
            </h3>
            {provider.flagged && (
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-rose-600">
                <Flag className="h-3 w-3" />
                Flagged
              </span>
            )}
          </div>
          <p className="truncate text-xs text-slate-500">{provider.specialty}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400">
            <span className="font-mono">{provider.license}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>{provider.state}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {provider.submittedDaysAgo}d in queue
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4">
        {isFinal ? (
          <button
            onClick={() => onActivate(provider.id)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 active:bg-emerald-800"
          >
            <CheckCircle2 className="h-4 w-4" />
            Activate Provider
          </button>
        ) : (
          <button
            onClick={() => onAdvance(provider.id)}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
          >
            Advance to {nextStageLabel(provider.stage)}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

function nextStageLabel(stage: Stage): string {
  if (stage === "credential") return "Compliance";
  if (stage === "compliance") return "Activation";
  return "Activation";
}
