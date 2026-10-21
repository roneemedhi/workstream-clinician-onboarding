import { Plus, Search, Bell, Settings } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
            <span className="text-sm font-bold">W</span>
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-slate-900">
              WorkStream
            </h1>
            <p className="text-[11px] text-slate-500">Provider Onboarding Pipeline</p>
          </div>
        </div>

        <div className="hidden flex-1 px-8 md:block">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search providers, licenses, states…"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-slate-300"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="hidden items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 sm:flex">
            <Plus className="h-4 w-4" />
            New Provider
          </button>
          <button className="relative rounded-lg border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-50">
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>
          <button className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-50">
            <Settings className="h-4 w-4" />
          </button>
          <div className="ml-1 h-8 w-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-900" />
        </div>
      </div>
    </header>
  );
}
