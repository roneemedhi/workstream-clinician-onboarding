import { useMemo } from "react";
import { Clock, TrendingDown, TrendingUp, CheckCircle2 } from "lucide-react";
import type { Provider } from "./types";
import { KPI } from "./data";

interface Props {
  providers: Provider[];
}

export default function KpiBanner({ providers }: Props) {
  const stats = useMemo(() => {
    const activated = providers.filter((p) => p.stage === "activation");
    // Average time-to-hire: days since submission, weighted by stage progress.
    const avg =
      providers.reduce((sum, p) => sum + p.submittedDaysAgo, 0) /
      providers.length;
    const onTarget = avg <= KPI.targetDays;
    const delta = avg - KPI.baselineAvg;
    const completedThisCycle = 8; // mock figure for the rolling 30-day window
    return { avg, onTarget, delta, activatedCount: activated.length, completedThisCycle };
  }, [providers]);

  const deltaBetter = stats.delta <= 0;

  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Time-to-Hire (rolling 30d)
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-slate-900">
                {stats.avg.toFixed(1)} days
              </span>
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold ${
                  deltaBetter ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {deltaBetter ? (
                  <TrendingDown className="h-3.5 w-3.5" />
                ) : (
                  <TrendingUp className="h-3.5 w-3.5" />
                )}
                {Math.abs(stats.delta).toFixed(1)}d vs last quarter
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-6">
          <KpiStat
            label="Corporate Target"
            value={`≤ ${KPI.targetDays} days`}
            tone="neutral"
          />
          <div className="hidden h-10 w-px bg-slate-200 sm:block" />
          <KpiStat
            label="Status"
            value={stats.onTarget ? "On Target" : "Over Target"}
            tone={stats.onTarget ? "good" : "bad"}
          />
          <div className="hidden h-10 w-px bg-slate-200 sm:block" />
          <KpiStat
            label="In Pipeline"
            value={`${providers.length}`}
            tone="neutral"
          />
          <div className="hidden h-10 w-px bg-slate-200 sm:block" />
          <KpiStat
            label="Activated (30d)"
            value={`${stats.completedThisCycle}`}
            tone="good"
            icon
          />
        </div>
      </div>

      <div className="h-1 w-full bg-slate-100">
        <div
          className={`h-full transition-all duration-700 ${
            stats.onTarget ? "bg-emerald-500" : "bg-amber-500"
          }`}
          style={{
            width: `${Math.min(100, (stats.avg / (KPI.targetDays * 1.5)) * 100)}%`,
          }}
        />
      </div>
    </div>
  );
}

function KpiStat({
  label,
  value,
  tone,
  icon,
}: {
  label: string;
  value: string;
  tone: "good" | "bad" | "neutral";
  icon?: boolean;
}) {
  const valueColor =
    tone === "good"
      ? "text-emerald-600"
      : tone === "bad"
      ? "text-rose-600"
      : "text-slate-900";
  return (
    <div className="text-right">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className={`flex items-center justify-end gap-1 text-lg font-semibold ${valueColor}`}>
        {icon && <CheckCircle2 className="h-4 w-4" />}
        {value}
      </p>
    </div>
  );
}
