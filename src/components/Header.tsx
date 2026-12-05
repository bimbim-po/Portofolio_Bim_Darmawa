'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';
import { useTheme } from '@/components/ThemeProvider';
import { CommandPalette } from '@/components/CommandPalette';
import { GitHubIcon } from '@/components/BrandIcons';

export function Header() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closePalette = useCallback(() => {
    setPaletteOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setMobileMenuOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderThemeIcon = () => {
    if (!mounted) {
      return <Sun className="h-4 w-4 opacity-0" aria-hidden="true" />;
    }
    return theme === 'dark' ? (
      <Sun className="h-4 w-4" aria-hidden="true" />
    ) : (
      <Moon className="h-4 w-4" aria-hidden="true" />
    );
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-[#F7F7F5]/92 backdrop-blur-md dark:border-emerald-500/25 dark:bg-[#0A0A0A]/92">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4">
          <div className="flex min-w-0 items-center md:justify-self-start">
            <a
              href="#top"
              onClick={() => setMobileMenuOpen(false)}
              className="group inline-flex shrink-0 items-center gap-2.5 py-1 text-zinc-950 transition-colors hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
            >
              <span
                className="skew-tag inline-flex shrink-0 items-center justify-center bg-emerald-500 px-2.5 py-0.5 font-mono text-xs font-bold tracking-wider text-zinc-950 transition-colors group-hover:bg-emerald-400"
                aria-hidden="true"
              >
                {PROFILE.monogram}
              </span>
              <span className="font-display text-xl tracking-wider uppercase whitespace-nowrap sm:text-2xl">
                {PROFILE.name}
              </span>
            </a>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-4 md:flex md:justify-self-center lg:gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 font-mono text-xs font-bold uppercase tracking-wider text-zinc-600 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-emerald-500 after:transition-transform hover:text-emerald-600 hover:after:scale-x-100 dark:text-zinc-300 dark:hover:text-emerald-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:justify-self-end">
            <a
              href={PROFILE.links.cv}
              download="Bim_Darmawa_CV.pdf"
              className="skew-btn hidden items-center gap-1.5 bg-emerald-500 px-3.5 py-1.5 font-mono text-xs font-bold text-zinc-950 transition-colors hover:bg-emerald-400 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>CV</span>
            </a>

            <span
              className="hidden h-4 w-px bg-zinc-300 sm:block dark:bg-zinc-800"
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setPaletteOpen(true);
              }}
              aria-label="Open command palette"
              aria-keyshortcuts="Meta+K Control+K"
              title="Open command palette (Cmd+K / Ctrl+K)"
              className="inline-flex h-8 shrink-0 items-center gap-1.5 border border-zinc-300 bg-white px-2 font-mono text-[11px] font-semibold text-zinc-700 transition-colors hover:border-emerald-500/60 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#111111] dark:text-zinc-300 dark:hover:border-emerald-500/60 dark:hover:text-white"
            >
              <Search
                className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <kbd className="font-mono text-[10px] font-bold text-zinc-700 dark:text-zinc-300">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              title={
                mounted
                  ? theme === 'dark'
                    ? 'Switch to light mode'
                    : 'Switch to dark mode'
                  : 'Toggle color theme'
              }
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-zinc-300 bg-white text-zinc-700 transition-colors hover:border-emerald-500/60 hover:text-emerald-600 dark:border-zinc-800 dark:bg-[#111111] dark:text-zinc-300 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400"
            >
              {renderThemeIcon()}
            </button>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-zinc-300 bg-white text-zinc-700 transition-colors hover:border-emerald-500/60 hover:text-emerald-600 dark:border-zinc-800 dark:bg-[#111111] dark:text-zinc-300 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400"
            >
              <GitHubIcon className="h-4 w-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-zinc-300 bg-white text-zinc-800 transition-colors hover:border-emerald-500/60 hover:text-emerald-600 md:hidden dark:border-zinc-800 dark:bg-[#111111] dark:text-zinc-200 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-nav"
            className="border-t border-zinc-200 bg-[#F7F7F5]/95 px-4 py-4 backdrop-blur-md md:hidden dark:border-emerald-500/20 dark:bg-[#0A0A0A]/95"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col space-y-1"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-l-2 border-l-transparent px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-zinc-700 transition-colors hover:border-l-emerald-500 hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-zinc-200 dark:hover:text-emerald-400"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-3 space-y-2 border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setPaletteOpen(true);
                }}
                className="flex w-full items-center justify-between border border-zinc-300 bg-white px-3 py-2 font-mono text-xs font-semibold text-zinc-800 transition-colors hover:border-emerald-500/60 dark:border-zinc-800 dark:bg-[#111111] dark:text-zinc-200"
              >
                <span className="inline-flex items-center gap-2">
                  <Search
                    className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>Command Palette (⌘K)</span>
                </span>
                <kbd className="border border-zinc-300 bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center justify-between border border-zinc-300 bg-white px-3 py-2 font-mono text-xs font-semibold text-zinc-800 transition-colors hover:border-emerald-500/60 dark:border-zinc-800 dark:bg-[#111111] dark:text-zinc-200"
              >
                <span className="inline-flex items-center gap-2">
                  {renderThemeIcon()}
                  <span>Theme</span>
                </span>
                <span className="font-mono text-xs uppercase text-emerald-700 dark:text-emerald-400">
                  {mounted ? (theme === 'dark' ? 'Dark' : 'Light') : 'System'}
                </span>
              </button>

              <a
                href={PROFILE.links.cv}
                download="Bim_Darmawa_CV.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="skew-btn flex w-full items-center justify-center gap-2 bg-emerald-500 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-950 transition-colors hover:bg-emerald-400"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-between border border-zinc-300 bg-white px-3 py-2 font-mono text-xs font-semibold text-zinc-800 transition-colors hover:border-emerald-500/60 dark:border-zinc-800 dark:bg-[#111111] dark:text-zinc-200"
              >
                <span className="inline-flex items-center gap-2">
                  <GitHubIcon className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={closePalette} />
    </>
  );
}
