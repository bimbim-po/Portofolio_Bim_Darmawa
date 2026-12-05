'use client';

import { useEffect, useId, useRef } from 'react';
import { ExternalLink, Lock, Wrench, X } from 'lucide-react';
import type { Project } from '@/data/portfolio';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import { GitHubIcon } from '@/components/BrandIcons';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const frameId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const emptyLinksLabel =
    project.emptyLinksLabel ??
    (project.status.toLowerCase().includes('private')
      ? 'Private Repo'
      : 'In Progress');
  const isPrivateRepo = emptyLinksLabel.toLowerCase().includes('private');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm p-3 sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="cut-card relative w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden bg-white dark:bg-[#111111] border border-zinc-300 dark:border-emerald-500/40 border-l-2 border-l-emerald-500 dark:border-l-emerald-500 text-zinc-950 dark:text-zinc-100 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-emerald-500/20 bg-zinc-100/80 dark:bg-[#0A0A0A] px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="skew-tag bg-emerald-500 px-3 py-0.5 font-mono text-xs font-bold text-zinc-950">
              {project.rfcNumber}
            </span>
            <span className="font-mono text-xs px-2.5 py-0.5 border border-zinc-300 dark:border-emerald-500/25 bg-white dark:bg-[#111111] text-zinc-700 dark:text-zinc-300">
              {project.category}
            </span>
            <span className="font-mono text-xs px-2.5 py-0.5 border border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400">
              {project.status}
            </span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="shrink-0 border border-zinc-300 dark:border-emerald-500/30 bg-white dark:bg-[#111111] p-1.5 text-zinc-600 dark:text-zinc-300 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6 space-y-6">
          <header className="space-y-2">
            <h2
              id={titleId}
              className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-zinc-950 dark:text-white"
            >
              {project.title}
            </h2>
            <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
              {project.role} · {project.period}
            </p>
            <p className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              {project.headlineMetric}
            </p>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {project.summary}
            </p>
          </header>

          <section className="space-y-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              01 // PROBLEM &amp; GOAL
            </h3>
            <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.problem}
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              02 // SYSTEM ARCHITECTURE
            </h3>
            <ArchitectureDiagram architectureKey={project.architectureKey} />
            <p className="border border-zinc-300 dark:border-emerald-500/20 border-l-2 border-l-emerald-500 dark:border-l-emerald-500 bg-zinc-50 dark:bg-[#0A0A0A] px-3.5 py-2.5 font-mono text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.architectureSummary}
            </p>
          </section>

          <section className="space-y-3.5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              03 // KEY ENGINEERING DECISIONS &amp; METRICS
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="cut-card-sm border border-zinc-300 dark:border-emerald-500/20 bg-zinc-50 dark:bg-[#0A0A0A] p-3"
                >
                  <div className="font-mono text-[11px] uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
                    {metric.label}
                  </div>
                  <div className="mt-1 font-mono text-xs sm:text-sm font-semibold text-zinc-950 dark:text-white break-words">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
            <ul className="space-y-2 pt-1">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-emerald-500"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              04 // FULL TECH STACK
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 border border-zinc-300 dark:border-emerald-500/25 bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-800 dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 dark:border-emerald-500/20 bg-zinc-100/80 dark:bg-[#0A0A0A] pl-5 pr-7 py-4 sm:pl-6 sm:pr-8">
          <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
            {project.rfcNumber} · {project.category}
          </span>
          {project.links.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2.5">
              {project.links.map((link) => {
                const Icon = link.kind === 'repo' ? GitHubIcon : ExternalLink;
                return link.kind === 'live' ? (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="skew-btn inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950 transition-colors"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                ) : (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="skew-btn group inline-flex bg-zinc-300 dark:bg-emerald-500/35 hover:bg-emerald-500 p-px transition-colors"
                  >
                    <span className="skew-btn inline-flex items-center gap-1.5 bg-white dark:bg-[#111111] px-4 py-[5px] font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{link.label}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 dark:text-zinc-400">
              {isPrivateRepo ? (
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{emptyLinksLabel}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
