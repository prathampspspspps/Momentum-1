export type SubjectFilter =
  | 'All Subjects'
  | 'Mathematics'
  | 'Physics'
  | 'Chemistry'
  | 'High-Frequency';

export type AppView =
  | 'dashboard'
  | 'cards'
  | 'bookmarks'
  | 'analytics'
  | 'wallpapers'
  | 'settings'
  | 'testPlayer';

export type StudioTab = 'pdf-cbt' | 'custom-cbt' | 'ai-cards';

export type BackdropMode = 'globe' | 'ribbon' | 'off';

export interface Flashcard {
  id: number | string;
  subject: string;
  chapter: string;
  yieldLabel: string;
  title: string;
  subtitle: string;
  formula: string;
  variables: string[];
  diagram?: string;
  testedYears: string;
  difficulty: string;
  trick: string;
  deriv: string[];
  trap: string;
  isCustom?: boolean;
}

export interface CBTOption {
  key: string;
  text: string;
}

export interface CBTQuestion {
  id: string;
  subject: 'Physics' | 'Chemistry' | 'Mathematics';
  chapter: string;
  type: 'mcq' | 'numerical';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  marksPositive: number;
  marksNegative: number;
  stem: string;
  options: CBTOption[];
  correctOption?: string;
  correctNumerical?: string;
  solution: string;
  shortcutTip?: string;
  trap?: string;
  keyFormula?: string;
}

export interface CBTTest {
  id: string;
  title: string;
  category: 'JEE Main PYP' | 'JEE Advanced' | 'Chapter Test' | 'PDF Parsed' | 'Custom Mock';
  description: string;
  subjects: string[];
  durationMinutes: number;
  markingScheme: string;
  sourceLabel: string;
  createdAt?: string;
  questions: CBTQuestion[];
}

export type QuestionVisitStatus =
  | 'not_visited'
  | 'not_answered'
  | 'answered'
  | 'marked'
  | 'answered_marked';

export interface QuestionResponse {
  answer?: string;
  marked?: boolean;
  visited?: boolean;
  timeSpentSeconds: number;
}

export interface ActiveTestSession {
  testId: string;
  startedAt: string;
  remainingSeconds: number;
  currentIndex: number;
  responses: Record<string, QuestionResponse>;
  lastSavedAt: string;
}

export interface TestAttemptQuestionResult {
  questionId: string;
  subject: 'Physics' | 'Chemistry' | 'Mathematics';
  chapter: string;
  userAnswer?: string;
  correctAnswer: string;
  status: 'correct' | 'incorrect' | 'unattempted';
  marksDelta: number;
  timeSpentSeconds: number;
}

export interface TestAttempt {
  id: string;
  testId: string;
  testTitle: string;
  category: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  score: number;
  maxScore: number;
  accuracyPct: number;
  timeTakenSeconds: number;
  results: TestAttemptQuestionResult[];
}

export interface ExamTarget {
  id: string;
  label: string;
  date: string; // YYYY-MM-DD
  primary?: boolean;
}

export interface BookmarkedQuestionRef {
  testId: string;
  testTitle: string;
  question: CBTQuestion;
  savedAt: string;
}

export interface ActivityEntry {
  cardsReviewed: number;
  questionsSolved: number;
}

export interface AppSettings {
  themeId: string;
  backdropMode: BackdropMode;
  backdropOpacity: number;
  autoCollapseInCBT: boolean;
  zenModeDefault: boolean;
  positiveMarks: number;
  negativeMarks: number;
  showKeyboardHints: boolean;
}

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  isLight?: boolean;
  vars: {
    bgCanvas: string;
    bgCard: string;
    bgSubtle: string;
    bgDock: string;
    borderHairline: string;
    borderGlass: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    accent: string;
    accentBright: string;
    accentInk: string;
  };
}
