'use client';

import React, { useState } from 'react';
import { PROFILE } from '@/data/portfolio';

/**
 * Tactical Emerald angular portrait frame for the Hero split section.
 * Displays PROFILE.photoUrl when configured and falls back cleanly to a
 * monogram viewfinder slot when null or if loading fails.
 */
export function HeroPortraitPanel() {
  const [imageError, setImageError] = useState(false);
  const photoSrc = !imageError ? PROFILE.photoUrl : null;

  return (
    <div className="relative w-full max-w-full pr-2 pb-2">
      <div
        aria-hidden="true"
        className="cut-card pointer-events-none absolute top-2 right-0 bottom-0 left-2 border border-emerald-500/40 bg-emerald-500/15 dark:bg-emerald-500/12"
      />

      <div className="cut-card relative w-full overflow-hidden border border-zinc-300 bg-white shadow-[8px_8px_0px_rgba(16,185,129,0.16)] dark:border-emerald-500/40 dark:bg-[#111111]">
        {/* Top status bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-zinc-50 px-3.5 py-2.5 sm:px-4 dark:bg-[#0B0B0B]">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className="relative flex h-2 w-2 shrink-0"
              aria-hidden="true"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="truncate font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
              PROFILE // PORTRAIT
            </span>
          </div>

          <span className="shrink-0 border border-emerald-500/45 bg-emerald-500/12 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            UTC+7
          </span>
        </div>

        {/* Portrait viewport */}
        <div className="emerald-halftone relative aspect-[4/5] max-h-[380px] w-full overflow-hidden border-y border-zinc-200 bg-zinc-100 dark:border-emerald-500/20 dark:bg-[#0A0A0A]">
          {/* Subtle corner viewfinder brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 z-10 h-4 w-4 border-t-2 border-l-2 border-emerald-500/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 z-10 h-4 w-4 border-t-2 border-r-2 border-emerald-500/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 z-10 h-4 w-4 border-b-2 border-l-2 border-emerald-500/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 z-10 h-4 w-4 border-r-2 border-b-2 border-emerald-500/60"
          />

          {photoSrc ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoSrc}
                alt={PROFILE.name}
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-top"
              />
            </>
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
              {/* Subtle geometric grid lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.08)_1px,transparent_1px)] bg-[size:32px_32px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 border border-dashed border-emerald-500/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-6 left-6 h-px bg-emerald-500/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-6 bottom-6 left-1/2 w-px bg-emerald-500/15"
              />

              {/* Bold BD monogram emblem */}
              <div className="relative flex flex-col items-center gap-4">
                <div className="cut-card-sm border border-emerald-500/45 bg-white/90 px-7 py-5 shadow-[4px_4px_0px_rgba(16,185,129,0.18)] dark:bg-[#111111]/95">
                  <span className="display-shadow block font-display text-6xl leading-none tracking-wider text-zinc-950 uppercase sm:text-7xl dark:text-white">
                    {PROFILE.monogram}
                  </span>
                </div>

                <span className="border border-emerald-500/35 bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 sm:text-[11px] dark:bg-[#111111]/95 dark:text-emerald-400">
                  PORTRAIT SLOT · public/bim-photo.jpg
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom caption strip */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 bg-zinc-50 px-4 py-3 pr-7 dark:bg-[#0B0B0B]">
          <span className="font-display text-2xl leading-none tracking-wide text-zinc-950 uppercase dark:text-white">
            {PROFILE.name}
          </span>
          <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
            AI &amp; CV Engineer · Salatiga, ID
          </span>
        </div>
      </div>
    </div>
  );
}
