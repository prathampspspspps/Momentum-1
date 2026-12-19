import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Bookmark,
  FileText,
  Layers,
  LayoutGrid,
  Search,
  Settings,
  SlidersHorizontal,
} from 'lucide-react';
import type { AppView, CBTTest, Flashcard, StudioTab } from '../types';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  cards: Flashcard[];
  tests: CBTTest[];
  onNavigate: (view: AppView) => void;
  onOpenStudio: (tab: StudioTab) => void;
  onJumpToCard: (id: string | number) => void;
  onStartTest: (testId: string) => void;
}

interface PaletteItem {
  id: string;
  group: 'Navigation' | 'Mock Tests & PYPs' | 'Revision Cards';
  title: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  cards,
  tests,
  onNavigate,
  onOpenStudio,
  onJumpToCard,
  onStartTest,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
    }
  }, [open]);

  const results = useMemo<PaletteItem[]>(() => {
    const q = query.trim().toLowerCase();
    const items: PaletteItem[] = [
      { id: 'nav-cards', group: 'Navigation', title: 'Revision Cards', subtitle: '3D flashcard stage', icon: Layers, action: () => onNavigate('cards') },
      { id: 'nav-dash', group: 'Navigation', title: 'CBT Dashboard', subtitle: 'Resume tests, heatmap & library', icon: LayoutGrid, action: () => onNavigate('dashboard') },
      { id: 'nav-pdf', group: 'Navigation', title: 'PDF to CBT', subtitle: 'Parse a question paper PDF', icon: FileText, action: () => onOpenStudio('pdf-cbt') },
      { id: 'nav-custom', group: 'Navigation', title: 'Custom CBT Builder', subtitle: 'Build a custom timed mock', icon: SlidersHorizontal, action: () => onOpenStudio('custom-cbt') },
      { id: 'nav-bookmarks', group: 'Navigation', title: 'Notebooks & Bookmarks', subtitle: 'Saved cards & flagged questions', icon: Bookmark, action: () => onNavigate('bookmarks') },
      { id: 'nav-analytics', group: 'Navigation', title: 'Analytics & History', subtitle: 'Accuracy, speed & mistake cards', icon: BarChart3, action: () => onNavigate('analytics') },
      { id: 'nav-settings', group: 'Navigation', title: 'Settings', subtitle: 'Theme & CBT preferences', icon: Settings, action: () => onNavigate('settings') },
    ];

    tests.forEach((t) => {
      items.push({
        id: `test-${t.id}`,
        group: 'Mock Tests & PYPs',
        title: t.title,
        subtitle: `${t.category} · ${t.questions.length} Qs · ${t.durationMinutes}m`,
        icon: FileText,
        action: () => onStartTest(t.id),
      });
    });

    cards.forEach((c) => {
      items.push({
        id: `card-${c.id}`,
        group: 'Revision Cards',
        title: c.title,
        subtitle: `${c.subject} · ${c.chapter}`,
        icon: Layers,
        action: () => onJumpToCard(c.id),
      });
    });

    if (!q) {
      return [...items.slice(0, 7), ...items.slice(7, 11), ...items.slice(11, 17)];
    }

    return items
      .filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.subtitle.toLowerCase().includes(q) ||
          i.group.toLowerCase().includes(q)
      )
      .slice(0, 18);
  }, [query, cards, tests, onNavigate, onOpenStudio, onJumpToCard, onStartTest]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(results.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && results[activeIdx]) {
        e.preventDefault();
        results[activeIdx].action();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, activeIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.14 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[68vh] w-full max-w-[580px] flex-col overflow-hidden rounded-3xl border border-white/20 bg-slate-950/75 shadow-[0_32px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent-bright)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                placeholder="Jump to any formula card, chapter, PYP, or mode..."
                className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="rounded border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono-tabular text-[10px] text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            <div className="overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="py-10 text-center text-xs text-[var(--text-muted)]">
                  No matches found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                results.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => {
                        item.action();
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[var(--accent-bright)]' : 'text-[var(--text-muted)]'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{item.title}</div>
                          <div className="truncate text-[11px] text-[var(--text-muted)]">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 ${
                          active ? 'text-[var(--accent-bright)] opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
