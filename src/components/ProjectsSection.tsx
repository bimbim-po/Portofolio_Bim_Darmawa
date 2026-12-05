'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Lock, Terminal, Wrench } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from '@/data/portfolio';
import { CaseStudyModal } from '@/components/CaseStudyModal';
import { GitHubIcon } from '@/components/BrandIcons';

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleOpenCaseStudy = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const match = PROJECTS.find((item) => item.id === customEvent.detail);
      if (match) {
        setSelectedProject(match);
      }
    };

    window.addEventListener('open-case-study', handleOpenCaseStudy);
    return () => {
      window.removeEventListener('open-case-study', handleOpenCaseStudy);
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = Object.fromEntries(
      PROJECT_CATEGORIES.map((category) => [
        category,
        category === 'All' ? PROJECTS.length : 0,
      ]),
    ) as Record<ProjectCategory, number>;

    for (const project of PROJECTS) {
      counts[project.category] += 1;
    }

    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="bg-[#EFEFED]/70 dark:bg-[#0D0D0D] border-b border-zinc-200 dark:border-emerald-500/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
        <div className="flex flex-col gap-7 mb-10 sm:mb-12">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <span className="skew-tag bg-emerald-500 text-zinc-950 px-3.5 py-2 inline-flex items-center justify-center shrink-0">
                <Terminal className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-4xl sm:text-5xl leading-[0.95] tracking-wide uppercase text-zinc-950 dark:text-white min-w-0">
                Selected Systems &amp; Case Studies
              </h2>
            </div>

            <div className="flex flex-1 items-center gap-3 min-w-[72px]">
              <div
                className="flex-1 h-px bg-gradient-to-r from-emerald-500/70 via-emerald-500/20 to-transparent"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 dark:text-emerald-400 shrink-0">
                01
              </span>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={
                    isActive
                      ? 'skew-tag inline-flex items-center gap-2 bg-emerald-500 px-4 py-1.5 font-mono text-xs font-semibold text-zinc-950 transition-colors'
                      : 'skew-tag group inline-flex bg-zinc-300 dark:bg-emerald-500/25 hover:bg-emerald-500/60 dark:hover:bg-emerald-500/60 p-px transition-colors'
                  }
                >
                  {isActive ? (
                    <>
                      <span>{category}</span>
                      <span className="text-[11px] font-bold text-zinc-950/80">
                        {categoryCounts[category]}
                      </span>
                    </>
                  ) : (
                    <span className="skew-tag inline-flex items-center gap-2 bg-white dark:bg-[#111111] px-4 py-[5px] font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                      <span>{category}</span>
                      <span className="text-[11px] text-emerald-600 dark:text-emerald-400">
                        {categoryCounts[category]}
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => {
            const emptyLinksLabel =
              project.emptyLinksLabel ??
              (project.status.toLowerCase().includes('private')
                ? 'Private Repo'
                : 'In Progress');
            const isPrivateRepo = emptyLinksLabel
              .toLowerCase()
              .includes('private');

            return (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="cut-card group cursor-pointer relative overflow-hidden bg-white dark:bg-[#111111] border border-zinc-300 dark:border-emerald-500/20 border-l-2 border-l-emerald-500 dark:border-l-emerald-500 hover:border-emerald-500/70 hover:border-l-emerald-500 transition-colors p-6 flex flex-col justify-between gap-6"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 [clip-path:polygon(0_0,100%_0,100%_100%)]"
                />

                <div className="relative space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pr-4">
                    <span className="font-mono text-xs font-bold tracking-wider text-emerald-600 dark:text-emerald-400">
                      {project.rfcNumber}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 border border-zinc-300 dark:border-emerald-500/25 bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-700 dark:text-zinc-300">
                      {project.status}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-zinc-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                      {project.role} · {project.period}
                    </p>
                    <p
                      title={project.headlineMetric}
                      className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400 truncate"
                    >
                      {project.headlineMetric}
                    </p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2 py-0.5 border border-zinc-300/90 dark:border-emerald-500/20 bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-700 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="font-mono text-xs px-2 py-0.5 border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                        +{project.stack.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 dark:border-emerald-500/15 pt-4">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="skew-btn inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950 transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  {project.links.length > 0 ? (
                    <div className="flex flex-wrap items-center gap-3">
                      {project.links.map((link) => {
                        const Icon =
                          link.kind === 'repo' ? GitHubIcon : ArrowUpRight;
                        return (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(event) => event.stopPropagation()}
                            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{link.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                      {isPrivateRepo ? (
                        <Lock className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Wrench className="h-3 w-3" aria-hidden="true" />
                      )}
                      <span>{emptyLinksLabel}</span>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
