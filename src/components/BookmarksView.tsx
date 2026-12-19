import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkPlus,
  ChevronDown,
  ChevronUp,
  Trash2,
} from 'lucide-react';
import type { BookmarkedQuestionRef, CBTQuestion, Flashcard, SubjectFilter } from '../types';
import { FormulaBlock, MathText } from './MathText';

interface BookmarksViewProps {
  cards: Flashcard[];
  cardBookmarkIds: (string | number)[];
  questionBookmarks: BookmarkedQuestionRef[];
  subjectFilter: SubjectFilter;
  onJumpToCard: (id: string | number) => void;
  onToggleCardBookmark: (id: string | number) => void;
  onRemoveQuestionBookmark: (questionId: string) => void;
  onSaveQuestionAsCard: (q: CBTQuestion, testTitle: string) => void;
}

export const BookmarksView: React.FC<BookmarksViewProps> = ({
  cards,
  cardBookmarkIds,
  questionBookmarks,
  subjectFilter,
  onJumpToCard,
  onToggleCardBookmark,
  onRemoveQuestionBookmark,
  onSaveQuestionAsCard,
}) => {
  const [tab, setTab] = useState<'cards' | 'questions'>('cards');
  const [expandedSol, setExpandedSol] = useState<Record<string, boolean>>({});

  const savedCards = cards.filter((c) => {
    if (!cardBookmarkIds.includes(c.id)) return false;
    if (subjectFilter === 'Physics' || subjectFilter === 'Chemistry' || subjectFilter === 'Mathematics') {
      return c.subject === subjectFilter;
    }
    return true;
  });

  const savedQuestions = questionBookmarks.filter((b) => {
    if (subjectFilter === 'Physics' || subjectFilter === 'Chemistry' || subjectFilter === 'Mathematics') {
      return b.question.subject === subjectFilter;
    }
    return true;
  });

  return (
    <div className="mx-auto w-full max-w-[1140px] space-y-5 pb-12">
      <div className="glass-panel flex flex-wrap items-center justify-between gap-3 rounded-3xl px-6 py-4">
        <div>
          <h2 className="text-xl font-semibold text-white">Notebooks &amp; Bookmarks</h2>
          <p className="mt-0.5 text-xs text-white/65">
            Saved high-yield formula cards and flagged CBT questions.
          </p>
        </div>

        <div className="glass-pill flex items-center gap-1 rounded-full p-1">
          <button
            type="button"
            onClick={() => setTab('cards')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              tab === 'cards' ? 'bg-white/25 text-white' : 'text-white/70 hover:text-white'
            }`}
          >
            Saved Cards ({savedCards.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('questions')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              tab === 'questions' ? 'bg-white/25 text-white' : 'text-white/70 hover:text-white'
            }`}
          >
            CBT Questions ({savedQuestions.length})
          </button>
        </div>
      </div>

      {tab === 'cards' ? (
        savedCards.length === 0 ? (
          <div className="glass-panel flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center">
            <Bookmark className="mb-3 h-6 w-6 text-white/60" />
            <p className="text-sm font-medium text-white">No saved revision cards in this filter</p>
            <p className="mt-1 text-xs text-white/65">Tap the bookmark icon (or press B) on any flashcard.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {savedCards.map((card) => (
              <article key={card.id} className="glass-tile flex flex-col justify-between rounded-3xl p-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs text-white/65">
                      <span className="font-semibold text-amber-200">{card.subject}</span>
                      <span className="mx-1.5">·</span>
                      <span>{card.chapter}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleCardBookmark(card.id)}
                      className="text-white/55 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-white">{card.title}</h3>
                  <div className="my-3 overflow-x-auto rounded-2xl bg-black/25 px-3 py-3 text-center text-white">
                    <FormulaBlock formula={card.formula} display className="text-[15px]" />
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-white/15 pt-3.5 text-xs">
                  <span className="text-white/65">{card.difficulty}</span>
                  <button
                    type="button"
                    onClick={() => onJumpToCard(card.id)}
                    className="inline-flex items-center gap-1 font-semibold text-amber-200 hover:underline"
                  >
                    Open card <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )
      ) : savedQuestions.length === 0 ? (
        <div className="glass-panel flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center">
          <Bookmark className="mb-3 h-6 w-6 text-white/60" />
          <p className="text-sm font-medium text-white">No bookmarked test questions yet</p>
          <p className="mt-1 text-xs text-white/65">Bookmark tricky questions inside the NTA CBT Player.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {savedQuestions.map((item) => {
            const q = item.question;
            const isOpen = Boolean(expandedSol[q.id]);
            return (
              <article key={q.id} className="glass-tile rounded-3xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xs text-white/65">
                    <span className="font-semibold text-amber-200">{q.subject}</span>
                    <span className="mx-1.5">·</span>
                    <span>{q.chapter}</span>
                    <span className="mx-1.5">·</span>
                    <span>{item.testTitle}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveQuestionBookmark(q.id)}
                    className="text-white/55 hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <MathText as="p" text={q.stem} className="mt-3 text-sm leading-relaxed text-white" />
                {isOpen && (
                  <div className="mt-4 rounded-2xl bg-black/25 p-4 text-xs leading-relaxed text-white/85">
                    <div className="mb-1.5 font-semibold text-emerald-200">
                      Answer: {q.type === 'numerical' ? q.correctNumerical : q.correctOption}
                    </div>
                    <MathText text={q.solution} />
                  </div>
                )}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3.5">
                  <button
                    type="button"
                    onClick={() => setExpandedSol((p) => ({ ...p, [q.id]: !p[q.id] }))}
                    className="inline-flex items-center gap-1 text-xs font-medium text-white/80 hover:text-white"
                  >
                    {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    <span>{isOpen ? 'Hide solution' : 'Reveal solution'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSaveQuestionAsCard(q, item.testTitle)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 hover:underline"
                  >
                    <BookmarkPlus className="h-3.5 w-3.5" />
                    Save as Revision Card
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
