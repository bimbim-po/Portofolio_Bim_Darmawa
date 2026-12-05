'use client';

import {
  BarChart3,
  Code2,
  Cpu,
  Database,
  Languages,
  Layers,
  ScanLine,
} from 'lucide-react';
import { STACK_GROUPS } from '@/data/portfolio';

const GROUP_ICONS: Record<string, typeof Cpu> = {
  languages: Code2,
  'ml-cv': Cpu,
  'data-analytics': BarChart3,
  'backend-cloud': Database,
  'annotation-qa': ScanLine,
  'spoken-languages': Languages,
};

export function StackSection() {
  return (
    <section id="stack" className="bg-[#EFEFED]/70 dark:bg-[#0D0D0D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 mb-10 sm:mb-12">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <span className="skew-tag bg-emerald-500 text-zinc-950 px-3.5 py-2 inline-flex items-center justify-center shrink-0">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-4xl sm:text-5xl leading-[0.95] tracking-wide uppercase text-zinc-950 dark:text-white min-w-0">
              Core Technical Stack
            </h2>
          </div>

          <div className="flex flex-1 items-center gap-3 min-w-[72px]">
            <div
              className="flex-1 h-px bg-gradient-to-r from-emerald-500/70 via-emerald-500/20 to-transparent"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 dark:text-emerald-400 shrink-0">
              03
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {STACK_GROUPS.map((group, index) => {
            const GroupIcon = GROUP_ICONS[group.id] ?? Cpu;

            return (
              <div
                key={group.id}
                className="cut-card relative overflow-hidden bg-white dark:bg-[#111111] border border-zinc-300 dark:border-emerald-500/20 border-l-2 border-l-emerald-500 dark:border-l-emerald-500 hover:border-emerald-500/70 hover:border-l-emerald-500 transition-colors p-6 flex flex-col justify-between gap-6"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 [clip-path:polygon(0_0,100%_0,100%_100%)]"
                />

                <div className="relative space-y-4">
                  <div className="flex items-center justify-between gap-3 pr-4">
                    <span className="h-10 w-10 inline-flex items-center justify-center border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                      <GroupIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 dark:text-emerald-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl tracking-wide uppercase text-zinc-950 dark:text-white">
                      {group.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {group.description}
                    </p>
                  </div>
                </div>

                <ul className="relative flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-xs px-2.5 py-1 border border-zinc-300 dark:border-emerald-500/20 bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-800 dark:text-zinc-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
