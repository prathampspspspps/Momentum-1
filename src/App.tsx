import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Flame,
  Image as ImageIcon,
  Layers,
  Menu,
  Plus,
  Search,
  Target,
} from 'lucide-react';
import { BASE_CARDS } from './data/baseCards';
import { SAMPLE_TESTS } from './data/sampleTests';
import type {
  ActiveTestSession,
  ActivityEntry,
  AppSettings,
  AppView,
  BookmarkedQuestionRef,
  CBTQuestion,
  CBTTest,
  ExamTarget,
  Flashcard,
  StudioTab,
  SubjectFilter,
  TestAttempt,
} from './types';
import { daysUntil, storage, todayISO } from './utils/storage';
import { WallpaperProvider, useWallpaper } from './context/WallpaperContext';
import { FloatingGlassSidebar } from './components/FloatingGlassSidebar';
import { FlashcardStage } from './components/FlashcardStage';
import { CBTDashboard } from './components/CBTDashboard';
import { NTAPlayer } from './components/NTAPlayer';
import { AnalyticsView } from './components/AnalyticsView';
import { BookmarksView } from './components/BookmarksView';
import { SettingsView } from './components/SettingsView';
import { StudioModal } from './components/StudioModal';
import { CommandPalette } from './components/CommandPalette';
import { CountdownModal } from './components/CountdownModal';
import { WallpaperPopover, WallpapersView } from './components/WallpaperPicker';

const SUBJECT_FILTERS: SubjectFilter[] = [
  'All Subjects',
  'Physics',
  'Chemistry',
  'Mathematics',
  'High-Frequency',
];

const MomentumShell: React.FC = () => {
  const { activeWallpaper } = useWallpaper();

  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(() =>
    storage.loadSidebarExpanded()
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [zenMode, setZenMode] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('All Subjects');

  // Modals & Popovers
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<StudioTab>('pdf-cbt');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [countdownOpen, setCountdownOpen] = useState(false);
  const [wpPopoverOpen, setWpPopoverOpen] = useState(false);

  // Persisted State
  const [customCards, setCustomCards] = useState<Flashcard[]>(() => storage.loadCustomCards());
  const [cardBookmarks, setCardBookmarks] = useState<(string | number)[]>(() =>
    storage.loadCardBookmarks()
  );
  const [questionBookmarks, setQuestionBookmarks] = useState<BookmarkedQuestionRef[]>(() =>
    storage.loadQuestionBookmarks()
  );
  const [reviewedIds, setReviewedIds] = useState<(string | number)[]>(() =>
    storage.loadReviewedIds()
  );
  const [customTests, setCustomTests] = useState<CBTTest[]>(() => storage.loadCustomTests());
  const [activeSession, setActiveSession] = useState<ActiveTestSession | null>(() =>
    storage.loadActiveSession()
  );
  const [attempts, setAttempts] = useState<TestAttempt[]>(() => storage.loadAttempts());
  const [activity, setActivity] = useState<Record<string, ActivityEntry>>(() =>
    storage.loadActivity()
  );
  const [examTargets, setExamTargets] = useState<ExamTarget[]>(() => storage.loadExamTargets());
  const [settings, setSettings] = useState<AppSettings>(() => storage.loadSettings());

  const [selectedCardId, setSelectedCardId] = useState<string | number | null>(null);
  const [selectedAttemptId, setSelectedAttemptId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.clearTimeout((window as unknown as { __momToast?: number }).__momToast);
    (window as unknown as { __momToast?: number }).__momToast = window.setTimeout(
      () => setToast(null),
      2600
    );
  };

  useEffect(() => storage.saveSettings(settings), [settings]);
  useEffect(() => storage.saveSidebarExpanded(sidebarExpanded), [sidebarExpanded]);
  useEffect(() => storage.saveCustomCards(customCards), [customCards]);
  useEffect(() => storage.saveCardBookmarks(cardBookmarks), [cardBookmarks]);
  useEffect(() => storage.saveQuestionBookmarks(questionBookmarks), [questionBookmarks]);
  useEffect(() => storage.saveReviewedIds(reviewedIds), [reviewedIds]);
  useEffect(() => storage.saveCustomTests(customTests), [customTests]);
  useEffect(() => storage.saveActiveSession(activeSession), [activeSession]);
  useEffect(() => storage.saveAttempts(attempts), [attempts]);
  useEffect(() => storage.saveActivity(activity), [activity]);
  useEffect(() => storage.saveExamTargets(examTargets), [examTargets]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allCards = useMemo(() => [...customCards, ...BASE_CARDS], [customCards]);
  const allTests = useMemo(() => [...customTests, ...SAMPLE_TESTS], [customTests]);

  const filteredCards = useMemo(() => {
    if (subjectFilter === 'All Subjects') return allCards;
    if (subjectFilter === 'High-Frequency') {
      return allCards.filter(
        (c) =>
          c.yieldLabel.toLowerCase().includes('high') ||
          c.testedYears.includes('2024') ||
          c.testedYears.includes('2025')
      );
    }
    return allCards.filter((c) => c.subject === subjectFilter);
  }, [allCards, subjectFilter]);

  const primaryTarget = useMemo(
    () => examTargets.find((t) => t.primary) || examTargets[0],
    [examTargets]
  );
  const countdownDays = primaryTarget ? daysUntil(primaryTarget.date) : 33;

  const avgAccuracy = useMemo(() => {
    if (attempts.length === 0) return 0;
    return Math.round(attempts.reduce((s, a) => s + a.accuracyPct, 0) / attempts.length);
  }, [attempts]);

  const currentStreak = useMemo(() => {
    let streak = 0;
    const now = new Date();
    for (let i = 0; i < 120; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate()
      ).padStart(2, '0')}`;
      const e = activity[key];
      if (e && e.cardsReviewed + e.questionsSolved > 0) streak++;
      else break;
    }
    return streak;
  }, [activity]);

  const logActivity = (cardsDelta = 0, qsDelta = 0) => {
    const key = todayISO();
    setActivity((prev) => {
      const cur = prev[key] || { cardsReviewed: 0, questionsSolved: 0 };
      return {
        ...prev,
        [key]: {
          cardsReviewed: cur.cardsReviewed + cardsDelta,
          questionsSolved: cur.questionsSolved + qsDelta,
        },
      };
    });
  };

  const handleToggleCardBookmark = (id: string | number) => {
    setCardBookmarks((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from bookmarks' : 'Saved to Bookmarks');
      return exists ? prev.filter((x) => x !== id) : [id, ...prev];
    });
  };

  const handleMarkReviewed = (id: string | number) => {
    setReviewedIds((prev) => {
      if (prev.includes(id)) return prev;
      logActivity(1, 0);
      return [...prev, id];
    });
  };

  const handleToggleQuestionBookmark = (test: CBTTest, q: CBTQuestion) => {
    setQuestionBookmarks((prev) => {
      const exists = prev.some((b) => b.question.id === q.id);
      showToast(exists ? 'Question bookmark removed' : 'Question bookmarked');
      if (exists) return prev.filter((b) => b.question.id !== q.id);
      return [
        { testId: test.id, testTitle: test.title, question: q, savedAt: new Date().toISOString() },
        ...prev,
      ];
    });
  };

  const handleSaveMistakeAsCard = (q: CBTQuestion, testTitle: string) => {
    const cardId = `mistake_${q.id}`;
    if (customCards.some((c) => c.id === cardId)) {
      showToast('Already saved in your Revision Deck');
      return;
    }
    const newCard: Flashcard = {
      id: cardId,
      subject: q.subject,
      chapter: q.chapter,
      yieldLabel: 'From CBT Mistake • Review',
      title: `${q.chapter} — Key Concept`,
      subtitle: q.stem.length > 160 ? `${q.stem.slice(0, 160)}...` : q.stem,
      formula: q.keyFormula || `\\text{Answer: } ${q.type === 'numerical' ? q.correctNumerical : q.correctOption}`,
      variables: [`Source: ${testTitle}`, `Difficulty: ${q.difficulty}`],
      diagram:
        q.subject === 'Physics'
          ? 'rolling_incline'
          : q.subject === 'Chemistry'
            ? 'chem_kinetics'
            : 'definite_integral',
      testedYears: 'Mistake Log',
      difficulty: q.difficulty,
      trick: q.shortcutTip || q.solution.slice(0, 180),
      deriv: [q.solution],
      trap: q.trap || 'Double-check units and sign conventions before locking an option.',
      isCustom: true,
    };
    setCustomCards((prev) => [newCard, ...prev]);
    setCardBookmarks((prev) => (prev.includes(cardId) ? prev : [cardId, ...prev]));
    logActivity(1, 0);
    showToast('Saved mistake as a Revision Card');
  };

  const savedMistakeIds = useMemo(
    () =>
      customCards
        .filter((c) => String(c.id).startsWith('mistake_'))
        .map((c) => String(c.id).replace(/^mistake_/, '')),
    [customCards]
  );

  const launchTestPlayer = (testId: string, resetSession = false) => {
    const targetTest = allTests.find((t) => t.id === testId);
    if (!targetTest) return;
    if (resetSession || !activeSession || activeSession.testId !== testId) {
      setActiveSession({
        testId: targetTest.id,
        startedAt: new Date().toISOString(),
        remainingSeconds: targetTest.durationMinutes * 60,
        currentIndex: 0,
        lastSavedAt: new Date().toISOString(),
        responses: { [targetTest.questions[0].id]: { visited: true, timeSpentSeconds: 0 } },
      });
    }
    if (settings.autoCollapseInCBT) setSidebarExpanded(false);
    setZenMode(settings.zenModeDefault);
    setActiveView('testPlayer');
  };

  const handleSubmitAttempt = (attempt: TestAttempt) => {
    setAttempts((prev) => [attempt, ...prev]);
    setActiveSession(null);
    setZenMode(false);
    logActivity(0, attempt.correctCount + attempt.incorrectCount);
    setSelectedAttemptId(attempt.id);
    setActiveView('analytics');
    showToast(`Submitted · Scored ${attempt.score}/${attempt.maxScore}`);
  };

  const handleNavigate = (view: AppView) => {
    if (view !== 'testPlayer') setZenMode(false);
    if (view === 'analytics') setSelectedAttemptId(null);
    setActiveView(view);
  };

  const handleOpenStudio = (tab: StudioTab) => {
    setStudioTab(tab);
    setStudioOpen(true);
  };

  const handleTestCreated = (test: CBTTest, launchImmediately: boolean) => {
    setCustomTests((prev) => [test, ...prev]);
    showToast(`Created "${test.title}" (${test.questions.length} Qs)`);
    if (launchImmediately) {
      setActiveSession({
        testId: test.id,
        startedAt: new Date().toISOString(),
        remainingSeconds: test.durationMinutes * 60,
        currentIndex: 0,
        lastSavedAt: new Date().toISOString(),
        responses: { [test.questions[0].id]: { visited: true, timeSpentSeconds: 0 } },
      });
      if (settings.autoCollapseInCBT) setSidebarExpanded(false);
      setZenMode(settings.zenModeDefault);
      setActiveView('testPlayer');
    } else {
      setActiveView('dashboard');
    }
  };

  const handleCardsCreated = (cards: Flashcard[]) => {
    setCustomCards((prev) => [...cards, ...prev]);
    if (cards.length > 0) {
      setSelectedCardId(cards[0].id);
      setSubjectFilter('All Subjects');
      setActiveView('cards');
      logActivity(cards.length, 0);
      showToast(`Added ${cards.length} AI flashcards`);
    }
  };

  const handleResetAllData = () => {
    storage.clearAll();
    setCustomCards([]);
    setCardBookmarks([1, 2, 13]);
    setQuestionBookmarks([]);
    setCustomTests([]);
    setActiveSession(null);
    setAttempts([]);
    setActivity({});
    setReviewedIds([]);
    setExamTargets(storage.loadExamTargets());
    showToast('Local study data reset');
  };

  const activeTestObj = activeSession
    ? allTests.find((t) => t.id === activeSession.testId) || null
    : null;
  const isPlayerActive = activeView === 'testPlayer' && Boolean(activeTestObj && activeSession);

  const desktopOffsetClass =
    isPlayerActive && zenMode
      ? 'lg:pl-6'
      : sidebarExpanded
        ? 'lg:pl-[254px]'
        : 'lg:pl-[96px]';

  return (
    <div className="relative min-h-screen text-white">
      {/* 1. Dynamic Full-Screen Wallpaper Layer */}
      <div
        className="fixed inset-0 -z-20 bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url("${activeWallpaper.url}")` }}
        aria-hidden="true"
      />
      {/* Subtle Dark Vignette Overlay for Crisp White Text Legibility */}
      <div
        className="fixed inset-0 -z-10 bg-black/25"
        style={{
          background:
            'radial-gradient(circle at 55% 30%, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.42) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Left Translucent Glass Sidebar Rail */}
      <FloatingGlassSidebar
        expanded={sidebarExpanded}
        onToggleExpanded={() => setSidebarExpanded((v) => !v)}
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenStudio={handleOpenStudio}
        onOpenCountdown={() => setCountdownOpen(true)}
        countdownLabel={primaryTarget?.label || 'JEE Main'}
        countdownDays={countdownDays}
        hasActiveTest={Boolean(activeSession && activeTestObj)}
        bookmarkCount={cardBookmarks.length + questionBookmarks.length}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        zenHidden={isPlayerActive && zenMode}
      />

      {/* Main Content Shell */}
      <div
        className={`relative z-10 flex min-h-screen flex-col transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${desktopOffsetClass} lg:pr-6`}
      >
        {/* Top Glass Header with Underlined Subject Tabs */}
        {!isPlayerActive && (
          <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 px-4 pt-3 pb-0 backdrop-blur-md lg:px-2">
            <div className="flex min-w-0 items-center gap-3 overflow-x-auto">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="mb-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-white lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>

              <nav className="flex items-center gap-6" aria-label="Subject filter tabs">
                {SUBJECT_FILTERS.map((filter) => {
                  const active = subjectFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setSubjectFilter(filter)}
                      className={`relative pb-3 text-[13.5px] whitespace-nowrap transition-colors ${
                        active ? 'font-semibold text-white' : 'font-medium text-white/65 hover:text-white'
                      }`}
                    >
                      {filter}
                      {active && (
                        <motion.span
                          layoutId="subject-tab-underline"
                          className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.75)]"
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Top-right compact glass action buttons + Wallpaper Picker */}
            <div className="relative flex shrink-0 items-center gap-2 pb-2.5">
              <button
                type="button"
                onClick={() => handleOpenStudio('pdf-cbt')}
                title="New CBT / PDF"
                aria-label="New CBT / PDF"
                className="flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Plus className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                title="Quick Search (⌘K)"
                aria-label="Quick Search"
                className="flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Search className="h-[17px] w-[17px]" />
              </button>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setWpPopoverOpen((v) => !v)}
                  title="Change Wallpaper"
                  aria-label="Change Wallpaper"
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                    wpPopoverOpen ? 'bg-white/25 text-white' : 'text-white/85 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <ImageIcon className="h-[17px] w-[17px]" />
                </button>
                <WallpaperPopover
                  open={wpPopoverOpen}
                  onClose={() => setWpPopoverOpen(false)}
                  onOpenFullGallery={() => handleNavigate('wallpapers')}
                />
              </div>
            </div>
          </header>
        )}

        {/* Hairline Divider under header */}
        {!isPlayerActive && <div className="mx-4 border-b border-white/12 lg:mx-2" />}

        {/* Floating Status Sensor Pills Row (mirrors Home Assistant top chips) */}
        {!isPlayerActive && (activeView === 'dashboard' || activeView === 'cards') && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 px-4 pt-5 pb-4">
            <div className="glass-pill flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs">
              <Flame className="h-3.5 w-3.5 text-amber-300" />
              <span className="text-white/70">Streak</span>
              <span className="font-mono-tabular font-semibold text-white">{currentStreak} Days</span>
            </div>

            <button
              type="button"
              onClick={() => setCountdownOpen(true)}
              className="glass-pill flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs transition-colors hover:bg-white/20"
            >
              <Clock className="h-3.5 w-3.5 text-emerald-300" />
              <span className="text-white/70">{primaryTarget?.label || 'JEE Main'}</span>
              <span className="font-mono-tabular font-semibold text-white">{countdownDays}d left</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('analytics')}
              className="glass-pill flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs transition-colors hover:bg-white/20"
            >
              <Target className="h-3.5 w-3.5 text-sky-300" />
              <span className="text-white/70">Accuracy</span>
              <span className="font-mono-tabular font-semibold text-white">{avgAccuracy}%</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('cards')}
              className="glass-pill flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs transition-colors hover:bg-white/20"
            >
              <Layers className="h-3.5 w-3.5 text-violet-300" />
              <span className="font-mono-tabular font-semibold text-white">{allCards.length} Cards</span>
            </button>
          </div>
        )}

        {/* Active View Content */}
        <main className={`flex-1 px-4 lg:px-2 ${isPlayerActive ? 'pt-4' : activeView === 'dashboard' || activeView === 'cards' ? 'pt-1' : 'pt-6'}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={isPlayerActive ? `player-${activeTestObj?.id}` : activeView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeView === 'dashboard' && (
                <CBTDashboard
                  tests={allTests}
                  activeSession={activeSession}
                  activity={activity}
                  attempts={attempts}
                  subjectFilter={subjectFilter}
                  totalCardsCount={allCards.length}
                  reviewedCardsCount={reviewedIds.length}
                  examTarget={primaryTarget}
                  onOpenCountdown={() => setCountdownOpen(true)}
                  onStartTest={(id) => launchTestPlayer(id, true)}
                  onResumeTest={() => {
                    if (activeSession) launchTestPlayer(activeSession.testId, false);
                  }}
                  onDiscardSession={() => {
                    setActiveSession(null);
                    showToast('Active test session discarded');
                  }}
                  onDeleteCustomTest={(id) => {
                    setCustomTests((prev) => prev.filter((t) => t.id !== id));
                    if (activeSession?.testId === id) setActiveSession(null);
                    showToast('Removed custom test');
                  }}
                  onOpenStudio={handleOpenStudio}
                  onGoToCards={() => handleNavigate('cards')}
                  onGoToAnalytics={() => handleNavigate('analytics')}
                />
              )}

              {activeView === 'cards' && (
                <FlashcardStage
                  cards={filteredCards}
                  allCards={allCards}
                  activeFilter={subjectFilter}
                  selectedCardId={selectedCardId}
                  onSelectCardId={setSelectedCardId}
                  bookmarkedIds={cardBookmarks}
                  onToggleBookmark={handleToggleCardBookmark}
                  onMarkReviewed={handleMarkReviewed}
                  reviewedIds={reviewedIds}
                  onOpenAiCards={() => handleOpenStudio('ai-cards')}
                  showKeyboardHints={settings.showKeyboardHints}
                />
              )}

              {activeView === 'bookmarks' && (
                <BookmarksView
                  cards={allCards}
                  cardBookmarkIds={cardBookmarks}
                  questionBookmarks={questionBookmarks}
                  subjectFilter={subjectFilter}
                  onJumpToCard={(id) => {
                    setSelectedCardId(id);
                    setSubjectFilter('All Subjects');
                    setActiveView('cards');
                  }}
                  onToggleCardBookmark={handleToggleCardBookmark}
                  onRemoveQuestionBookmark={(qid) =>
                    setQuestionBookmarks((prev) => prev.filter((b) => b.question.id !== qid))
                  }
                  onSaveQuestionAsCard={handleSaveMistakeAsCard}
                />
              )}

              {activeView === 'analytics' && (
                <AnalyticsView
                  attempts={attempts}
                  tests={allTests}
                  selectedAttemptId={selectedAttemptId}
                  onSelectAttemptId={setSelectedAttemptId}
                  onSaveMistakeAsCard={handleSaveMistakeAsCard}
                  savedMistakeIds={savedMistakeIds}
                  onStartDashboard={() => setActiveView('dashboard')}
                />
              )}

              {activeView === 'wallpapers' && <WallpapersView />}

              {activeView === 'settings' && (
                <SettingsView
                  settings={settings}
                  onUpdate={setSettings}
                  onResetAllData={handleResetAllData}
                  onOpenWallpapers={() => handleNavigate('wallpapers')}
                />
              )}

              {isPlayerActive && activeTestObj && activeSession && (
                <NTAPlayer
                  test={activeTestObj}
                  session={activeSession}
                  onUpdateSession={setActiveSession}
                  onExit={() => {
                    setZenMode(false);
                    setActiveView('dashboard');
                  }}
                  onSubmitAttempt={handleSubmitAttempt}
                  bookmarkedQuestionIds={questionBookmarks.map((b) => b.question.id)}
                  onToggleQuestionBookmark={handleToggleQuestionBookmark}
                  zenMode={zenMode}
                  onToggleZenMode={() => setZenMode((z) => !z)}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Modals */}
      <StudioModal
        open={studioOpen}
        initialTab={studioTab}
        onClose={() => setStudioOpen(false)}
        onTestCreated={handleTestCreated}
        onCardsCreated={handleCardsCreated}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        cards={allCards}
        tests={allTests}
        onNavigate={handleNavigate}
        onOpenStudio={handleOpenStudio}
        onJumpToCard={(id) => {
          setSelectedCardId(id);
          setSubjectFilter('All Subjects');
          setActiveView('cards');
        }}
        onStartTest={(id) => launchTestPlayer(id, true)}
      />

      <CountdownModal
        open={countdownOpen}
        onClose={() => setCountdownOpen(false)}
        targets={examTargets}
        onChangeTargets={setExamTargets}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 whitespace-nowrap rounded-full border border-white/25 bg-slate-950/75 px-4 py-2 text-xs font-semibold text-white shadow-[0_14px_34px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const App: React.FC = () => (
  <WallpaperProvider>
    <MomentumShell />
  </WallpaperProvider>
);

export default App;
