import React from 'react';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { PROFILE, PROOF_STRIP } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from '@/components/BrandIcons';
import { HeroPortraitPanel } from '@/components/HeroPortraitPanel';

const HIGHLIGHT_PHRASE = 'AI, Computer Vision & Data';

export function Hero() {
  const highlightIndex = PROFILE.headline.indexOf(HIGHLIGHT_PHRASE);
  const headlineBefore =
    highlightIndex >= 0 ? PROFILE.headline.slice(0, highlightIndex) : '';
  const headlineAfter =
    highlightIndex >= 0
      ? PROFILE.headline.slice(highlightIndex + HIGHLIGHT_PHRASE.length)
      : PROFILE.headline;

  const socialLinks = [
    {
      label: 'GitHub',
      ariaLabel: 'GitHub profile',
      href: PROFILE.links.github,
      icon: <GitHubIcon />,
    },
    {
      label: 'LinkedIn',
      ariaLabel: 'LinkedIn profile',
      href: PROFILE.links.linkedin,
      icon: <LinkedInIcon />,
    },
  ];

  return (
    <section id="top">
      {/* Band 1 — Hero Split */}
      <div className="emerald-halftone">
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-10 sm:px-6 sm:pt-10 sm:pb-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 lg:col-span-7">
              <div className="skew-tag inline-flex max-w-full bg-emerald-500/45 p-px">
                <div className="skew-tag inline-flex max-w-full items-start gap-2.5 bg-zinc-900 px-4 py-1.5 font-mono text-[11px] text-emerald-400 sm:items-center sm:px-5 sm:text-[11px] dark:bg-[#111111]">
                  <span
                    className="relative mt-1 flex h-2 w-2 shrink-0 sm:mt-0"
                    aria-hidden="true"
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="leading-snug">{PROFILE.statusBadge}</span>
                </div>
              </div>

              <h1 className="display-shadow mt-4 font-display text-5xl leading-[0.94] tracking-wide text-zinc-950 uppercase sm:text-7xl dark:text-white">
                {highlightIndex >= 0 ? (
                  <>
                    {headlineBefore}
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {HIGHLIGHT_PHRASE}
                    </span>
                    {headlineAfter}
                  </>
                ) : (
                  PROFILE.headline
                )}
              </h1>

              <p className="mt-3 border-l-2 border-emerald-500 pl-3 font-mono text-xs font-semibold tracking-wide text-emerald-700 sm:text-sm dark:text-emerald-400">
                {PROFILE.roleLine}
              </p>

              <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-[17px] dark:text-zinc-300">
                {PROFILE.bio}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="skew-btn inline-flex items-center gap-2 bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
                >
                  <span>View Case Studies</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.links.cv}
                  download="Bim_Darmawa_CV.pdf"
                  className="skew-btn group inline-flex bg-zinc-400 p-px transition-colors hover:bg-emerald-600 dark:bg-emerald-500/45 dark:hover:bg-emerald-400"
                >
                  <span className="skew-btn inline-flex items-center gap-2 bg-white px-6 py-[11px] text-sm font-semibold text-zinc-950 transition-colors group-hover:text-emerald-700 dark:bg-[#111111] dark:text-zinc-100 dark:group-hover:text-emerald-400">
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Download CV</span>
                  </span>
                </a>

                <div className="flex flex-wrap items-center gap-1 sm:ml-1">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.ariaLabel}
                      className="inline-flex items-center gap-1.5 border border-transparent px-3 py-2.5 font-mono text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-white hover:text-emerald-700 dark:text-zinc-300 dark:hover:border-emerald-500/40 dark:hover:bg-[#111111] dark:hover:text-emerald-400"
                    >
                      {link.icon}
                      <span>{link.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-65"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <HeroPortraitPanel />
            </div>
          </div>
        </div>
      </div>

      {/* Band 2 — Full-Width Diagonal-Striped KPI Proof Bar */}
      <div className="diagonal-stripes w-full border-y-2 border-emerald-500/80 bg-zinc-100 py-7 sm:py-9 dark:bg-[#111111]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-4 gap-y-6 px-4 text-center sm:grid-cols-3 sm:gap-8 sm:px-6">
          {PROOF_STRIP.map((item) => (
            <div key={item.kicker} className="flex min-w-0 flex-col items-center">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                {item.kicker}
              </div>
              <div className="mt-2 font-display text-[22px] leading-tight tracking-wide text-zinc-950 sm:text-4xl lg:text-[31px] xl:text-[35px] dark:text-white">
                {item.value}
              </div>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
