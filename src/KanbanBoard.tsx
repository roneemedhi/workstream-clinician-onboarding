import type { Provider, Stage } from "./types";
import { STAGES } from "./types";
import ProviderCard from "./ProviderCard";

interface Props {
  providers: Provider[];
  onAdvance: (id: string) => void;
  onActivate: (id: string) => void;
}

const accentMap: Record<string, { bar: string; chip: string; dot: string; count: string }> = {
  amber: { bar: "bg-amber-500", chip: "bg-amber-50 text-amber-700", dot: "bg-amber-500", count: "text-amber-600" },
  sky: { bar: "bg-sky-500", chip: "bg-sky-50 text-sky-700", dot: "bg-sky-500", count: "text-sky-600" },
  emerald: { bar: "bg-emerald-500", chip: "bg-emerald-50 text-emerald-700", dot: "bg-emerald-500", count: "text-emerald-600" },
};

export default function KanbanBoard({ providers, onAdvance, onActivate }: Props) {
  const grouped = STAGES.reduce<Record<Stage, Provider[]>>((acc, s) => {
    acc[s.id] = providers.filter((p) => p.stage === s.id);
    return acc;
  }, { credential: [], compliance: [], activation: [] });

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {STAGES.map((stage) => {
        const a = accentMap[stage.accent];
        const items = grouped[stage.id];
        return (
          <section
            key={stage.id}
            className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60"
          >
            <div className="flex items-center justify-between px-4 pt-4">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${a.dot}`} />
                <h2 className="text-sm font-semibold text-slate-800">{stage.title}</h2>
              </div>
              <span className={`rounded-full ${a.chip} px-2 py-0.5 text-xs font-semibold`}>
                {items.length}
              </span>
            </div>
            <p className="px-4 pb-3 pt-1 text-xs text-slate-500">{stage.subtitle}</p>
            <div className={`h-0.5 w-full ${a.bar}`} />

            <div className="flex-1 space-y-3 p-3">
              {items.length === 0 ? (
                <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-slate-200 text-xs text-slate-400">
                  No providers in this stage
                </div>
              ) : (
                items.map((p) => (
                  <ProviderCard
                    key={p.id}
                    provider={p}
                    onAdvance={onAdvance}
                    onActivate={onActivate}
                  />
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
