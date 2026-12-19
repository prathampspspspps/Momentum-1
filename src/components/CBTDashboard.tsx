import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Clock,
  FileText,
  Flame,
  Layers,
  Play,
  Plus,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type {
  ActiveTestSession,
  ActivityEntry,
  CBTTest,
  ExamTarget,
  StudioTab,
  SubjectFilter,
  TestAttempt,
} from '../types';
import { daysUntil, formatTimer } from '../utils/storage';

interface CBTDashboardProps {
  tests: CBTTest[];
  activeSession: ActiveTestSession | null;
  activity: Record<string, ActivityEntry>;
  attempts: TestAttempt[];
  subjectFilter: SubjectFilter;
  totalCardsCount: number;
  reviewedCardsCount: number;
  examTarget: ExamTarget | undefined;
  onOpenCountdown: () => void;
  onStartTest: (testId: string) => void;
  onResumeTest: () => void;
  onDiscardSession: () => void;
  onDeleteCustomTest: (testId: string) => void;
  onOpenStudio: (tab: StudioTab) => void;
  onGoToCards: () => void;
  onGoToAnalytics: () => void;
}

const HEAT_GLASS_COLORS = [
  'rgba(255, 255, 255, 0.08)',
  'rgba(251, 191, 36, 0.30)',
  'rgba(245, 158, 11, 0.52)',
  'rgba(56, 189, 248, 0.68)',
  'rgba(52, 211, 153, 0.90)',
];

function getHeatLevel(total: number): number {
  if (total <= 0) return 0;
  if (total < 8) return 1;
  if (total < 18) return 2;
  if (total < 30) return 3;
  return 4;
}

const RadialGauge: React.FC<{
  value: number;
  label: string;
  sublabel: string;
  strokeFrom: string;
  strokeTo: string;
  actionLabel: string;
  actionBg: string;
  onAction: () => void;
}> = ({ value, label, sublabel, strokeFrom, strokeTo, actionLabel, actionBg, onAction }) => {
  const clamped = Math.max(0, Math.min(100, value));
  const r = 56;
  const startAngle = 135;
  const totalSweep = 270;
  const circumference = 2 * Math.PI * r;
  const arcLen = (totalSweep / 360) * circumference;
  const filledLen = (clamped / 100) * arcLen;
  const gradId = `gauge-${label.replace(/\s+/g, '-')}`;

  return (
    <div className="glass-tile flex flex-col items-center justify-between rounded-3xl p-5">
      <div className="w-full text-center text-sm font-semibold text-white/90">{label}</div>

      <div className="relative my-3 flex h-[156px] w-[156px] items-center justify-center">
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-[0deg]">
          <defs>
            <linearGradient id={gradId} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor={strokeFrom} />
              <stop offset="100%" stopColor={strokeTo} />
            </linearGradient>
          </defs>
          <circle
            cx="70"
            cy="70"
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${arcLen} ${circumference}`}
            transform={`rotate(${startAngle} 70 70)`}
          />
          <circle
            cx="70"
            cy="70"
            r={r}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${filledLen} ${circumference}`}
            transform={`rotate(${startAngle} 70 70)`}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
          <span className="font-mono-tabular text-[34px] leading-none font-semibold text-white">
            {clamped}
            <span className="text-lg font-medium text-white/70">%</span>
          </span>
          <span className="mt-1.5 text-[11px] font-medium text-white/65">{sublabel}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onAction}
        className={`flex h-9 w-full items-center justify-center gap-1.5 rounded-full text-xs font-semibold text-white transition-transform hover:scale-[1.02] ${actionBg}`}
      >
        <span>{actionLabel}</span>
      </button>
    </div>
  );
};

export const CBTDashboard: React.FC<CBTDashboardProps> = ({
  tests,
  activeSession,
  activity,
  attempts,
  subjectFilter,
  totalCardsCount,
  reviewedCardsCount,
  examTarget,
  onOpenCountdown,
  onStartTest,
  onResumeTest,
  onDiscardSession,
  onDeleteCustomTest,
  onOpenStudio,
  onGoToCards,
  onGoToAnalytics,
}) => {
  const [categoryTab, setCategoryTab] = useState<'All' | 'PYPs' | 'Chapter' | 'Custom'>('All');
  const [nowClock, setNowClock] = useState(() => new Date());
  const [hoveredDay, setHoveredDay] = useState<{
    key: string;
    label: string;
    cards: number;
    qs: number;
  } | null>(null);
  const [liveRemaining, setLiveRemaining] = useState<number>(activeSession?.remainingSeconds || 0);

  useEffect(() => {
    const clock = setInterval(() => setNowClock(new Date()), 1000);
    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    setLiveRemaining(activeSession?.remainingSeconds || 0);
  }, [activeSession?.testId, activeSession?.remainingSeconds]);

  useEffect(() => {
    if (!activeSession) return;
    const t = setInterval(() => {
      setLiveRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [activeSession?.testId]);

  const activeTest = activeSession
    ? tests.find((t) => t.id === activeSession.testId) || null
    : null;

  const answeredCount = useMemo(() => {
    if (!activeSession) return 0;
    return Object.values(activeSession.responses).filter(
      (r) => r.answer !== undefined && String(r.answer).trim() !== ''
    ).length;
  }, [activeSession]);

  const countdownDays = examTarget ? daysUntil(examTarget.date) : 33;

  // 120-day activity grid
  const { days, totalCards120, totalQs120, currentStreak } = useMemo(() => {
    const list: Array<{ key: string; label: string; cards: number; qs: number; level: number }> = [];
    const now = new Date();
    let cardsSum = 0;
    let qsSum = 0;
    for (let i = 119; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate()
      ).padStart(2, '0')}`;
      const entry = activity[key];
      const cards = entry?.cardsReviewed || 0;
      const qs = entry?.questionsSolved || 0;
      cardsSum += cards;
      qsSum += qs;
      list.push({
        key,
        label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        cards,
        qs,
        level: getHeatLevel(cards + qs),
      });
    }
    let streak = 0;
    for (let i = list.length - 1; i >= 0; i--) {
      if (list[i].cards + list[i].qs > 0) streak++;
      else break;
    }
    return { days: list, totalCards120: cardsSum, totalQs120: qsSum, currentStreak: streak };
  }, [activity]);

  const weeks = useMemo(() => {
    const cols: typeof days[] = [];
    for (let i = 0; i < days.length; i += 6) cols.push(days.slice(i, i + 6));
    return cols;
  }, [days]);

  // Subject study time breakdown from attempts
  const subjectTime = useMemo(() => {
    const totals = { Physics: 0, Chemistry: 0, Mathematics: 0 };
    attempts.forEach((a) => {
      a.results.forEach((r) => {
        if (r.subject in totals) {
          totals[r.subject] += r.timeSpentSeconds;
        }
      });
    });
    const sum = totals.Physics + totals.Chemistry + totals.Mathematics;
    if (sum === 0) {
      return {
        Physics: { pct: 42, mins: 18 },
        Chemistry: { pct: 26, mins: 11 },
        Mathematics: { pct: 32, mins: 14 },
      };
    }
    return {
      Physics: { pct: Math.round((totals.Physics / sum) * 100), mins: Math.max(1, Math.round(totals.Physics / 60)) },
      Chemistry: { pct: Math.round((totals.Chemistry / sum) * 100), mins: Math.max(1, Math.round(totals.Chemistry / 60)) },
      Mathematics: { pct: Math.round((totals.Mathematics / sum) * 100), mins: Math.max(1, Math.round(totals.Mathematics / 60)) },
    };
  }, [attempts]);

  const avgAccuracy = useMemo(() => {
    if (attempts.length === 0) return 0;
    return Math.round(attempts.reduce((s, a) => s + a.accuracyPct, 0) / attempts.length);
  }, [attempts]);

  const masteryPct = useMemo(() => {
    if (totalCardsCount === 0) return 0;
    return Math.min(100, Math.round(((reviewedCardsCount + attempts.length * 10) / totalCardsCount) * 100));
  }, [reviewedCardsCount, attempts.length, totalCardsCount]);

  const filteredTests = useMemo(() => {
    return tests.filter((t) => {
      if (categoryTab === 'PYPs' && t.category !== 'JEE Main PYP' && t.category !== 'JEE Advanced') {
        return false;
      }
      if (categoryTab === 'Chapter' && t.category !== 'Chapter Test') return false;
      if (categoryTab === 'Custom' && t.category !== 'Custom Mock' && t.category !== 'PDF Parsed') {
        return false;
      }
      if (subjectFilter === 'Physics' || subjectFilter === 'Chemistry' || subjectFilter === 'Mathematics') {
        return t.subjects.includes(subjectFilter);
      }
      return true;
    });
  }, [tests, categoryTab, subjectFilter]);

  const activeProgressPct = activeTest
    ? Math.round((answeredCount / Math.max(1, activeTest.questions.length)) * 100)
    : 0;

  return (
    <div className="mx-auto w-full max-w-[1380px] space-y-5 pb-12">
      {/* Main Frosted-Glass Bento Grid */}
      <section className="grid gap-5 xl:grid-cols-[minmax(320px,1.08fr)_minmax(340px,1.05fr)_minmax(320px,0.92fr)]">
        {/* 1. LEFT LARGE HERO TILE: Exam Countdown Clock + Daily Goals + Resume Bar */}
        <div className="flex flex-col gap-4">
          <div className="glass-panel flex flex-1 flex-col justify-between rounded-3xl p-6">
            <div className="flex items-start justify-between gap-4">
              <button
                type="button"
                onClick={onOpenCountdown}
                className="flex items-center gap-3 text-left transition-opacity hover:opacity-85"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300 shadow-[0_0_26px_rgba(251,191,36,0.35)]">
                  <Clock className="h-7 w-7" />
                </span>
                <div>
                  <div className="text-xs font-medium text-white/70">
                    {examTarget?.label || 'JEE Main'} Countdown
                  </div>
                  <div className="font-mono-tabular text-xl font-semibold text-amber-200">
                    {countdownDays} days left
                  </div>
                </div>
              </button>

              <div className="text-right">
                <div className="font-mono-tabular text-[34px] leading-none font-semibold tracking-tight text-white">
                  {nowClock.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                  })}
                </div>
                <div className="mt-1.5 text-xs text-white/65">
                  {nowClock.toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                </div>
              </div>
            </div>

            {/* Daily Study Goal Sliders (Physics / Chemistry / Mathematics) */}
            <div className="mt-7 space-y-4">
              {[
                {
                  subject: 'Physics',
                  done: Math.min(100, 48 + subjectTime.Physics.pct * 0.6),
                  meta: '18 / 25 Qs',
                  gradient: 'from-amber-400 via-yellow-300 to-lime-300',
                },
                {
                  subject: 'Chemistry',
                  done: Math.min(100, 36 + subjectTime.Chemistry.pct * 0.7),
                  meta: '14 / 25 Qs',
                  gradient: 'from-emerald-400 via-teal-300 to-cyan-300',
                },
                {
                  subject: 'Mathematics',
                  done: Math.min(100, 42 + subjectTime.Mathematics.pct * 0.55),
                  meta: '11 / 20 Qs',
                  gradient: 'from-blue-400 via-indigo-300 to-violet-300',
                },
              ].map((goal) => (
                <div key={goal.subject} className="grid grid-cols-[88px_1fr_auto] items-center gap-3">
                  <span className="text-xs font-medium text-white/85">{goal.subject}</span>
                  <div className="relative h-3 w-full overflow-hidden rounded-full bg-white/12">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${goal.gradient} transition-all duration-700`}
                      style={{ width: `${Math.round(goal.done)}%` }}
                    />
                  </div>
                  <span className="w-[64px] text-right font-mono-tabular text-[11px] font-medium text-white/75">
                    {goal.meta}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Docked Resume Active Test Bar (mirrors bottom glass media player bar) */}
          {activeSession && activeTest ? (
            <div className="glass-tile flex items-center justify-between gap-3 rounded-3xl px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-300">
                  <span>Active CBT</span>
                  <span>·</span>
                  <span className="font-mono-tabular text-white/75">
                    {formatTimer(liveRemaining)} left
                  </span>
                </div>
                <div className="truncate text-sm font-semibold text-white">{activeTest.title}</div>
                <div className="font-mono-tabular text-[11px] text-white/60">
                  {answeredCount}/{activeTest.questions.length} answered
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={onDiscardSession}
                  aria-label="Discard active session"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-rose-500/30 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onResumeTest}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/25 px-4 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/35"
                >
                  <span>Resume</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={onGoToCards}
              className="glass-tile flex items-center justify-between gap-3 rounded-3xl px-5 py-4 text-left transition-colors hover:bg-white/15"
            >
              <div>
                <div className="text-xs text-white/65">Continue revising</div>
                <div className="text-sm font-semibold text-white">
                  {totalCardsCount} High-Yield Revision Cards ready
                </div>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          )}
        </div>

        {/* 2. CENTER INTERACTIVE ACTION TILES (2x2 Frosted Control Grid) */}
        <div className="grid grid-cols-2 gap-4">
          {/* Tile 1: Resume CBT with bold coral slider */}
          <button
            type="button"
            onClick={() => (activeSession && activeTest ? onResumeTest() : onStartTest(tests[0]?.id))}
            className="glass-tile group flex flex-col justify-between rounded-3xl p-5 text-left transition-all hover:bg-white/15"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-rose-400/25 text-rose-200 shadow-[0_0_20px_rgba(251,113,133,0.35)]">
                <Play className="h-4 w-4 fill-current" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-white">Resume CBT</div>
                <div className="font-mono-tabular text-[11px] text-white/65">
                  {activeTest ? `${activeProgressPct}% done` : 'Start fresh'}
                </div>
              </div>
            </div>

            <div className="mt-5">
              <div className="relative h-8 w-full overflow-hidden rounded-2xl bg-white/12">
                <div
                  className="flex h-full items-center justify-end rounded-2xl bg-gradient-to-r from-rose-500 to-orange-400 pr-2.5 transition-all duration-500"
                  style={{ width: `${Math.max(18, activeTest ? activeProgressPct : 28)}%` }}
                >
                  <span className="h-4 w-0.5 rounded-full bg-white/90" />
                </div>
              </div>
            </div>
          </button>

          {/* Tile 2: PDF to CBT Converter */}
          <button
            type="button"
            onClick={() => onOpenStudio('pdf-cbt')}
            className="glass-tile group flex flex-col justify-between rounded-3xl p-5 text-left transition-all hover:bg-white/15"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-400/25 text-amber-200 shadow-[0_0_20px_rgba(251,191,36,0.35)]">
                <FileText className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-white">PDF to CBT</div>
                <div className="text-[11px] text-white/65">Parse paper PDF</div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-2xl bg-white/10 px-3 py-2.5 text-xs font-medium text-white/85 group-hover:bg-white/20">
              <span>Upload Paper</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </button>

          {/* Tile 3: Custom Mock Builder */}
          <button
            type="button"
            onClick={() => onOpenStudio('custom-cbt')}
            className="glass-tile group flex flex-col justify-between rounded-3xl p-5 text-left transition-all hover:bg-white/15"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-sky-400/25 text-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.35)]">
                <SlidersHorizontal className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-white">Custom Mock</div>
                <div className="text-[11px] text-white/65">PCM test builder</div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-1">
              {[35, 62, 48, 84, 58, 76, 40, 68].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-full bg-gradient-to-t from-sky-500/80 to-cyan-200/80 transition-all group-hover:opacity-100"
                  style={{ height: `${Math.round(h * 0.34)}px`, opacity: 0.5 + (i % 3) * 0.16 }}
                />
              ))}
            </div>
          </button>

          {/* Tile 4: Quick Flashcard Deck */}
          <button
            type="button"
            onClick={onGoToCards}
            className="glass-tile group flex flex-col justify-between rounded-3xl p-5 text-left transition-all hover:bg-white/15"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-400/25 text-violet-200 shadow-[0_0_20px_rgba(167,139,250,0.35)]">
                <Layers className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-white">Flashcard Deck</div>
                <div className="font-mono-tabular text-[11px] text-white/65">
                  {reviewedCardsCount} / {totalCardsCount} seen
                </div>
              </div>
            </div>

            <div className="mt-5">
              <div className="relative h-8 w-full overflow-hidden rounded-2xl bg-white/12">
                <div
                  className="flex h-full items-center justify-end rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-400 pr-2.5"
                  style={{
                    width: `${Math.max(16, Math.round((reviewedCardsCount / Math.max(1, totalCardsCount)) * 100))}%`,
                  }}
                >
                  <span className="h-4 w-0.5 rounded-full bg-white/90" />
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* 3. RIGHT CIRCULAR GAUGE TILES (Thermostat-style dials) */}
        <div className="grid grid-cols-2 gap-4">
          <RadialGauge
            value={masteryPct}
            label="Syllabus Mastery"
            sublabel={`${reviewedCardsCount} cards`}
            strokeFrom="#EA580C"
            strokeTo="#FBBF24"
            actionLabel="Revise Deck"
            actionBg="bg-gradient-to-r from-orange-500 to-amber-400 shadow-[0_4px_20px_rgba(245,158,11,0.4)]"
            onAction={onGoToCards}
          />
          <RadialGauge
            value={avgAccuracy}
            label="Mock Accuracy"
            sublabel={`${attempts.length} attempts`}
            strokeFrom="#2563EB"
            strokeTo="#38BDF8"
            actionLabel="View Analytics"
            actionBg="bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_4px_20px_rgba(56,189,248,0.4)]"
            onAction={onGoToAnalytics}
          />
        </div>
      </section>

      {/* 4. BOTTOM WIDE GLASS TILE: 120-Day Activity Heatmap & Subject Time Breakdown */}
      <section className="glass-panel grid gap-6 rounded-3xl p-6 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-white">120-Day Activity Heatmap</h2>
              <p className="mt-0.5 text-xs text-white/65">
                {hoveredDay ? (
                  <>
                    <strong className="font-mono-tabular text-white">{hoveredDay.label}</strong> ·{' '}
                    <span className="font-mono-tabular text-white">{hoveredDay.cards}</span> cards ·{' '}
                    <span className="font-mono-tabular text-white">{hoveredDay.qs}</span> questions
                  </>
                ) : (
                  `${totalCards120} cards reviewed · ${totalQs120} questions solved · ${currentStreak}d streak`
                )}
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-200">
              <Flame className="h-3.5 w-3.5" />
              <span className="font-mono-tabular">{currentStreak} days</span>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto pb-1">
            <div className="flex min-w-[540px] gap-1.5">
              {weeks.map((col, wIdx) => (
                <div key={wIdx} className="flex flex-1 flex-col gap-1.5">
                  {col.map((day) => (
                    <button
                      key={day.key}
                      type="button"
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      aria-label={`${day.label}: ${day.cards} cards, ${day.qs} questions`}
                      className="aspect-square w-full min-w-[12px] rounded-[4px] border border-white/10 transition-transform duration-100 hover:scale-125"
                      style={{ backgroundColor: HEAT_GLASS_COLORS[day.level] }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subject Time Breakdown (mirrors clean Energy Usage chart) */}
        <div className="flex flex-col justify-between border-t border-white/15 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Subject Time Breakdown</h2>
              <p className="mt-0.5 text-xs text-white/65">Share of CBT problem-solving time</p>
            </div>
            <button
              type="button"
              onClick={onGoToAnalytics}
              aria-label="Open Analytics"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/12 text-white/80 hover:bg-white/22 hover:text-white"
            >
              <BarChart3 className="h-4 w-4" />
            </button>
          </div>

          {/* Stacked Bar */}
          <div className="my-5 flex h-9 w-full overflow-hidden rounded-2xl border border-white/15">
            <div
              className="flex items-center justify-center bg-gradient-to-r from-amber-500 to-amber-400 font-mono-tabular text-[11px] font-semibold text-slate-950 transition-all duration-700"
              style={{ width: `${subjectTime.Physics.pct}%` }}
            >
              {subjectTime.Physics.pct > 15 && `${subjectTime.Physics.pct}%`}
            </div>
            <div
              className="flex items-center justify-center bg-gradient-to-r from-emerald-500 to-teal-400 font-mono-tabular text-[11px] font-semibold text-slate-950 transition-all duration-700"
              style={{ width: `${subjectTime.Chemistry.pct}%` }}
            >
              {subjectTime.Chemistry.pct > 15 && `${subjectTime.Chemistry.pct}%`}
            </div>
            <div
              className="flex items-center justify-center bg-gradient-to-r from-blue-500 to-cyan-400 font-mono-tabular text-[11px] font-semibold text-slate-950 transition-all duration-700"
              style={{ width: `${subjectTime.Mathematics.pct}%` }}
            >
              {subjectTime.Mathematics.pct > 15 && `${subjectTime.Mathematics.pct}%`}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <div className="flex items-center gap-1.5 text-white/75">
                <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" />
                <span>Physics</span>
              </div>
              <div className="mt-1 font-mono-tabular font-semibold text-white">
                {subjectTime.Physics.mins}m
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-white/75">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" />
                <span>Chemistry</span>
              </div>
              <div className="mt-1 font-mono-tabular font-semibold text-white">
                {subjectTime.Chemistry.mins}m
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-white/75">
                <span className="h-2.5 w-2.5 rounded-sm bg-cyan-400" />
                <span>Math</span>
              </div>
              <div className="mt-1 font-mono-tabular font-semibold text-white">
                {subjectTime.Mathematics.mins}m
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEST LIBRARY & PYPs (Glass Grid) */}
      <section className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">Test Library &amp; PYPs</h2>
            <p className="text-xs text-white/65">
              Launch curated JEE Main, JEE Advanced, chapter drills, or parsed PDF papers.
            </p>
          </div>

          <div className="glass-pill flex items-center gap-1 rounded-full p-1">
            {(['All', 'PYPs', 'Chapter', 'Custom'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setCategoryTab(tab)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  categoryTab === tab
                    ? 'bg-white/25 font-semibold text-white backdrop-blur-md'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {filteredTests.length === 0 ? (
          <div className="glass-tile flex flex-col items-center justify-center rounded-3xl px-6 py-12 text-center">
            <BookOpen className="mb-3 h-6 w-6 text-white/60" />
            <p className="text-sm font-medium text-white">No tests match this filter</p>
            <button
              type="button"
              onClick={() => onOpenStudio('custom-cbt')}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/35"
            >
              <Plus className="h-3.5 w-3.5" />
              Build Custom Mock
            </button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredTests.map((test) => {
              const isCustom = test.category === 'Custom Mock' || test.category === 'PDF Parsed';
              const isResumable = activeSession?.testId === test.id;
              return (
                <article
                  key={test.id}
                  className="glass-tile flex flex-col justify-between rounded-3xl p-5 transition-colors hover:bg-white/14"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-white/65">
                        <span className="font-semibold text-amber-200">{test.category}</span>
                        <span>·</span>
                        <span>{test.subjects.join(', ')}</span>
                      </div>
                      {isCustom && (
                        <button
                          type="button"
                          onClick={() => onDeleteCustomTest(test.id)}
                          aria-label={`Delete ${test.title}`}
                          className="text-white/55 hover:text-rose-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <h3 className="mt-2 text-lg font-semibold text-white">{test.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                      {test.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/15 pt-4">
                    <div className="flex items-center gap-3 font-mono-tabular text-xs text-white/70">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {test.durationMinutes}m
                      </span>
                      <span>·</span>
                      <span>{test.questions.length} Qs</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => (isResumable ? onResumeTest() : onStartTest(test.id))}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold whitespace-nowrap transition-all ${
                        isResumable
                          ? 'bg-emerald-400/30 text-white shadow-[0_0_20px_rgba(52,211,153,0.35)] hover:bg-emerald-400/40'
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>{isResumable ? 'Resume Test' : 'Start CBT'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
