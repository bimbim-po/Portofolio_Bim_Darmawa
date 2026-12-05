'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Globe,
  MessageCircle,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  PROFILE,
  WHATSAPP_URL,
} from '@/data/portfolio';
import { useToast } from '@/components/ToastProvider';
import { GitHubIcon, LinkedInIcon } from '@/components/BrandIcons';
import { copyTextToClipboard } from '@/lib/clipboard';

export function Footer() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyTextToClipboard(CONTACT_EMAIL);
    if (!ok) {
      showToast(`Email: ${CONTACT_EMAIL}`);
      return;
    }

    if (resetTimerRef.current !== null) {
      clearTimeout(resetTimerRef.current);
    }

    setCopied(true);
    showToast('Email copied to clipboard');
    resetTimerRef.current = setTimeout(() => {
      setCopied(false);
      resetTimerRef.current = null;
    }, 2000);
  }, [showToast]);

  return (
    <footer
      id="connect"
      className="relative overflow-hidden bg-emerald-500 text-zinc-950 accent-halftone border-t-2 border-emerald-400"
    >
      {/* Symmetrical geometric reticle corner accents */}
      <span
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute top-6 left-6 h-8 w-8 border-t-2 border-l-2 border-zinc-950/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute top-6 right-6 h-8 w-8 border-t-2 border-r-2 border-zinc-950/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute bottom-6 left-6 h-8 w-8 border-b-2 border-l-2 border-zinc-950/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute bottom-6 right-6 h-8 w-8 border-b-2 border-r-2 border-zinc-950/35"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-24 text-center flex flex-col items-center">
        <div className="skew-tag inline-flex items-center justify-center gap-2 bg-zinc-950 text-emerald-400 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-wider px-5 sm:px-6 py-1.5 mb-7 max-w-full">
          <span
            className="h-1.5 w-1.5 shrink-0 rotate-45 bg-emerald-400"
            aria-hidden="true"
          />
          <span>{PROFILE.statusBadge}</span>
        </div>

        <h2 className="font-display text-6xl sm:text-8xl leading-[0.88] tracking-wide uppercase">
          <span className="block text-white">LET&apos;S SHIP</span>
          <span className="block text-zinc-950">REAL SYSTEMS</span>
        </h2>

        <p className="mt-5 text-sm sm:text-base font-medium text-zinc-950/90 max-w-xl mx-auto leading-relaxed">
          {PROFILE.connectHeadline}
        </p>

        <p className="mt-3 font-mono text-xs font-semibold tracking-wider text-zinc-950/85 break-all sm:break-normal">
          SALATIGA, CENTRAL JAVA, INDONESIA · UTC+7 · {CONTACT_EMAIL}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5 w-full">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="skew-btn inline-flex items-center justify-center gap-2 bg-zinc-950 text-white hover:bg-zinc-900 px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-colors focus-visible:outline-zinc-950"
          >
            <LinkedInIcon className="h-4 w-4 shrink-0" />
            <span>Message on LinkedIn</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => {
              void handleCopyEmail();
            }}
            aria-label={`Copy email address ${CONTACT_EMAIL}`}
            className="skew-btn inline-flex min-w-[164px] items-center justify-center gap-2 whitespace-nowrap bg-white text-zinc-950 hover:bg-zinc-100 px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-colors focus-visible:outline-zinc-950"
          >
            {copied ? (
              <Check
                className="h-4 w-4 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
            ) : (
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied' : 'Copy Email'}</span>
          </button>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message on WhatsApp"
            className="skew-btn inline-flex items-center justify-center gap-2 bg-zinc-950 text-emerald-400 hover:bg-zinc-900 px-5 sm:px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide transition-colors focus-visible:outline-zinc-950"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            href={PROFILE.links.cv}
            download="Bim_Darmawa_CV.pdf"
            className="skew-btn group inline-flex bg-zinc-950 p-[2px] transition-colors focus-visible:outline-zinc-950"
          >
            <span className="skew-btn inline-flex items-center justify-center gap-2 bg-emerald-500 group-hover:bg-zinc-950 text-zinc-950 group-hover:text-white px-5 sm:px-6 py-[10px] text-xs sm:text-sm font-semibold tracking-wide transition-colors">
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download CV</span>
            </span>
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
            title="GitHub"
            className="h-10 w-10 inline-flex items-center justify-center border border-zinc-950/35 text-zinc-950 hover:bg-zinc-950 hover:text-emerald-400 transition-colors focus-visible:outline-zinc-950"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            title="LinkedIn"
            className="h-10 w-10 inline-flex items-center justify-center border border-zinc-950/35 text-zinc-950 hover:bg-zinc-950 hover:text-emerald-400 transition-colors focus-visible:outline-zinc-950"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.links.vrimae}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vrimae website (opens in a new tab)"
            title="Vrimae"
            className="h-10 w-10 inline-flex items-center justify-center border border-zinc-950/35 text-zinc-950 hover:bg-zinc-950 hover:text-emerald-400 transition-colors focus-visible:outline-zinc-950"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-950/20 w-full flex items-center justify-center font-mono text-xs font-medium text-zinc-950/85">
          <span>Bim Darmawa · Salatiga, Central Java, Indonesia (UTC+7)</span>
        </div>
      </div>
    </footer>
  );
}
