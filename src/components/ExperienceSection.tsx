'use client';

import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Compass,
  GraduationCap,
  MapPin,
  Radio,
} from 'lucide-react';
import {
  CREDENTIALS,
  EXPERIENCE_ITEMS,
  LEADERSHIP_ITEMS,
  type CredentialItem,
  type ExperienceItem,
} from '@/data/portfolio';
import { CertificateModal } from '@/components/CertificateModal';

const TYPE_ICON: Record<ExperienceItem['type'], typeof Building2> = {
  Startup: Building2,
  'Remote International': Radio,
  Education: GraduationCap,
};

export function ExperienceSection() {
  const [selectedCredential, setSelectedCredential] =
    useState<CredentialItem | null>(null);

  return (
    <section
      id="experience"
      className="bg-[#F7F7F5] dark:bg-[#0A0A0A] border-b border-zinc-200 dark:border-emerald-500/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 mb-10 sm:mb-12">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <span className="skew-tag bg-emerald-500 text-zinc-950 px-3.5 py-2 inline-flex items-center justify-center shrink-0">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-4xl sm:text-5xl leading-[0.95] tracking-wide uppercase text-zinc-950 dark:text-white min-w-0">
              Experience &amp; Education
            </h2>
          </div>

          <div className="flex flex-1 items-center gap-3 min-w-[72px]">
            <div
              className="flex-1 h-px bg-gradient-to-r from-emerald-500/70 via-emerald-500/20 to-transparent"
              aria-hidden="true"
            />
            <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 dark:text-emerald-400 shrink-0">
              02
            </span>
          </div>
        </div>

        <div className="relative pl-7 sm:pl-10 space-y-6 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-emerald-500/45">
          {EXPERIENCE_ITEMS.map((item) => {
            const Icon = TYPE_ICON[item.type];
            const isCurrent = item.period.toLowerCase().includes('present');

            return (
              <div key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={
                    isCurrent
                      ? 'absolute -left-[28px] sm:-left-[40px] top-7 h-3.5 w-3.5 rotate-45 border-2 border-[#F7F7F5] dark:border-[#0A0A0A] bg-emerald-500 ring-4 ring-emerald-500/20'
                      : 'absolute -left-[28px] sm:-left-[40px] top-7 h-3.5 w-3.5 rotate-45 border-2 border-emerald-500/60 bg-[#F7F7F5] dark:bg-[#0A0A0A]'
                  }
                />

                <article className="cut-card relative overflow-hidden bg-white dark:bg-[#111111] border border-zinc-300 dark:border-emerald-500/20 border-l-2 border-l-emerald-500 dark:border-l-emerald-500 hover:border-emerald-500/60 hover:border-l-emerald-500 transition-colors p-6">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 [clip-path:polygon(0_0,100%_0,100%_100%)]"
                  />

                  <div className="relative flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-zinc-950 dark:text-white">
                          {item.role}
                        </h3>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-0.5 border border-zinc-300 dark:border-emerald-500/25 bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-700 dark:text-zinc-300">
                          <Icon
                            className="h-3 w-3 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{item.type}</span>
                        </span>
                      </div>

                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.organization} website (opens in a new tab)`}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                        >
                          <span>{item.organization}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                          {item.organization}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-4 gap-y-2 shrink-0">
                      {isCurrent ? (
                        <span className="skew-tag inline-flex items-center bg-emerald-500 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950">
                          {item.period}
                        </span>
                      ) : (
                        <span className="skew-tag inline-flex bg-zinc-300 dark:bg-emerald-500/30 p-px">
                          <span className="skew-tag inline-flex items-center bg-zinc-100 dark:bg-[#0A0A0A] px-3.5 py-[3px] font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                            {item.period}
                          </span>
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        <span>{item.location}</span>
                      </span>
                    </div>
                  </div>

                  <p className="relative mt-3.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="relative mt-4 space-y-1.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-emerald-500"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-5 pt-4 border-t border-zinc-200 dark:border-emerald-500/15 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2.5 py-0.5 border border-zinc-300 dark:border-emerald-500/20 bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-700 dark:text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Block 1 — Certifications (6 real LinkedIn certifications) */}
        <div className="mt-14 sm:mt-16">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-3 min-w-0">
              <span className="skew-tag bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-400 px-3 py-1.5 inline-flex items-center justify-center shrink-0">
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl sm:text-3xl leading-none tracking-wide uppercase text-zinc-950 dark:text-white">
                Certifications
              </h3>
            </div>

            <div className="flex flex-1 items-center gap-3 min-w-[72px]">
              <div
                className="flex-1 h-px bg-gradient-to-r from-emerald-500/70 via-emerald-500/20 to-transparent"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 dark:text-emerald-400 shrink-0">
                {String(CREDENTIALS.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CREDENTIALS.map((cred) => (
              <article
                key={cred.id}
                onClick={() => setSelectedCredential(cred)}
                className="cut-card-sm group cursor-pointer relative overflow-hidden bg-white dark:bg-[#111111] border border-zinc-300 dark:border-emerald-500/20 border-l-2 border-l-emerald-500 dark:border-l-emerald-500 hover:border-emerald-500/60 hover:border-l-emerald-500 transition-colors p-5 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-3">
                  {cred.imageUrl && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-zinc-200 dark:border-emerald-500/20 bg-zinc-100 dark:bg-[#0A0A0A]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cred.imageUrl}
                        alt={cred.title}
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2 bottom-2 border border-emerald-500/50 bg-zinc-950/85 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      >
                        PREVIEW ↗
                      </span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="skew-tag inline-flex items-center bg-emerald-500/15 border border-emerald-500/35 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        {cred.issuer}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                        {cred.period}
                      </span>
                    </div>

                    <h4 className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-white leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {cred.title}
                    </h4>
                  </div>

                  {(cred.credentialId ||
                    (cred.skills && cred.skills.length > 0)) && (
                    <div className="space-y-2">
                      {cred.credentialId && (
                        <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 break-all">
                          Credential ID: {cred.credentialId}
                        </p>
                      )}

                      {cred.skills && cred.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {cred.skills.map((skill) => (
                            <span
                              key={skill}
                              className="font-mono text-[11px] px-2 py-0.5 border border-zinc-300 dark:border-emerald-500/20 bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-700 dark:text-zinc-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-zinc-200 dark:border-emerald-500/15 pr-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCredential(cred);
                    }}
                    aria-label={`Inspect Certificate: ${cred.title}`}
                    className="skew-btn inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-950 transition-colors"
                  >
                    <span>Inspect Certificate</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  {cred.credentialUrl && (
                    <a
                      href={cred.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Verify ${cred.title} credential (opens in a new tab)`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Block 2 — Leadership & Entrepreneurship */}
        <div className="mt-12 sm:mt-14">
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-3 min-w-0">
              <span className="skew-tag bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-400 px-3 py-1.5 inline-flex items-center justify-center shrink-0">
                <Compass className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl sm:text-3xl leading-none tracking-wide uppercase text-zinc-950 dark:text-white">
                Leadership &amp; Entrepreneurship
              </h3>
            </div>

            <div className="flex flex-1 items-center gap-3 min-w-[72px]">
              <div
                className="flex-1 h-px bg-gradient-to-r from-emerald-500/70 via-emerald-500/20 to-transparent"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 dark:text-emerald-400 shrink-0">
                {String(LEADERSHIP_ITEMS.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LEADERSHIP_ITEMS.map((item) => (
              <article
                key={item.id}
                className="cut-card relative overflow-hidden bg-white dark:bg-[#111111] border border-zinc-300 dark:border-emerald-500/20 border-l-2 border-l-emerald-500 dark:border-l-emerald-500 hover:border-emerald-500/60 hover:border-l-emerald-500 transition-colors p-6 flex flex-col justify-between gap-5"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 [clip-path:polygon(0_0,100%_0,100%_100%)]"
                />

                <div className="relative space-y-2 pr-4">
                  <span className="skew-tag inline-flex items-center bg-emerald-500/15 border border-emerald-500/35 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    {item.role}
                  </span>
                  <h4 className="font-display text-xl sm:text-2xl tracking-wide uppercase text-zinc-950 dark:text-white leading-tight">
                    {item.organization}
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="relative pt-4 border-t border-zinc-200 dark:border-emerald-500/15 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2 py-0.5 border border-zinc-300 dark:border-emerald-500/20 bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-700 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <CertificateModal
        credential={selectedCredential}
        onClose={() => setSelectedCredential(null)}
      />
    </section>
  );
}
