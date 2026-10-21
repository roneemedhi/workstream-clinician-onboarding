import { useState } from "react";
import Header from "./Header";
import KpiBanner from "./KpiBanner";
import KanbanBoard from "./KanbanBoard";
import { INITIAL_PROVIDERS, type Provider, type Stage } from "./types";
import { CheckCircle2 } from "lucide-react";

const STAGE_ORDER: Stage[] = ["credential", "compliance", "activation"];

export default function App() {
  const [providers, setProviders] = useState<Provider[]>(INITIAL_PROVIDERS);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout((showToast as any)._t);
    (showToast as any)._t = window.setTimeout(() => setToast(null), 2400);
  };

  const advance = (id: string) => {
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const idx = STAGE_ORDER.indexOf(p.stage);
        const next = STAGE_ORDER[Math.min(idx + 1, STAGE_ORDER.length - 1)];
        return { ...p, stage: next };
      }),
    );
    const p = providers.find((x) => x.id === id);
    if (p) showToast(`${p.name} advanced to the next stage.`);
  };

  const activate = (id: string) => {
    setProviders((prev) => prev.filter((p) => p.id !== id));
    const p = providers.find((x) => x.id === id);
    if (p) showToast(`${p.name} activated and onboarded.`);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <KpiBanner providers={providers} />
      <main className="mx-auto max-w-7xl px-6 py-6">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Onboarding Pipeline</h2>
            <p className="text-sm text-slate-500">
              Move clinicians through verification, auditing, and activation.
            </p>
          </div>
          <div className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-500 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Live pipeline
          </div>
        </div>

        <KanbanBoard providers={providers} onAdvance={advance} onActivate={activate} />
      </main>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}
