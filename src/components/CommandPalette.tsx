import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Moon,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import { NAV_LINKS, PROFILE, PROJECTS } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

interface CommandItem {
  id: string;
  group: 'Navigate' | 'Projects' | 'Actions';
  label: string;
  hint: string;
  onSelect: () => void;
  icon: 'arrow' | 'external' | 'theme' | 'copy' | 'linkedin' | 'github';
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: CommandItem[] = useMemo(
    () => [
      ...NAV_LINKS.map((link) => ({
        id: `nav-${link.id}`,
        group: 'Navigate' as const,
        label: `Go to ${link.label}`,
        hint: `#${link.id}`,
        icon: 'arrow' as const,
        onSelect: () => {
          onClose();
          document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
        },
      })),
      ...PROJECTS.filter((p) => p.external).map((project) => ({
        id: `proj-${project.id}`,
        group: 'Projects' as const,
        label: `Open ${project.title}`,
        hint: project.metric,
        icon: 'external' as const,
        onSelect: () => {
          onClose();
          window.open(project.href, '_blank', 'noopener,noreferrer');
        },
      })),
      {
        id: 'action-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        icon: 'theme',
        onSelect: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copied ? 'Email Copied!' : `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: 'copy',
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            window.setTimeout(() => {
              setCopied(false);
              onClose();
            }, 700);
          } catch {
            onClose();
          }
        },
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        icon: 'linkedin',
        onSelect: () => {
          onClose();
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        hint: 'External',
        icon: 'github',
        onSelect: () => {
          onClose();
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
        },
      },
    ],
    [theme, toggleTheme, onClose, copied]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].onSelect();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  function renderIcon(kind: CommandItem['icon']) {
    switch (kind) {
      case 'external':
        return <ExternalLink className="h-4 w-4" />;
      case 'theme':
        return theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />;
      case 'copy':
        return copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" />;
      case 'github':
        return <Github className="h-4 w-4" />;
      default:
        return <ArrowRight className="h-4 w-4" />;
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] flex items-start justify-center bg-slate-950/60 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            className="w-full max-w-lg overflow-hidden rounded-[26px] border border-slate-900/15 bg-white/95 shadow-[0_32px_100px_rgba(15,23,42,0.28)] backdrop-blur-2xl dark:border-white/15 dark:bg-[#091124]/95 dark:shadow-[0_32px_110px_rgba(0,0,0,0.75)]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-slate-900/10 px-5 py-4 dark:border-white/10">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to a section..."
                className="w-full bg-transparent text-sm font-medium text-brand-navy outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
              />
              <kbd className="rounded-lg border border-slate-900/10 bg-slate-100 px-2 py-0.5 text-[0.68rem] font-bold text-slate-500 dark:border-white/10 dark:bg-white/10 dark:text-slate-400">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="custom-scrollbar max-h-[340px] overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.onSelect}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-3 text-left text-sm font-semibold transition-all ${
                        active
                          ? 'bg-gradient-to-r from-brand-blue/12 via-brand-blue-2/10 to-brand-gold/10 text-brand-navy dark:from-blue-500/20 dark:via-indigo-500/15 dark:to-brand-gold/15 dark:text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`grid h-8 w-8 place-items-center rounded-xl ${
                            active
                              ? 'bg-gradient-to-br from-brand-blue to-brand-purple text-white shadow-sm'
                              : 'bg-slate-100 text-slate-500 dark:bg-white/[0.07] dark:text-slate-400'
                          }`}
                        >
                          {renderIcon(item.icon)}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <span className="text-[0.72rem] font-bold text-slate-400 dark:text-slate-500">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-slate-900/10 bg-slate-50/70 px-5 py-2.5 text-[0.7rem] font-semibold text-slate-500 dark:border-white/10 dark:bg-white/[0.02] dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
                Praveen Lakshan · Quick Navigation
              </span>
              <span>↑↓ Navigate · ↵ Select</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
