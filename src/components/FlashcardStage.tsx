import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Layers,
  Lightbulb,
  RotateCw,
  Search,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react';
import type { Flashcard, SubjectFilter } from '../types';
import { getDiagramSVG } from '../data/diagrams';
import { STUDY_MANTRAS } from '../data/mantras';
import { FormulaBlock, MathText } from './MathText';

interface FlashcardStageProps {
  cards: Flashcard[];
  allCards: Flashcard[];
  activeFilter: SubjectFilter;
  selectedCardId: string | number | null;
  onSelectCardId: (id: string | number | null) => void;
  bookmarkedIds: (string | number)[];
  onToggleBookmark: (id: string | number) => void;
  onMarkReviewed: (id: string | number) => void;
  reviewedIds: (string | number)[];
  onOpenAiCards: () => void;
  showKeyboardHints: boolean;
}

export const FlashcardStage: React.FC<FlashcardStageProps> = ({
  cards,
  allCards,
  activeFilter,
  selectedCardId,
  onSelectCardId,
  bookmarkedIds,
  onToggleBookmark,
  onMarkReviewed,
  reviewedIds,
  onOpenAiCards,
  showKeyboardHints,
}) => {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [browseOpen, setBrowseOpen] = useState(false);
  const [browseQuery, setBrowseQuery] = useState('');
  const [shuffledOrder, setShuffledOrder] = useState<(string | number)[] | null>(null);

  const orderedCards = useMemo(() => {
    if (!shuffledOrder) return cards;
    const map = new Map(cards.map((c) => [c.id, c]));
    const arr = shuffledOrder.map((id) => map.get(id)).filter((c): c is Flashcard => Boolean(c));
    const missing = cards.filter((c) => !shuffledOrder.includes(c.id));
    return [...arr, ...missing];
  }, [cards, shuffledOrder]);

  const mantra = useMemo(() => STUDY_MANTRAS[Math.abs(index) % STUDY_MANTRAS.length], [index]);

  useEffect(() => {
    setShuffledOrder(null);
    if (selectedCardId !== null) {
      const targetIdx = cards.findIndex((c) => c.id === selectedCardId);
      if (targetIdx >= 0) {
        setIndex(targetIdx);
        setFlipped(false);
        return;
      }
    }
    setIndex(0);
    setFlipped(false);
  }, [activeFilter, cards.length, selectedCardId]);

  const safeIndex = orderedCards.length > 0 ? Math.min(index, orderedCards.length - 1) : 0;
  const currentCard = orderedCards[safeIndex];
  const isBookmarked = currentCard ? bookmarkedIds.includes(currentCard.id) : false;

  const goPrev = () => {
    if (orderedCards.length === 0) return;
    setFlipped(false);
    const nextIdx = (safeIndex - 1 + orderedCards.length) % orderedCards.length;
    setIndex(nextIdx);
    onSelectCardId(orderedCards[nextIdx].id);
  };

  const goNext = () => {
    if (orderedCards.length === 0) return;
    if (currentCard) onMarkReviewed(currentCard.id);
    setFlipped(false);
    const nextIdx = (safeIndex + 1) % orderedCards.length;
    setIndex(nextIdx);
    onSelectCardId(orderedCards[nextIdx].id);
  };

  const handleFlip = () => {
    setFlipped((f) => {
      if (!f && currentCard) onMarkReviewed(currentCard.id);
      return !f;
    });
  };

  const handleShuffle = () => {
    const ids = orderedCards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setIndex(0);
    setFlipped(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || browseOpen) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleFlip();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === 'b' && currentCard) {
        onToggleBookmark(currentCard.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const filteredBrowseCards = useMemo(() => {
    const q = browseQuery.trim().toLowerCase();
    return allCards.filter((c) => {
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.chapter.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q)
      );
    });
  }, [allCards, browseQuery]);

  if (!currentCard) {
    return (
      <div className="glass-panel mx-auto flex max-w-xl flex-col items-center justify-center rounded-3xl px-8 py-14 text-center">
        <Layers className="mb-3 h-7 w-7 text-amber-300" />
        <h2 className="text-2xl font-semibold text-white">No flashcards in this filter</h2>
        <p className="mt-2 text-sm text-white/70">
          Switch subject tabs or generate a fresh revision deck from your notes.
        </p>
        <button
          type="button"
          onClick={onOpenAiCards}
          className="mt-6 rounded-full bg-white/25 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/35"
        >
          Generate AI Cards
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[900px] flex-col items-center justify-center pt-1 pb-12">
      <p className="mb-4 text-center text-xs font-medium tracking-wide text-white/70">{mantra}</p>

      {/* Deck Toolbar */}
      <div className="mb-4 flex w-full max-w-[760px] flex-wrap items-center justify-between gap-3 px-1 text-xs text-white/75">
        <div className="flex items-center gap-2 font-mono-tabular">
          <span className="font-semibold text-white">
            {String(safeIndex + 1).padStart(2, '0')}
          </span>
          <span>/</span>
          <span>{orderedCards.length}</span>
          <span>·</span>
          <span className="font-sans">{reviewedIds.length} reviewed</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setBrowseOpen(true)}
            className="glass-pill inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-white/90 hover:bg-white/22"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Browse Deck</span>
          </button>
          <button
            type="button"
            onClick={handleShuffle}
            title="Shuffle deck"
            aria-label="Shuffle deck"
            className="glass-pill flex h-8 w-8 items-center justify-center rounded-full text-white/90 hover:bg-white/22"
          >
            <Shuffle className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onOpenAiCards}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/25 px-3.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/35"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-200" />
            <span>AI Cards</span>
          </button>
        </div>
      </div>

      {/* Frosted Glass 3D Flashcard */}
      <div className="perspective-1600 w-full max-w-[760px]">
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleFlip}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleFlip();
          }}
          className="preserve-3d relative min-h-[460px] w-full cursor-pointer select-none sm:min-h-[490px]"
        >
          {/* FRONT FACE */}
          <div className="glass-panel backface-hidden absolute inset-0 flex flex-col rounded-3xl p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
                <span className="font-semibold text-amber-200">{currentCard.subject}</span>
                <span>·</span>
                <span className="text-white/90">{currentCard.chapter}</span>
                <span>·</span>
                <span>{currentCard.difficulty}</span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleBookmark(currentCard.id);
                }}
                aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark card'}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isBookmarked
                    ? 'border-amber-300/60 bg-amber-400/25 text-amber-200'
                    : 'border-white/20 bg-white/10 text-white/75 hover:bg-white/20 hover:text-white'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="mt-4">
              <h2 className="text-2xl leading-snug font-semibold tracking-tight text-white sm:text-[28px]">
                {currentCard.title}
              </h2>
              <MathText
                as="p"
                text={currentCard.subtitle}
                className="mt-2 text-sm leading-relaxed text-white/80"
              />
            </div>

            {/* Key Formula Display on Recessed Glass */}
            <div className="my-5 flex flex-1 flex-col items-center justify-center rounded-2xl border border-white/15 bg-black/25 px-4 py-6 text-center backdrop-blur-md">
              <FormulaBlock
                formula={currentCard.formula}
                display
                className="max-w-full overflow-x-auto text-[18px] text-white sm:text-[22px]"
              />
              {currentCard.diagram && (
                <div
                  className="mt-4 w-full max-w-[300px] opacity-95 [&_svg]:h-auto [&_svg]:w-full"
                  dangerouslySetInnerHTML={{ __html: getDiagramSVG(currentCard.diagram) }}
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-white/70">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {currentCard.variables.slice(0, 3).map((v, idx) => (
                  <MathText key={idx} text={v} className="text-[12px] text-white/85" />
                ))}
              </div>
              <span className="shrink-0 font-mono-tabular text-[11px]">{currentCard.testedYears}</span>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="glass-panel backface-hidden rotate-y-180 absolute inset-0 flex flex-col overflow-y-auto rounded-3xl border-white/35 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-3.5">
              <div className="text-xs text-white/75">
                <span className="font-semibold text-amber-200">Solution &amp; Insights</span>
                <span className="mx-2">·</span>
                <span>{currentCard.chapter}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs text-white/70">
                <RotateCw className="h-3.5 w-3.5" />
                Tap to flip
              </span>
            </div>

            <div className="mt-5 flex flex-1 flex-col gap-4">
              <div className="rounded-2xl border border-amber-300/35 bg-amber-400/15 p-4 backdrop-blur-md">
                <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-amber-200">
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>10-second shortcut</span>
                </div>
                <MathText as="p" text={currentCard.trick} className="text-sm leading-relaxed text-white" />
              </div>

              <div className="rounded-2xl border border-white/15 bg-black/25 p-4 backdrop-blur-md">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white/85">
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>Key derivation</span>
                </div>
                <ol className="space-y-2 text-sm leading-relaxed text-white/85">
                  {currentCard.deriv.map((step, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="mt-0.5 shrink-0 font-mono-tabular text-xs font-semibold text-white/60">
                        {i + 1}.
                      </span>
                      <MathText text={step} className="flex-1" />
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-rose-300/35 bg-rose-500/15 p-4 backdrop-blur-md">
                <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-rose-200">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Exam trap to avoid</span>
                </div>
                <MathText as="p" text={currentCard.trap} className="text-sm leading-relaxed text-white" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-6 flex w-full max-w-[760px] items-center justify-between gap-4">
        <button
          type="button"
          onClick={goPrev}
          className="glass-pill flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium text-white transition-colors hover:bg-white/22"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Previous</span>
        </button>

        <button
          type="button"
          onClick={handleFlip}
          className="flex h-11 items-center gap-2 rounded-full bg-white/25 px-6 text-sm font-semibold text-white shadow-[0_6px_24px_rgba(255,255,255,0.16)] backdrop-blur-md transition-colors hover:bg-white/35"
        >
          <RotateCw className="h-4 w-4" />
          <span>{flipped ? 'Show Formula' : 'Reveal Insight'}</span>
        </button>

        <button
          type="button"
          onClick={goNext}
          className="glass-pill flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium text-white transition-colors hover:bg-white/22"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {showKeyboardHints && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[11px] text-white/65">
          <span>
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono-tabular text-[10px] text-white">Space</kbd> Flip
          </span>
          <span>
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono-tabular text-[10px] text-white">← →</kbd> Navigate
          </span>
          <span>
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono-tabular text-[10px] text-white">B</kbd> Bookmark
          </span>
          <span>
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-mono-tabular text-[10px] text-white">⌘K</kbd> Search
          </span>
        </div>
      )}

      {/* Deck Browser Modal */}
      <AnimatePresence>
        {browseOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="flex max-h-[82vh] w-full max-w-2xl flex-col rounded-3xl border border-white/20 bg-slate-950/75 shadow-[0_30px_70px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">Subject Deck Browser</h3>
                  <p className="text-xs text-white/60">{allCards.length} total cards</p>
                </div>
                <button
                  type="button"
                  onClick={() => setBrowseOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="border-b border-white/15 px-6 py-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-white/55" />
                  <input
                    value={browseQuery}
                    onChange={(e) => setBrowseQuery(e.target.value)}
                    placeholder="Search title, chapter, or subject..."
                    className="h-10 w-full rounded-xl border border-white/20 bg-white/10 pr-4 pl-9 text-sm text-white placeholder:text-white/45 focus:border-white/50 focus:outline-none"
                  />
                </div>
              </div>
              <div className="divide-y divide-white/10 overflow-y-auto px-3 py-2">
                {filteredBrowseCards.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      const idxInActive = orderedCards.findIndex((c) => c.id === card.id);
                      if (idxInActive >= 0) setIndex(idxInActive);
                      onSelectCardId(card.id);
                      setFlipped(false);
                      setBrowseOpen(false);
                    }}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl px-3 py-3 text-left transition-colors hover:bg-white/10"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-white">{card.title}</div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-white/60">
                        <span className="text-amber-200">{card.subject}</span>
                        <span>·</span>
                        <span className="truncate">{card.chapter}</span>
                      </div>
                    </div>
                    {bookmarkedIds.includes(card.id) && (
                      <Bookmark className="h-3.5 w-3.5 shrink-0 fill-amber-300 text-amber-300" />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
