import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookmarkPlus,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import type { CBTQuestion, CBTTest, TestAttempt } from '../types';
import { formatTimer } from '../utils/storage';
import { MathText } from './MathText';

interface AnalyticsViewProps {
  attempts: TestAttempt[];
  tests: CBTTest[];
  selectedAttemptId: string | null;
  onSelectAttemptId: (id: string | null) => void;
  onSaveMistakeAsCard: (q: CBTQuestion, testTitle: string) => void;
  savedMistakeIds: string[];
  onStartDashboard: () => void;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  attempts,
  tests,
  selectedAttemptId,
  onSelectAttemptId,
  onSaveMistakeAsCard,
  savedMistakeIds,
  onStartDashboard,
}) => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'incorrect' | 'unattempted' | 'correct'>('all');

  const selectedAttempt = useMemo(
    () => attempts.find((a) => a.id === selectedAttemptId) || null,
    [attempts, selectedAttemptId]
  );

  const subjectStats = useMemo(() => {
    const map: Record<
      'Physics' | 'Chemistry' | 'Mathematics',
      { correct: number; incorrect: number; unattempted: number; time: number; count: number }
    > = {
      Physics: { correct: 0, incorrect: 0, unattempted: 0, time: 0, count: 0 },
      Chemistry: { correct: 0, incorrect: 0, unattempted: 0, time: 0, count: 0 },
      Mathematics: { correct: 0, incorrect: 0, unattempted: 0, time: 0, count: 0 },
    };

    attempts.forEach((a) => {
      a.results.forEach((r) => {
        const bucket = map[r.subject];
        if (!bucket) return;
        bucket.count++;
        bucket.time += r.timeSpentSeconds;
        if (r.status === 'correct') bucket.correct++;
        else if (r.status === 'incorrect') bucket.incorrect++;
        else bucket.unattempted++;
      });
    });

    return (['Physics', 'Chemistry', 'Mathematics'] as const).map((sub) => {
      const b = map[sub];
      const attempted = b.correct + b.incorrect;
      return {
        subject: sub,
        accuracy: attempted > 0 ? Math.round((b.correct / attempted) * 100) : 0,
        avgTime: b.count > 0 ? Math.round(b.time / b.count) : 0,
        ...b,
      };
    });
  }, [attempts]);

  const totalQs = attempts.reduce((s, a) => s + a.totalQuestions, 0);
  const overallCorrect = attempts.reduce((s, a) => s + a.correctCount, 0);
  const overallAttempted = attempts.reduce((s, a) => s + a.correctCount + a.incorrectCount, 0);
  const overallAcc = overallAttempted > 0 ? Math.round((overallCorrect / overallAttempted) * 100) : 0;

  if (selectedAttempt) {
    const sourceTest = tests.find((t) => t.id === selectedAttempt.testId);
    const qMap = new Map(sourceTest?.questions.map((q) => [q.id, q]) || []);
    const filteredResults = selectedAttempt.results.filter(
      (r) => filterStatus === 'all' || r.status === filterStatus
    );

    return (
      <div className="mx-auto w-full max-w-[1060px] space-y-5 pb-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectAttemptId(null)}
            className="glass-pill inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-medium text-white hover:bg-white/22"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Analytics</span>
          </button>

          <div className="glass-pill flex items-center gap-1 rounded-full p-1">
            {(['all', 'incorrect', 'unattempted', 'correct'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterStatus(tab)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
                  filterStatus === tab ? 'bg-white/25 font-semibold text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <section className="glass-panel rounded-3xl p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="text-xs font-semibold text-amber-200">
                {selectedAttempt.category} ·{' '}
                {new Date(selectedAttempt.completedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
              <h2 className="mt-1 text-2xl font-semibold text-white">{selectedAttempt.testTitle}</h2>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div>
                <div className="text-xs text-white/65">Score</div>
                <div className="font-mono-tabular text-xl font-semibold text-amber-200">
                  {selectedAttempt.score} / {selectedAttempt.maxScore}
                </div>
              </div>
              <div>
                <div className="text-xs text-white/65">Accuracy</div>
                <div className="font-mono-tabular text-xl font-semibold text-emerald-200">
                  {selectedAttempt.accuracyPct}%
                </div>
              </div>
              <div>
                <div className="text-xs text-white/65">Time</div>
                <div className="font-mono-tabular text-xl font-semibold text-white">
                  {formatTimer(selectedAttempt.timeTakenSeconds)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="space-y-4">
          {filteredResults.map((res, idx) => {
            const q = qMap.get(res.questionId);
            const alreadySaved = q ? savedMistakeIds.includes(q.id) : false;
            return (
              <article key={res.questionId} className="glass-panel rounded-3xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/15 pb-3.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-white/70">
                    <span className="font-mono-tabular font-semibold text-white">Q{idx + 1}</span>
                    <span>·</span>
                    <span className="font-semibold text-amber-200">{res.subject}</span>
                    <span>·</span>
                    <span className="text-white/90">{res.chapter}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1 font-mono-tabular">
                      <Clock className="h-3 w-3" />
                      {res.timeSpentSeconds}s
                    </span>
                  </div>
                  <div className="text-xs font-semibold">
                    {res.status === 'correct' && (
                      <span className="inline-flex items-center gap-1 text-emerald-200">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Correct (+{res.marksDelta})
                      </span>
                    )}
                    {res.status === 'incorrect' && (
                      <span className="inline-flex items-center gap-1 text-rose-200">
                        <XCircle className="h-3.5 w-3.5" />
                        Incorrect ({res.marksDelta})
                      </span>
                    )}
                    {res.status === 'unattempted' && <span className="text-white/60">Unattempted (0)</span>}
                  </div>
                </div>

                {q ? (
                  <>
                    <MathText as="div" text={q.stem} className="mt-4 text-sm leading-relaxed text-white" />

                    <div className="mt-4 flex flex-wrap items-center gap-5 rounded-2xl bg-black/25 px-4 py-2.5 text-xs text-white/80">
                      <span>
                        Your answer: <strong className="font-mono-tabular text-white">{res.userAnswer || '—'}</strong>
                      </span>
                      <span>
                        Correct answer:{' '}
                        <strong className="font-mono-tabular text-emerald-200">{res.correctAnswer}</strong>
                      </span>
                    </div>

                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/85">
                      <div>
                        <div className="mb-1 text-xs font-semibold text-white">Step-by-step solution</div>
                        <MathText text={q.solution} />
                      </div>
                      {q.shortcutTip && (
                        <div className="rounded-2xl border border-amber-300/35 bg-amber-400/15 px-4 py-3 text-xs text-white">
                          <div className="mb-1 flex items-center gap-1.5 font-semibold text-amber-200">
                            <Lightbulb className="h-3.5 w-3.5" />
                            <span>Shortcut insight</span>
                          </div>
                          <MathText text={q.shortcutTip} />
                        </div>
                      )}
                      {q.trap && (
                        <div className="rounded-2xl border border-rose-300/30 bg-rose-500/15 px-4 py-3 text-xs text-white">
                          <div className="mb-1 flex items-center gap-1.5 font-semibold text-rose-200">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            <span>Exam trap</span>
                          </div>
                          <MathText text={q.trap} />
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex justify-end border-t border-white/15 pt-4">
                      <button
                        type="button"
                        disabled={alreadySaved}
                        onClick={() => onSaveMistakeAsCard(q, selectedAttempt.testTitle)}
                        className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors ${
                          alreadySaved
                            ? 'bg-emerald-400/25 text-emerald-100'
                            : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                      >
                        <BookmarkPlus className="h-3.5 w-3.5" />
                        <span>{alreadySaved ? 'Saved to Revision Deck' : 'Save Mistake as Revision Card'}</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <p className="mt-3 text-xs text-white/70">
                    Your answer: {res.userAnswer || '—'} · Correct: {res.correctAnswer}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1220px] space-y-5 pb-12">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-tile rounded-3xl p-5">
          <div className="text-xs text-white/65">Tests completed</div>
          <div className="mt-2 font-mono-tabular text-3xl font-semibold text-white">{attempts.length}</div>
        </div>
        <div className="glass-tile rounded-3xl p-5">
          <div className="text-xs text-white/65">Questions attempted</div>
          <div className="mt-2 font-mono-tabular text-3xl font-semibold text-white">
            {overallAttempted}
            <span className="ml-1 text-sm font-normal text-white/55">/ {totalQs}</span>
          </div>
        </div>
        <div className="glass-tile rounded-3xl p-5">
          <div className="text-xs text-white/65">Overall accuracy</div>
          <div className="mt-2 font-mono-tabular text-3xl font-semibold text-emerald-200">{overallAcc}%</div>
        </div>
        <div className="glass-tile rounded-3xl p-5">
          <div className="text-xs text-white/65">Mistake cards saved</div>
          <div className="mt-2 font-mono-tabular text-3xl font-semibold text-amber-200">{savedMistakeIds.length}</div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="glass-panel rounded-3xl p-6">
          <h2 className="text-lg font-semibold text-white">Subject-wise accuracy &amp; speed</h2>
          <div className="mt-5 space-y-5">
            {subjectStats.map((s) => (
              <div key={s.subject} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-white">{s.subject}</span>
                  <div className="flex items-center gap-3 font-mono-tabular text-white/75">
                    <span>{s.avgTime}s / Q</span>
                    <span className="font-semibold text-amber-200">{s.accuracy}%</span>
                  </div>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      s.subject === 'Physics'
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-300'
                        : s.subject === 'Chemistry'
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-300'
                          : 'bg-gradient-to-r from-blue-500 to-cyan-300'
                    }`}
                    style={{ width: `${s.accuracy}%` }}
                  />
                </div>
                <div className="text-[11px] text-white/60">
                  {s.correct} correct · {s.incorrect} incorrect · {s.unattempted} skipped
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-3xl p-6">
          <div>
            <h2 className="text-lg font-semibold text-white">Accuracy trend</h2>
            <p className="mt-0.5 text-xs text-white/65">Percentage accuracy across completed CBT attempts.</p>
          </div>
          {attempts.length === 0 ? (
            <div className="py-12 text-center text-xs text-white/60">Complete a test to plot your trend.</div>
          ) : (
            <div className="mt-6">
              <svg viewBox="0 0 420 150" className="h-[150px] w-full overflow-visible">
                {[0, 50, 100].map((v) => {
                  const y = 128 - (v / 100) * 108;
                  return (
                    <g key={v}>
                      <line x1="28" x2="410" y1={y} y2={y} stroke="rgba(255,255,255,0.16)" strokeDasharray="3 3" />
                      <text x="0" y={y + 4} fill="rgba(255,255,255,0.6)" fontSize="10" fontFamily="JetBrains Mono, monospace">
                        {v}%
                      </text>
                    </g>
                  );
                })}
                {(() => {
                  const ordered = [...attempts].reverse();
                  const pts = ordered.map((a, idx) => ({
                    x: ordered.length === 1 ? 220 : 44 + (idx / (ordered.length - 1)) * 350,
                    y: 128 - (a.accuracyPct / 100) * 108,
                    a,
                  }));
                  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                  return (
                    <>
                      {pts.length > 1 && <path d={pathD} fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />}
                      {pts.map((p) => (
                        <g key={p.a.id}>
                          <circle cx={p.x} cy={p.y} r="5" fill="#0F172A" stroke="#7DD3FC" strokeWidth="2.5" />
                          <text x={p.x} y={p.y - 11} textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                            {p.a.accuracyPct}%
                          </text>
                        </g>
                      ))}
                    </>
                  );
                })()}
              </svg>
            </div>
          )}
        </div>
      </section>

      <section className="glass-panel overflow-hidden rounded-3xl">
        <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
          <h2 className="text-lg font-semibold text-white">Past test attempts</h2>
          <button type="button" onClick={onStartDashboard} className="text-xs font-semibold text-amber-200 hover:underline">
            Take another test
          </button>
        </div>

        {attempts.length === 0 ? (
          <div className="px-6 py-12 text-center text-sm text-white/65">No completed attempts yet.</div>
        ) : (
          <div className="divide-y divide-white/10">
            {attempts.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => onSelectAttemptId(a.id)}
                className="flex w-full flex-col justify-between gap-3 px-6 py-4 text-left transition-colors hover:bg-white/10 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">{a.testTitle}</div>
                  <div className="mt-0.5 text-xs text-white/65">
                    {a.category} · {new Date(a.completedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {formatTimer(a.timeTakenSeconds)}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-5 text-xs">
                  <span className="font-mono-tabular font-semibold text-amber-200">
                    {a.score} / {a.maxScore}
                  </span>
                  <span className="font-mono-tabular font-semibold text-emerald-200">{a.accuracyPct}% acc</span>
                  <span className="inline-flex items-center gap-1 text-white/80">
                    Solutions <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
