import type { ReactNode } from 'react';

import { Menu, Search } from 'lucide-react';

const navItems = ['Overview', 'Catalog', 'Circulation', 'Members', 'Reports'];

interface AppShellProps {
  brand: string;
  subtitle: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function AppShell({ brand, subtitle, actions, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_32%),linear-gradient(180deg,_#f8fafc_0%,_#eff6ff_100%)] text-slate-950 dark:bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.95),_rgba(2,6,23,1))] dark:text-white">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="sticky top-4 z-20 rounded-[1.75rem] border border-white/50 bg-white/80 px-5 py-4 shadow-lg shadow-slate-200/60 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70 dark:shadow-black/30">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Open navigation"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <p className="font-display text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">{brand}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
              </div>
            </div>

            <div className="flex flex-1 items-center gap-3 xl:max-w-2xl xl:justify-end">
              <label className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                <Search className="h-4 w-4" />
                <span className="text-sm">Search catalog, members, circulation...</span>
              </label>
              {actions}
            </div>
          </div>
        </header>

        <div className="mt-6 grid flex-1 gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
          <nav className="rounded-[2rem] border border-slate-200/70 bg-white/85 p-5 shadow-[0_18px_80px_rgba(15,23,42,0.08)] backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Workspace</p>
            <ul className="mt-4 space-y-2">
              {navItems.map((item, index) => (
                <li key={item}>
                  <a
                    href="#"
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-slate-950 ${
                      index === 0
                        ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                        : 'bg-slate-50 text-slate-600 dark:bg-slate-900/60 dark:text-slate-300'
                    }`}
                  >
                    {item}
                    <span className="text-xs opacity-60">0{index + 1}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-3xl bg-gradient-to-br from-sky-500 to-cyan-400 p-5 text-slate-950 shadow-lg shadow-sky-400/30">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-700">Platform status</p>
              <p className="mt-3 text-lg font-bold">Ready for multi-tenant rollout</p>
              <p className="mt-2 text-sm leading-6 text-slate-800">Firestore, Auth, Storage, Functions, and AI-assisted workflows can plug in here.</p>
            </div>
          </nav>

          <main className="space-y-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
