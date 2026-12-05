'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Compass,
  Copy,
  CornerDownLeft,
  Download,
  ExternalLink,
  FolderKanban,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  PROFILE,
  PROJECTS,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '@/data/portfolio';
import { useTheme } from '@/components/ThemeProvider';
import { useToast } from '@/components/ToastProvider';
import { GitHubIcon, LinkedInIcon } from '@/components/BrandIcons';
import { copyTextToClipboard } from '@/lib/clipboard';

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

type CommandGroup =
  | 'Navigate'
  | 'Case Studies'
  | 'Actions'
  | 'External Links';

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: CommandGroup;
  keywords: string[];
  badge?: string;
  external?: boolean;
  icon: React.ReactNode;
  action: () => void;
}

const GROUP_ORDER: CommandGroup[] = [
  'Navigate',
  'Case Studies',
  'Actions',
  'External Links',
];

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    inputRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onWindowKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        onClose();
      }
    };

    window.addEventListener('keydown', onWindowKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onWindowKeyDown, true);
    };
  }, [onClose]);

  const navigateToSection = useCallback(
    (sectionId: string) => {
      onClose();
      window.setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.location.hash = `#${sectionId}`;
        }
      }, 25);
    },
    [onClose]
  );

  const openCaseStudy = useCallback(
    (projectId: string) => {
      onClose();
      window.setTimeout(() => {
        document
          .getElementById('projects')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.dispatchEvent(
          new CustomEvent('open-case-study', { detail: projectId })
        );
      }, 30);
    },
    [onClose]
  );

  const handleCopyText = useCallback(
    async (text: string, successToast: string, fallbackLabel: string) => {
      const ok = await copyTextToClipboard(text);
      showToast(ok ? successToast : `${fallbackLabel}: ${text}`);
      onClose();
    },
    [onClose, showToast]
  );

  const handleDownloadCv = useCallback(() => {
    const link = document.createElement('a');
    link.href = PROFILE.links.cv;
    link.download = 'Bim_Darmawa_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onClose();
  }, [onClose]);

  const handleOpenExternal = useCallback(
    (url: string) => {
      window.open(url, '_blank', 'noopener,noreferrer');
      onClose();
    },
    [onClose]
  );

  const allItems = useMemo<CommandItem[]>(() => {
    const navigateItems: CommandItem[] = [
      {
        id: 'nav-top',
        title: 'Top',
        subtitle: 'Overview, portrait frame & KPI proof strip',
        category: 'Navigate',
        keywords: ['hero', 'home', 'intro', 'overview', 'top'],
        icon: <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => navigateToSection('top'),
      },
      {
        id: 'nav-projects',
        title: 'Featured Projects',
        subtitle: 'Selected AI, CV & full-stack case studies',
        category: 'Navigate',
        keywords: ['projects', 'work', 'systems', 'rfc', 'case studies'],
        icon: <FolderKanban className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => navigateToSection('projects'),
      },
      {
        id: 'nav-experience',
        title: 'Experience & Education',
        subtitle: 'Vrimae, Nexter AI 3D LiDAR QC, UKSW',
        category: 'Navigate',
        keywords: [
          'experience',
          'education',
          'background',
          'lidar',
          'nexter ai',
          'project cuboid',
          'uksw',
        ],
        icon: <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => navigateToSection('experience'),
      },
      {
        id: 'nav-stack',
        title: 'Core Technical Stack',
        subtitle: 'Languages, ML & CV, Data & Analytics, Backend & QA',
        category: 'Navigate',
        keywords: [
          'stack',
          'skills',
          'tools',
          'technologies',
          'python',
          'pytorch',
          'yolo',
        ],
        icon: <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => navigateToSection('stack'),
      },
      {
        id: 'nav-connect',
        title: 'Connect',
        subtitle: `Open to remote / hybrid AI, Data & QA internships · ${CONTACT_EMAIL}`,
        category: 'Navigate',
        keywords: [
          'connect',
          'contact',
          'footer',
          'email',
          'whatsapp',
          'hire',
          'internship',
        ],
        icon: <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => navigateToSection('connect'),
      },
    ];

    const caseStudyItems: CommandItem[] = PROJECTS.map((project) => ({
      id: `case-study-${project.id}`,
      title: project.title,
      subtitle: `${project.category} · ${project.status}`,
      category: 'Case Studies',
      badge: project.rfcNumber,
      keywords: [
        project.rfcNumber,
        project.category,
        project.role,
        project.period,
        project.headlineMetric,
        project.summary,
        ...project.stack,
      ],
      icon: <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />,
      action: () => openCaseStudy(project.id),
    }));

    const themeSubtitle = mounted
      ? theme === 'dark'
        ? 'Switch to light mode'
        : 'Switch to dark mode'
      : 'Toggle light or dark appearance';

    const actionItems: CommandItem[] = [
      {
        id: 'action-copy-email',
        title: 'Copy Email',
        subtitle: CONTACT_EMAIL,
        category: 'Actions',
        keywords: ['email', 'copy', 'clipboard', 'contact', CONTACT_EMAIL],
        icon: <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => {
          void handleCopyText(
            CONTACT_EMAIL,
            'Email copied to clipboard',
            'Email'
          );
        },
      },
      {
        id: 'action-copy-whatsapp',
        title: 'Copy WhatsApp',
        subtitle: WHATSAPP_DISPLAY,
        category: 'Actions',
        keywords: [
          'whatsapp',
          'wa',
          'phone',
          'copy',
          'clipboard',
          'contact',
          WHATSAPP_DISPLAY,
        ],
        icon: <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => {
          void handleCopyText(
            WHATSAPP_DISPLAY,
            'WhatsApp number copied to clipboard',
            'WhatsApp'
          );
        },
      },
      {
        id: 'action-copy-github',
        title: 'Copy GitHub URL',
        subtitle: PROFILE.links.github,
        category: 'Actions',
        keywords: ['copy', 'github', 'url', 'clipboard', 'bimbim-po'],
        icon: <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => {
          void handleCopyText(
            PROFILE.links.github,
            'GitHub URL copied to clipboard',
            'GitHub'
          );
        },
      },
      {
        id: 'action-copy-linkedin',
        title: 'Copy LinkedIn URL',
        subtitle: PROFILE.links.linkedin,
        category: 'Actions',
        keywords: ['copy', 'linkedin', 'url', 'clipboard', 'profile'],
        icon: <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => {
          void handleCopyText(
            PROFILE.links.linkedin,
            'LinkedIn URL copied to clipboard',
            'LinkedIn'
          );
        },
      },
      {
        id: 'action-toggle-theme',
        title: 'Toggle Theme',
        subtitle: themeSubtitle,
        category: 'Actions',
        keywords: ['theme', 'dark', 'light', 'appearance', 'mode'],
        icon:
          mounted && theme === 'dark' ? (
            <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
          ),
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'action-download-cv',
        title: 'Download CV',
        subtitle: 'Bim_Darmawa_CV.pdf',
        category: 'Actions',
        keywords: ['cv', 'resume', 'pdf', 'download'],
        icon: <Download className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: handleDownloadCv,
      },
    ];

    const externalItems: CommandItem[] = [
      {
        id: 'ext-github',
        title: 'GitHub',
        subtitle: PROFILE.links.github,
        category: 'External Links',
        keywords: ['github', 'code', 'repos', 'bimbim-po'],
        external: true,
        icon: <GitHubIcon />,
        action: () => handleOpenExternal(PROFILE.links.github),
      },
      {
        id: 'ext-linkedin',
        title: 'LinkedIn',
        subtitle: PROFILE.links.linkedin,
        category: 'External Links',
        keywords: ['linkedin', 'profile', 'network'],
        external: true,
        icon: <LinkedInIcon />,
        action: () => handleOpenExternal(PROFILE.links.linkedin),
      },
      {
        id: 'ext-vrimae',
        title: 'Vrimae',
        subtitle: PROFILE.links.vrimae,
        category: 'External Links',
        keywords: ['vrimae', 'erp', 'pos', 'startup', 'live'],
        external: true,
        icon: <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => handleOpenExternal(PROFILE.links.vrimae),
      },
      {
        id: 'ext-market-demo',
        title: 'Traditional Market Live Demo',
        subtitle: PROFILE.links.marketDemo,
        category: 'External Links',
        keywords: [
          'traditional market',
          'pasarvision',
          'demo',
          'live',
          'yolo',
          'yolov11s',
          'bytetrack',
          'openvino',
          'onnx',
          'computer vision',
        ],
        external: true,
        icon: <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => handleOpenExternal(PROFILE.links.marketDemo),
      },
      {
        id: 'ext-whatsapp',
        title: 'WhatsApp',
        subtitle: WHATSAPP_DISPLAY,
        category: 'External Links',
        keywords: [
          'whatsapp',
          'wa',
          'chat',
          'phone',
          'contact',
          WHATSAPP_DISPLAY,
        ],
        external: true,
        icon: <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />,
        action: () => handleOpenExternal(WHATSAPP_URL),
      },
    ];

    return [
      ...navigateItems,
      ...caseStudyItems,
      ...actionItems,
      ...externalItems,
    ];
  }, [
    handleCopyText,
    handleDownloadCv,
    handleOpenExternal,
    mounted,
    navigateToSection,
    onClose,
    openCaseStudy,
    theme,
    toggleTheme,
  ]);

  const visibleItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return allItems;
    const tokens = normalized.split(/\s+/).filter(Boolean);
    return allItems.filter((item) => {
      const searchable = [
        item.title,
        item.subtitle,
        item.category,
        ...item.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return tokens.every((token) => searchable.includes(token));
    });
  }, [allItems, query]);

  const groupedItems = useMemo(() => {
    const groups: {
      group: CommandGroup;
      items: { item: CommandItem; flatIndex: number }[];
    }[] = [];

    let indexCursor = 0;
    for (const group of GROUP_ORDER) {
      const matches = visibleItems.filter((item) => item.category === group);
      if (matches.length > 0) {
        groups.push({
          group,
          items: matches.map((item) => ({
            item,
            flatIndex: indexCursor++,
          })),
        });
      }
    }

    return groups;
  }, [visibleItems]);

  const safeActiveIndex =
    visibleItems.length > 0
      ? Math.min(activeIndex, visibleItems.length - 1)
      : -1;

  useEffect(() => {
    if (safeActiveIndex >= 0) {
      itemRefs.current[safeActiveIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [safeActiveIndex]);

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (visibleItems.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => {
        const current = Math.min(prev, visibleItems.length - 1);
        return (current + 1) % visibleItems.length;
      });
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => {
        const current = Math.min(prev, visibleItems.length - 1);
        return current <= 0 ? visibleItems.length - 1 : current - 1;
      });
    } else if (
      event.key === 'Enter' &&
      !(event.target instanceof HTMLButtonElement) &&
      !(event.target instanceof HTMLAnchorElement) &&
      safeActiveIndex >= 0
    ) {
      event.preventDefault();
      visibleItems[safeActiveIndex]?.action();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-zinc-950/65 p-4 pt-[10vh] backdrop-blur-sm sm:pt-[14vh]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="cut-card w-full max-w-xl overflow-hidden border border-zinc-300 border-l-2 border-l-emerald-500 bg-white shadow-2xl dark:border-emerald-500/35 dark:border-l-emerald-500 dark:bg-[#111111]"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleDialogKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-emerald-500/20">
          <Search
            className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search sections, case studies, or actions..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              className="border border-zinc-300 px-1.5 py-0.5 font-mono text-[11px] text-zinc-600 transition-colors hover:border-emerald-500/60 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:text-white"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-zinc-300 text-zinc-600 transition-colors hover:border-emerald-500/60 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-emerald-500/60 dark:hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div
          role="listbox"
          aria-label="Available commands"
          className="max-h-[60vh] overflow-y-auto p-2"
        >
          {groupedItems.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                No commands matching{' '}
                <span className="font-mono text-zinc-950 dark:text-zinc-100">
                  &ldquo;{query}&rdquo;
                </span>
              </p>
            </div>
          ) : (
            groupedItems.map(({ group, items }) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-2.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {group}
                </div>
                <div className="space-y-0.5">
                  {items.map(({ item, flatIndex }) => {
                    const isActive = flatIndex === safeActiveIndex;
                    return (
                      <button
                        key={item.id}
                        ref={(element) => {
                          itemRefs.current[flatIndex] = element;
                        }}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onMouseEnter={() => setActiveIndex(flatIndex)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 border-l-2 px-3 py-2 text-left transition-colors ${
                          isActive
                            ? 'border-l-emerald-500 bg-emerald-500/10 text-zinc-950 dark:text-white'
                            : 'border-l-transparent text-zinc-700 hover:bg-emerald-500/5 dark:text-zinc-300 dark:hover:bg-emerald-500/10'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={
                              isActive
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-zinc-500 dark:text-zinc-400'
                            }
                          >
                            {item.icon}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="truncate text-sm font-medium">
                                {item.title}
                              </span>
                              {item.badge && (
                                <span className="shrink-0 border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="truncate text-xs text-zinc-600 dark:text-zinc-400">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>

                        <span className="shrink-0 text-zinc-400 dark:text-zinc-500">
                          {item.external ? (
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          ) : isActive ? (
                            <CornerDownLeft
                              className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                              aria-hidden="true"
                            />
                          ) : (
                            <ArrowRight
                              className="h-3.5 w-3.5 opacity-40"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2 pr-7 font-mono text-[11px] text-zinc-600 dark:border-emerald-500/20 dark:bg-[#0A0A0A] dark:text-zinc-400">
          <span>↑↓ navigate · ↵ select · esc close</span>
          <span className="hidden text-emerald-700 sm:inline dark:text-emerald-400">
            {PROFILE.brand}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  if (!open) return null;
  return <CommandPaletteDialog onClose={onClose} />;
}
