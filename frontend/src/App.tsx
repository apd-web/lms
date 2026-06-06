import { useEffect, useState } from 'react';
import { Bell, BookOpen, LayoutDashboard, Search, ShieldCheck, SunMedium, MoonStar } from 'lucide-react';

import { AppShell } from '@/components/layout/app-shell';
import { getInitialTheme, setThemeMode, type ThemeMode } from '@/lib/theme';

const highlights = [
  {
    label: 'Institution overview',
    value: '12 branches',
    detail: 'Unified visibility across campuses and departments',
  },
  {
    label: 'Active circulation',
    value: '1,284 items',
    detail: 'Real-time borrowing, returns, holds, and fines',
  },
  {
    label: 'Digital collections',
    value: '48,912 assets',
    detail: 'Books, journals, media, and licensed content',
  },
  {
    label: 'Compliance status',
    value: 'App Check enforced',
    detail: 'Protected operations only with verified requests',
  },
];

const modules = [
  'Catalog intelligence',
  'Circulation workflows',
  'Member lifecycle',
  'Inventory audits',
  'Acquisition tracking',
  'AI search assistant',
];

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());

  useEffect(() => {
    setThemeMode(theme);
  }, [theme]);

  return (
    <AppShell
      brand="Atlas LMS"
      subtitle="Enterprise library operations for multi-tenant institutions"
      actions={
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200"
          onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
        >
          {theme === 'dark' ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      }
    >
      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.9fr]">
        <article className="overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/90 p-6 shadow-[0_18px_80px_rgba(15,23,42,0.12)] backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 font-medium text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              Secure by default
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 font-medium text-white dark:bg-white dark:text-slate-900">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard-centric workflows
            </span>
          </div>

          <div className="mt-8 max-w-3xl space-y-5">
            <p className="font-display text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white md:text-6xl">
              Modern library operations with institutional-grade control.
            </p>
            <p className="max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 md:text-lg">
              Manage cataloging, circulation, digital assets, roles, and analytics from a single SaaS platform built for universities,
              schools, public libraries, and knowledge centers.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60"
              >
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
                <p className="mt-3 font-display text-2xl font-bold text-slate-950 dark:text-white">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </article>

        <aside className="grid gap-6">
          <div className="rounded-[2rem] border border-slate-200/70 bg-slate-950 p-6 text-white shadow-[0_18px_80px_rgba(15,23,42,0.2)] dark:border-slate-800">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Operations console</p>
                <h2 className="mt-3 font-display text-2xl font-bold">Search, govern, act.</h2>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <Search className="h-6 w-6" />
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              {modules.map((module) => (
                <div key={module} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="text-sm font-medium text-slate-100">{module}</span>
                  <BookOpen className="h-4 w-4 text-slate-300" />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200/70 bg-white/90 p-6 shadow-[0_18px_80px_rgba(15,23,42,0.12)] dark:border-slate-800 dark:bg-slate-950/80">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Alert center</p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">Realtime institutional signals</h3>
              </div>
              <Bell className="h-5 w-5 text-slate-500 dark:text-slate-400" />
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <li className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-900/60">Overdue return queue within SLA thresholds.</li>
              <li className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-900/60">App Check and authentication enforcement active.</li>
              <li className="rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-900/60">Acquisition approvals pending for branch administrators.</li>
            </ul>
          </div>
        </aside>
      </section>
    </AppShell>
  );
}
