import type {
  ActiveTestSession,
  ActivityEntry,
  AppSettings,
  BookmarkedQuestionRef,
  CBTTest,
  ExamTarget,
  Flashcard,
  TestAttempt,
} from '../types';

const KEYS = {
  CUSTOM_CARDS: 'momentum_custom_cards_v2',
  CARD_BOOKMARKS: 'momentum_card_bookmarks_v2',
  QUESTION_BOOKMARKS: 'momentum_question_bookmarks_v2',
  CUSTOM_TESTS: 'momentum_custom_tests_v2',
  ACTIVE_SESSION: 'momentum_active_cbt_v2',
  ATTEMPTS: 'momentum_cbt_attempts_v2',
  ACTIVITY: 'momentum_activity_120d_v2',
  EXAM_TARGETS: 'momentum_exam_targets_v2',
  SETTINGS: 'momentum_settings_v2',
  SIDEBAR_EXPANDED: 'momentum_sidebar_expanded_v2',
  REVIEWED_CARDS: 'momentum_reviewed_v1',
};

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function seedInitialActivity(): Record<string, ActivityEntry> {
  const map: Record<string, ActivityEntry> = {};
  const now = new Date();
  for (let i = 119; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
    // Natural, believable study cadence seeded once if user has no history yet
    const wave = Math.sin(i * 0.43) + Math.cos(i * 0.19);
    const pseudo = ((i * 37 + 13) % 11) / 10;
    if (i === 0) {
      map[key] = { cardsReviewed: 18, questionsSolved: 12 };
    } else if (pseudo > 0.28 || i < 14) {
      const cards = Math.max(0, Math.round((wave + 1.8) * 9 + pseudo * 14));
      const qs = Math.max(0, Math.round((wave + 1.2) * 5 + pseudo * 10));
      if (cards + qs > 0) {
        map[key] = { cardsReviewed: cards, questionsSolved: qs };
      }
    }
  }
  return map;
}

export function defaultExamTargets(): ExamTarget[] {
  const now = new Date();
  const addDays = (days: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
  };
  return [
    { id: 'jee-main-1', label: 'JEE Main', date: addDays(33), primary: true },
    { id: 'jee-main-2', label: 'JEE Main II', date: addDays(104) },
    { id: 'jee-adv', label: 'JEE Advanced', date: addDays(152) },
  ];
}

export function defaultActiveSession(): ActiveTestSession {
  return {
    testId: 'fluids-chapter-25',
    startedAt: new Date(Date.now() - 82 * 1000).toISOString(),
    remainingSeconds: 48 * 60 + 42,
    currentIndex: 1,
    lastSavedAt: new Date().toISOString(),
    responses: {
      'fl-1': { answer: 'A', visited: true, timeSpentSeconds: 68 },
      'fl-2': { visited: true, timeSpentSeconds: 14 },
    },
  };
}

export function defaultAttempts(): TestAttempt[] {
  const d1 = new Date();
  d1.setDate(d1.getDate() - 3);
  const d2 = new Date();
  d2.setDate(d2.getDate() - 7);
  return [
    {
      id: 'att-seed-1',
      testId: 'jee-main-mini-2025',
      testTitle: 'JEE Main 2025 Pattern — Rapid PCM Mock',
      category: 'JEE Main PYP',
      completedAt: d1.toISOString(),
      totalQuestions: 9,
      correctCount: 7,
      incorrectCount: 1,
      unattemptedCount: 1,
      score: 27,
      maxScore: 36,
      accuracyPct: 88,
      timeTakenSeconds: 1380,
      results: [
        { questionId: 'jm-1', subject: 'Physics', chapter: 'Rotational Dynamics', userAnswer: 'B', correctAnswer: 'B', status: 'correct', marksDelta: 4, timeSpentSeconds: 95 },
        { questionId: 'jm-2', subject: 'Physics', chapter: 'Electrostatics', userAnswer: 'B', correctAnswer: 'A', status: 'incorrect', marksDelta: -1, timeSpentSeconds: 185 },
        { questionId: 'jm-3', subject: 'Physics', chapter: 'Modern Physics', userAnswer: '12', correctAnswer: '12', status: 'correct', marksDelta: 4, timeSpentSeconds: 110 },
        { questionId: 'jm-4', subject: 'Chemistry', chapter: 'Coordination Compounds', userAnswer: 'B', correctAnswer: 'B', status: 'correct', marksDelta: 4, timeSpentSeconds: 140 },
        { questionId: 'jm-5', subject: 'Chemistry', chapter: 'Chemical Kinetics', userAnswer: 'C', correctAnswer: 'C', status: 'correct', marksDelta: 4, timeSpentSeconds: 70 },
        { questionId: 'jm-6', subject: 'Chemistry', chapter: 'Organic Chemistry', userAnswer: 'B', correctAnswer: 'B', status: 'correct', marksDelta: 4, timeSpentSeconds: 120 },
        { questionId: 'jm-7', subject: 'Mathematics', chapter: 'Definite Integration', userAnswer: 'B', correctAnswer: 'B', status: 'correct', marksDelta: 4, timeSpentSeconds: 165 },
        { questionId: 'jm-8', subject: 'Mathematics', chapter: 'Vectors & 3D', userAnswer: 'B', correctAnswer: 'B', status: 'correct', marksDelta: 4, timeSpentSeconds: 195 },
        { questionId: 'jm-9', subject: 'Mathematics', chapter: 'Conic Sections', correctAnswer: '32', status: 'unattempted', marksDelta: 0, timeSpentSeconds: 120 },
      ],
    },
    {
      id: 'att-seed-2',
      testId: 'jee-adv-calculus-sprint',
      testTitle: 'Calculus & Differential Eq. — Rank Booster',
      category: 'JEE Advanced',
      completedAt: d2.toISOString(),
      totalQuestions: 5,
      correctCount: 3,
      incorrectCount: 2,
      unattemptedCount: 0,
      score: 10,
      maxScore: 20,
      accuracyPct: 60,
      timeTakenSeconds: 980,
      results: [
        { questionId: 'adv-1', subject: 'Mathematics', chapter: 'Limits', userAnswer: 'B', correctAnswer: 'B', status: 'correct', marksDelta: 4, timeSpentSeconds: 120 },
        { questionId: 'adv-2', subject: 'Mathematics', chapter: 'Differential Equations', userAnswer: 'C', correctAnswer: 'B', status: 'incorrect', marksDelta: -1, timeSpentSeconds: 210 },
        { questionId: 'adv-3', subject: 'Mathematics', chapter: 'Indefinite Integration', userAnswer: 'C', correctAnswer: 'C', status: 'correct', marksDelta: 4, timeSpentSeconds: 240 },
        { questionId: 'adv-4', subject: 'Mathematics', chapter: 'Applications of Derivatives', userAnswer: 'C', correctAnswer: 'A', status: 'incorrect', marksDelta: -1, timeSpentSeconds: 250 },
        { questionId: 'adv-5', subject: 'Mathematics', chapter: 'Area Under Curves', userAnswer: 'B', correctAnswer: 'B', status: 'correct', marksDelta: 4, timeSpentSeconds: 160 },
      ],
    },
  ];
}

export const DEFAULT_SETTINGS: AppSettings = {
  themeId: 'espresso',
  backdropMode: 'globe',
  backdropOpacity: 48,
  autoCollapseInCBT: true,
  zenModeDefault: false,
  positiveMarks: 4,
  negativeMarks: 1,
  showKeyboardHints: true,
};

export const storage = {
  loadCustomCards: (): Flashcard[] => loadJSON<Flashcard[]>(KEYS.CUSTOM_CARDS, []),
  saveCustomCards: (v: Flashcard[]) => saveJSON(KEYS.CUSTOM_CARDS, v),

  loadCardBookmarks: (): (string | number)[] => loadJSON<(string | number)[]>(KEYS.CARD_BOOKMARKS, [1, 2, 13]),
  saveCardBookmarks: (v: (string | number)[]) => saveJSON(KEYS.CARD_BOOKMARKS, v),

  loadQuestionBookmarks: (): BookmarkedQuestionRef[] => loadJSON<BookmarkedQuestionRef[]>(KEYS.QUESTION_BOOKMARKS, []),
  saveQuestionBookmarks: (v: BookmarkedQuestionRef[]) => saveJSON(KEYS.QUESTION_BOOKMARKS, v),

  loadCustomTests: (): CBTTest[] => loadJSON<CBTTest[]>(KEYS.CUSTOM_TESTS, []),
  saveCustomTests: (v: CBTTest[]) => saveJSON(KEYS.CUSTOM_TESTS, v),

  loadActiveSession: (): ActiveTestSession | null => {
    const raw = localStorage.getItem(KEYS.ACTIVE_SESSION);
    if (raw === null) return defaultActiveSession();
    try {
      return JSON.parse(raw) as ActiveTestSession | null;
    } catch {
      return null;
    }
  },
  saveActiveSession: (v: ActiveTestSession | null) => saveJSON(KEYS.ACTIVE_SESSION, v),

  loadAttempts: (): TestAttempt[] => {
    const existing = loadJSON<TestAttempt[] | null>(KEYS.ATTEMPTS, null);
    if (existing === null) return defaultAttempts();
    return existing;
  },
  saveAttempts: (v: TestAttempt[]) => saveJSON(KEYS.ATTEMPTS, v),

  loadActivity: (): Record<string, ActivityEntry> => {
    const existing = loadJSON<Record<string, ActivityEntry> | null>(KEYS.ACTIVITY, null);
    if (existing === null) return seedInitialActivity();
    return existing;
  },
  saveActivity: (v: Record<string, ActivityEntry>) => saveJSON(KEYS.ACTIVITY, v),

  loadExamTargets: (): ExamTarget[] => loadJSON<ExamTarget[]>(KEYS.EXAM_TARGETS, defaultExamTargets()),
  saveExamTargets: (v: ExamTarget[]) => saveJSON(KEYS.EXAM_TARGETS, v),

  loadSettings: (): AppSettings => ({ ...DEFAULT_SETTINGS, ...loadJSON<Partial<AppSettings>>(KEYS.SETTINGS, {}) }),
  saveSettings: (v: AppSettings) => saveJSON(KEYS.SETTINGS, v),

  loadSidebarExpanded: (): boolean => loadJSON<boolean>(KEYS.SIDEBAR_EXPANDED, true),
  saveSidebarExpanded: (v: boolean) => saveJSON(KEYS.SIDEBAR_EXPANDED, v),

  loadReviewedIds: (): (string | number)[] => loadJSON<(string | number)[]>(KEYS.REVIEWED_CARDS, [1, 2]),
  saveReviewedIds: (v: (string | number)[]) => saveJSON(KEYS.REVIEWED_CARDS, v),

  clearAll: () => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  },
};

export function daysUntil(dateStr: string): number {
  const target = new Date(`${dateStr}T00:00:00`);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

export function formatTimer(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${hrs}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
  }
  return `${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
