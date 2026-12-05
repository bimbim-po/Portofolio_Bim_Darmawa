'use client';

import { useEffect, useId, useRef } from 'react';
import { ArrowUpRight, Award, X } from 'lucide-react';
import type { CredentialItem } from '@/data/portfolio';

interface CertificateModalProps {
  credential: CredentialItem | null;
  onClose: () => void;
}

export function CertificateModal({
  credential,
  onClose,
}: CertificateModalProps) {
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!credential) {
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
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [credential]);

  if (!credential) {
    return null;
  }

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
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="skew-tag bg-emerald-500 px-3 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950">
              {credential.issuer}
            </span>
            <span className="font-mono text-xs px-2.5 py-0.5 border border-zinc-300 dark:border-emerald-500/25 bg-white dark:bg-[#111111] text-zinc-700 dark:text-zinc-300">
              {credential.period}
            </span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate modal"
            className="shrink-0 border border-zinc-300 dark:border-emerald-500/30 bg-white dark:bg-[#111111] p-1.5 text-zinc-600 dark:text-zinc-300 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6 space-y-5">
          {credential.imageUrl && (
            <div className="border border-zinc-300 dark:border-emerald-500/25 bg-zinc-100 dark:bg-[#0A0A0A] p-2 sm:p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={credential.imageUrl}
                alt={`${credential.title} certificate issued by ${credential.issuer}`}
                className="max-h-[50vh] w-full object-contain mx-auto"
              />
            </div>
          )}

          <div className="space-y-3">
            <h2
              id={titleId}
              className="font-display text-2xl sm:text-3xl tracking-wide uppercase text-zinc-950 dark:text-white leading-tight"
            >
              {credential.title}
            </h2>

            {credential.credentialId && (
              <p className="border border-zinc-300 dark:border-emerald-500/20 border-l-2 border-l-emerald-500 dark:border-l-emerald-500 bg-zinc-50 dark:bg-[#0A0A0A] px-3.5 py-2 font-mono text-xs text-zinc-700 dark:text-zinc-300 break-all">
                Credential ID: {credential.credentialId}
              </p>
            )}

            {credential.skills && credential.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {credential.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-2.5 py-1 border border-zinc-300 dark:border-emerald-500/25 bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-800 dark:text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 dark:border-emerald-500/20 bg-zinc-100/80 dark:bg-[#0A0A0A] pl-5 pr-7 py-4 sm:pl-6 sm:pr-8">
          <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400 break-all">
            {credential.credentialUrl
              ? 'CREDENTIAL // VERIFIED'
              : credential.credentialId
                ? `CREDENTIAL // ${credential.credentialId}`
                : 'CREDENTIAL // VERIFIED'}
          </span>

          {credential.credentialUrl ? (
            <a
              href={credential.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="skew-btn inline-flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950 transition-colors"
            >
              <span>Verify Credential</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 dark:text-zinc-400">
              <Award className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>Issued {credential.period}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
