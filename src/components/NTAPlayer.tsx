import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  Maximize2,
  Minimize2,
  Send,
  X,
} from 'lucide-react';
import type {
  ActiveTestSession,
  CBTQuestion,
  CBTTest,
  QuestionResponse,
  QuestionVisitStatus,
  TestAttempt,
  TestAttemptQuestionResult,
} from '../types';
import { formatClock } from '../utils/storage';
import { MathText } from './MathText';

interface NTAPlayerProps {
  test: CBTTest;
  session: ActiveTestSession;
  onUpdateSession: (next: ActiveTestSession) => void;
  onExit: () => void;
  onSubmitAttempt: (attempt: TestAttempt) => void;
  bookmarkedQuestionIds: string[];
  onToggleQuestionBookmark: (test: CBTTest, q: CBTQuestion) => void;
  zenMode: boolean;
  onToggleZenMode: () => void;
}

function getStatus(resp?: QuestionResponse): QuestionVisitStatus {
  if (!resp || !resp.visited) return 'not_visited';
  const hasAnswer = resp.answer !== undefined && String(resp.answer).trim() !== '';
  if (hasAnswer && resp.marked) return 'answered_marked';
  if (resp.marked) return 'marked';
  if (hasAnswer) return 'answered';
  return 'not_answered';
}

const STATUS_STYLES: Record<QuestionVisitStatus, string> = {
  not_visited: 'border-white/15 bg-white/8 text-white/65',
  not_answered: 'border-rose-400/55 bg-rose-500/25 text-rose-100',
  answered: 'border-emerald-400/60 bg-emerald-500/30 text-emerald-100',
  marked: 'border-violet-400/60 bg-violet-500/30 text-violet-100',
  answered_marked: 'border-amber-300/60 bg-amber-400/30 text-amber-100',
};

export const NTAPlayer: React.FC<NTAPlayerProps> = ({
  test,
  session,
  onUpdateSession,
  onExit,
  onSubmitAttempt,
  bookmarkedQuestionIds,
  onToggleQuestionBookmark,
  zenMode,
  onToggleZenMode,
}) => {
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [sectionSubject, setSectionSubject] = useState<'All' | 'Physics' | 'Chemistry' | 'Mathematics'>('All');
  const sessionRef = useRef(session);
  sessionRef.current = session;

  const currentIdx = Math.min(Math.max(0, session.currentIndex), test.questions.length - 1);
  const currentQ = test.questions[currentIdx];
  const currentResp = session.responses[currentQ.id] || { visited: true, timeSpentSeconds: 0 };
  const isBookmarked = bookmarkedQuestionIds.includes(currentQ.id);
  const [draftAnswer, setDraftAnswer] = useState<string>(currentResp.answer || '');

  useEffect(() => {
    setDraftAnswer(session.responses[currentQ.id]?.answer || '');
  }, [currentQ.id]);

  useEffect(() => {
    const existing = sessionRef.current.responses[currentQ.id];
    if (!existing?.visited) {
      onUpdateSession({
        ...sessionRef.current,
        lastSavedAt: new Date().toISOString(),
        responses: {
          ...sessionRef.current.responses,
          [currentQ.id]: {
            answer: existing?.answer,
            marked: existing?.marked,
            visited: true,
            timeSpentSeconds: existing?.timeSpentSeconds || 0,
          },
        },
      });
    }
  }, [currentQ.id]);

  useEffect(() => {
    const timer = setInterval(() => {
      const s = sessionRef.current;
      const qId = test.questions[Math.min(Math.max(0, s.currentIndex), test.questions.length - 1)].id;
      const prevResp = s.responses[qId] || { visited: true, timeSpentSeconds: 0 };
      const nextRemaining = Math.max(0, s.remainingSeconds - 1);
      const updated: ActiveTestSession = {
        ...s,
        remainingSeconds: nextRemaining,
        lastSavedAt: new Date().toISOString(),
        responses: {
          ...s.responses,
          [qId]: {
            ...prevResp,
            visited: true,
            timeSpentSeconds: (prevResp.timeSpentSeconds || 0) + 1,
          },
        },
      };
      onUpdateSession(updated);
      if (nextRemaining === 0) {
        clearInterval(timer);
        finalizeSubmit(updated);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [test.id]);

  const counts = useMemo(() => {
    const c = { not_visited: 0, not_answered: 0, answered: 0, marked: 0, answered_marked: 0 };
    test.questions.forEach((q) => {
      c[getStatus(session.responses[q.id])]++;
    });
    return c;
  }, [test.questions, session.responses]);

  const availableSubjects = useMemo(() => {
    const list = Array.from(new Set(test.questions.map((q) => q.subject)));
    return list.length > 1 ? (['All', ...list] as const) : (['All'] as const);
  }, [test.questions]);

  const visibleQuestionIndices = useMemo(() => {
    return test.questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => sectionSubject === 'All' || q.subject === sectionSubject)
      .map(({ idx }) => idx);
  }, [test.questions, sectionSubject]);

  const saveAndJump = (nextIndex: number, opts?: { answer?: string | null; marked?: boolean }) => {
    const prev = sessionRef.current.responses[currentQ.id] || { visited: true, timeSpentSeconds: 0 };
    const nextAnswer =
      opts && 'answer' in opts
        ? opts.answer === null
          ? undefined
          : opts.answer
        : draftAnswer.trim() !== ''
          ? draftAnswer.trim()
          : undefined;
    const nextMarked = opts && 'marked' in opts ? opts.marked : prev.marked;
    const safeNext = Math.min(Math.max(0, nextIndex), test.questions.length - 1);
    const nextQ = test.questions[safeNext];
    const nextExisting = sessionRef.current.responses[nextQ.id];

    onUpdateSession({
      ...sessionRef.current,
      currentIndex: safeNext,
      lastSavedAt: new Date().toISOString(),
      responses: {
        ...sessionRef.current.responses,
        [currentQ.id]: { ...prev, answer: nextAnswer, marked: Boolean(nextMarked), visited: true },
        [nextQ.id]: {
          answer: nextExisting?.answer,
          marked: nextExisting?.marked,
          visited: true,
          timeSpentSeconds: nextExisting?.timeSpentSeconds || 0,
        },
      },
    });
  };

  const handleClear = () => {
    setDraftAnswer('');
    const prev = sessionRef.current.responses[currentQ.id] || { visited: true, timeSpentSeconds: 0 };
    onUpdateSession({
      ...sessionRef.current,
      lastSavedAt: new Date().toISOString(),
      responses: { ...sessionRef.current.responses, [currentQ.id]: { ...prev, answer: undefined, visited: true } },
    });
  };

  const finalizeSubmit = (targetSession: ActiveTestSession) => {
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;
    let score = 0;
    let maxScore = 0;
    let totalTime = 0;

    const results: TestAttemptQuestionResult[] = test.questions.map((q) => {
      maxScore += q.marksPositive;
      const resp = targetSession.responses[q.id];
      const userAns = resp?.answer?.trim();
      const spent = resp?.timeSpentSeconds || 0;
      totalTime += spent;
      const correctAns =
        q.type === 'numerical' ? String(q.correctNumerical ?? '').trim() : String(q.correctOption ?? '').trim();

      if (!userAns) {
        unattempted++;
        return { questionId: q.id, subject: q.subject, chapter: q.chapter, correctAnswer: correctAns, status: 'unattempted', marksDelta: 0, timeSpentSeconds: spent };
      }

      const isCorrect =
        q.type === 'numerical'
          ? Math.abs(parseFloat(userAns) - parseFloat(correctAns)) < 0.02 || userAns === correctAns
          : userAns.toUpperCase() === correctAns.toUpperCase();

      if (isCorrect) {
        correct++;
        score += q.marksPositive;
        return { questionId: q.id, subject: q.subject, chapter: q.chapter, userAnswer: userAns, correctAnswer: correctAns, status: 'correct', marksDelta: q.marksPositive, timeSpentSeconds: spent };
      } else {
        incorrect++;
        score -= q.marksNegative;
        return { questionId: q.id, subject: q.subject, chapter: q.chapter, userAnswer: userAns, correctAnswer: correctAns, status: 'incorrect', marksDelta: -q.marksNegative, timeSpentSeconds: spent };
      }
    });

    const attempted = correct + incorrect;
    const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    setConfirmSubmit(false);
    onSubmitAttempt({
      id: `att_${Date.now()}`,
      testId: test.id,
      testTitle: test.title,
      category: test.category,
      completedAt: new Date().toISOString(),
      totalQuestions: test.questions.length,
      correctCount: correct,
      incorrectCount: incorrect,
      unattemptedCount: unattempted,
      score,
      maxScore,
      accuracyPct,
      timeTakenSeconds: totalTime || Math.max(1, test.durationMinutes * 60 - targetSession.remainingSeconds),
      results,
    });
  };

  const isLowTime = session.remainingSeconds <= 300;

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 pb-8">
      {/* Top Frosted Glass Test Strip */}
      <div className="glass-panel flex flex-wrap items-center justify-between gap-3 rounded-3xl px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="flex h-9 items-center gap-1.5 rounded-full bg-white/12 px-3.5 text-xs font-medium text-white hover:bg-white/22 whitespace-nowrap"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Pause &amp; Exit</span>
          </button>
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-white">{test.title}</h2>
            <p className="hidden truncate text-[11px] text-white/65 sm:block">{test.markingScheme}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <div
            className={`flex h-9 items-center gap-2 rounded-full border px-3.5 font-mono-tabular text-sm font-semibold ${
              isLowTime
                ? 'border-rose-300/60 bg-rose-500/30 text-rose-100'
                : 'border-white/25 bg-black/25 text-amber-200'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>{formatClock(session.remainingSeconds)}</span>
          </div>

          <button
            type="button"
            onClick={onToggleZenMode}
            className="hidden h-9 items-center gap-1.5 rounded-full bg-white/12 px-3.5 text-xs font-medium text-white hover:bg-white/22 lg:flex"
          >
            {zenMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            <span>{zenMode ? 'Show Dock' : 'Zen Mode'}</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmSubmit(true)}
            className="flex h-9 items-center gap-1.5 rounded-full bg-white/25 px-4 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/35 whitespace-nowrap"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Submit Test</span>
          </button>
        </div>
      </div>

      {/* Main Split Glass Workspace */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_316px]">
        <section className="glass-panel flex min-h-[540px] flex-col justify-between overflow-hidden rounded-3xl">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-6 py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono-tabular text-sm font-semibold text-white">
                  Question {currentIdx + 1}
                </span>
                <span className="text-white/50">·</span>
                <span className="font-semibold text-amber-200">{currentQ.subject}</span>
                <span className="text-white/50">·</span>
                <span className="text-white/80">{currentQ.chapter}</span>
                <span className="text-white/50">·</span>
                <span className="text-white/60">
                  {currentQ.type === 'numerical' ? 'Numerical' : 'Single Choice'}
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono-tabular font-semibold text-emerald-200">
                  +{currentQ.marksPositive}
                </span>
                <span className="font-mono-tabular font-semibold text-rose-200">
                  -{currentQ.marksNegative}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleQuestionBookmark(test, currentQ)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                    isBookmarked
                      ? 'border-amber-300/60 bg-amber-400/25 text-amber-200'
                      : 'border-white/20 bg-white/10 text-white/75 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <MathText
                as="div"
                text={currentQ.stem}
                className="text-[15.5px] leading-[1.75] text-white sm:text-[16.5px]"
              />

              {currentQ.type === 'mcq' ? (
                <div className="mt-7 grid gap-3">
                  {currentQ.options.map((opt) => {
                    const selected = draftAnswer === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setDraftAnswer(opt.key)}
                        className={`flex w-full items-start gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all ${
                          selected
                            ? 'border-white/70 bg-white/25 text-white shadow-[0_6px_24px_rgba(255,255,255,0.14)] backdrop-blur-md'
                            : 'border-white/15 bg-black/20 text-white/85 hover:border-white/35 hover:bg-white/12 hover:text-white'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono-tabular text-xs font-semibold ${
                            selected ? 'bg-white text-slate-900' : 'border border-white/30 bg-white/10 text-white/80'
                          }`}
                        >
                          {opt.key}
                        </span>
                        <MathText text={opt.text} className="flex-1 text-[14.5px] leading-relaxed" />
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-7 max-w-sm space-y-3">
                  <label htmlFor="numerical-input" className="block text-xs font-medium text-white/80">
                    Enter numerical answer
                  </label>
                  <input
                    id="numerical-input"
                    type="text"
                    inputMode="decimal"
                    value={draftAnswer}
                    onChange={(e) => setDraftAnswer(e.target.value)}
                    placeholder="e.g. 34"
                    className="h-12 w-full rounded-2xl border border-white/25 bg-black/25 px-4 font-mono-tabular text-lg font-semibold text-white placeholder:text-white/40 focus:border-white/60 focus:outline-none"
                  />
                  <div className="grid grid-cols-4 gap-2">
                    {['7', '8', '9', '←', '4', '5', '6', '-', '1', '2', '3', '.', '0', 'C'].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => {
                          if (k === 'C') setDraftAnswer('');
                          else if (k === '←') setDraftAnswer((d) => d.slice(0, -1));
                          else setDraftAnswer((d) => d + k);
                        }}
                        className="h-10 rounded-xl border border-white/15 bg-white/10 font-mono-tabular text-sm font-medium text-white hover:bg-white/22"
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/15 bg-black/20 px-6 py-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => saveAndJump(currentIdx + 1, { marked: false })}
                className="flex h-10 items-center gap-1.5 rounded-full bg-emerald-400/30 px-4 text-xs font-semibold text-white ring-1 ring-emerald-300/45 hover:bg-emerald-400/40 whitespace-nowrap"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Save &amp; Next</span>
              </button>

              <button
                type="button"
                onClick={() => saveAndJump(currentIdx + 1, { marked: true })}
                className="flex h-10 items-center gap-1.5 rounded-full bg-violet-400/25 px-3.5 text-xs font-semibold text-white ring-1 ring-violet-300/40 hover:bg-violet-400/35 whitespace-nowrap"
              >
                <Flag className="h-3.5 w-3.5" />
                <span>Mark for Review</span>
              </button>

              <button
                type="button"
                onClick={handleClear}
                className="flex h-10 items-center gap-1.5 rounded-full bg-white/10 px-3.5 text-xs font-medium text-white/85 hover:bg-white/20"
              >
                <Eraser className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => saveAndJump(currentIdx - 1)}
                className="flex h-10 items-center gap-1 rounded-full bg-white/12 px-3.5 text-xs font-medium text-white disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                disabled={currentIdx === test.questions.length - 1}
                onClick={() => saveAndJump(currentIdx + 1)}
                className="flex h-10 items-center gap-1 rounded-full bg-white/12 px-3.5 text-xs font-medium text-white disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Right Glass Question Palette */}
        <aside className="glass-panel flex flex-col gap-4 rounded-3xl p-5">
          <div>
            <h3 className="text-sm font-semibold text-white">Question Palette</h3>
            {availableSubjects.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {availableSubjects.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSectionSubject(sub as typeof sectionSubject)}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                      sectionSubject === sub
                        ? 'bg-white/25 font-semibold text-white'
                        : 'bg-white/8 text-white/70 hover:text-white'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-5 gap-2">
            {visibleQuestionIndices.map((qIdx) => {
              const q = test.questions[qIdx];
              const st = getStatus(session.responses[q.id]);
              const isCurrent = qIdx === currentIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => saveAndJump(qIdx)}
                  className={`flex h-10 w-full items-center justify-center rounded-xl border font-mono-tabular text-xs font-semibold transition-all ${STATUS_STYLES[st]} ${
                    isCurrent ? 'ring-2 ring-white' : 'hover:opacity-90'
                  }`}
                >
                  {qIdx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-auto space-y-2 border-t border-white/15 pt-4 text-xs text-white/80">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-emerald-400/60 bg-emerald-500/30" />
                Answered
              </span>
              <span className="font-mono-tabular font-semibold text-white">{counts.answered}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-rose-400/55 bg-rose-500/25" />
                Not Answered
              </span>
              <span className="font-mono-tabular font-semibold text-white">{counts.not_answered}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-violet-400/60 bg-violet-500/30" />
                Marked for Review
              </span>
              <span className="font-mono-tabular font-semibold text-white">{counts.marked}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-amber-300/60 bg-amber-400/30" />
                Answered &amp; Marked
              </span>
              <span className="font-mono-tabular font-semibold text-white">{counts.answered_marked}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-white/20 bg-white/8" />
                Not Visited
              </span>
              <span className="font-mono-tabular font-semibold text-white">{counts.not_visited}</span>
            </div>
          </div>
        </aside>
      </div>

      {confirmSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-3xl border border-white/20 bg-slate-950/75 p-6 shadow-[0_30px_70px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
            <div className="flex items-start justify-between">
              <h3 className="text-xl font-semibold text-white">Submit Test?</h3>
              <button type="button" onClick={() => setConfirmSubmit(false)} className="text-white/60 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-sm text-white/75">
              You have answered{' '}
              <strong className="font-mono-tabular text-white">{counts.answered + counts.answered_marked}</strong> of{' '}
              <strong className="font-mono-tabular text-white">{test.questions.length}</strong> questions with{' '}
              <strong className="font-mono-tabular text-amber-200">{formatClock(session.remainingSeconds)}</strong> left.
            </p>
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="h-10 rounded-full border border-white/20 px-4 text-xs font-medium text-white/80 hover:bg-white/10"
              >
                Return
              </button>
              <button
                type="button"
                onClick={() => finalizeSubmit(sessionRef.current)}
                className="h-10 rounded-full bg-white/25 px-5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/35"
              >
                Submit &amp; Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
