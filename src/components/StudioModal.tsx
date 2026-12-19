import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  FileText,
  Layers,
  Loader2,
  SlidersHorizontal,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import type { CBTTest, Flashcard, StudioTab } from '../types';

interface StudioModalProps {
  open: boolean;
  initialTab: StudioTab;
  onClose: () => void;
  onTestCreated: (test: CBTTest, launchImmediately: boolean) => void;
  onCardsCreated: (cards: Flashcard[]) => void;
}

interface UploadedFile {
  name: string;
  mimeType: string;
  sizeBytes: number;
  dataBase64: string;
}

const CHAPTER_SUGGESTIONS: Record<string, string[]> = {
  Physics: [
    'Rotational Dynamics',
    'Electrostatics & Gauss Law',
    'Current Electricity',
    'Mechanical Properties of Fluids',
    'Ray & Wave Optics',
    'Modern Physics',
  ],
  Chemistry: [
    'Chemical Kinetics',
    'Coordination Compounds',
    'Electrochemistry',
    'Aldehydes & Ketones',
    'Thermodynamics',
    'Chemical Bonding',
  ],
  Mathematics: [
    'Definite Integration',
    'Differential Equations',
    'Conic Sections',
    'Vectors & 3D Geometry',
    'Matrices & Determinants',
    'Probability',
  ],
  Mixed: ['High-Yield Full Syllabus', 'Mechanics + Calculus', 'Physical Chemistry + Electrostatics'],
};

async function readStreamResponse<T>(
  res: Response,
  onProgress: (message: string, pct: number) => void
): Promise<T> {
  const contentType = res.headers.get('content-type') || '';
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data?.error || `Request failed (HTTP ${res.status})`);
  }

  if (contentType.includes('text/event-stream') && res.body) {
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let finalPayload: T | null = null;
    let pct = 16;

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const blocks = buffer.split('\n\n');
      buffer = blocks.pop() || '';

      for (const block of blocks) {
        const line = block.split('\n').find((l) => l.startsWith('data:'));
        if (!line) continue;
        const evt = JSON.parse(line.slice(5).trim());
        if (evt.type === 'stage') {
          pct = Math.max(pct, evt.step === 1 ? 24 : evt.step === 2 ? 40 : evt.step === 4 ? 92 : 30);
          onProgress(evt.message || 'Processing...', pct);
        } else if (evt.type === 'progress') {
          const ratio = Math.min(1, (evt.cardsFound || 0) / Math.max(1, evt.targetCount || 5));
          pct = Math.max(pct, Math.round(42 + ratio * 48));
          onProgress(evt.message || 'Drafting...', pct);
        } else if (evt.type === 'done') {
          onProgress('Complete!', 100);
          finalPayload = evt as T;
        } else if (evt.type === 'error') {
          throw new Error(evt.error || 'Generation failed.');
        }
      }
    }

    if (!finalPayload) throw new Error('Stream ended before returning generated output.');
    return finalPayload;
  }

  return (await res.json()) as T;
}

export const StudioModal: React.FC<StudioModalProps> = ({
  open,
  initialTab,
  onClose,
  onTestCreated,
  onCardsCreated,
}) => {
  const [tab, setTab] = useState<StudioTab>(initialTab);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Sync tab when modal opens from a specific sidebar shortcut
  React.useEffect(() => {
    if (open) {
      setTab(initialTab);
      setErrorMsg('');
    }
  }, [open, initialTab]);

  // Shared upload & status state
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [notesText, setNotesText] = useState('');
  const [loading, setLoading] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [progressPct, setProgressPct] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  // PDF-to-CBT state
  const [pdfTitle, setPdfTitle] = useState('');
  const [pdfSubject, setPdfSubject] = useState('Auto');
  const [pdfCount, setPdfCount] = useState(10);
  const [pdfDuration, setPdfDuration] = useState(25);

  // Custom CBT state
  const [customSubject, setCustomSubject] = useState('Physics');
  const [customChapter, setCustomChapter] = useState('Electrostatics & Gauss Law');
  const [customDifficulty, setCustomDifficulty] = useState('JEE Main');
  const [customCount, setCustomCount] = useState(8);
  const [customDuration, setCustomDuration] = useState(20);
  const [includeNumerical, setIncludeNumerical] = useState(true);

  // AI Cards state
  const [cardMode, setCardMode] = useState<'topic' | 'notes'>('topic');
  const [cardSubject, setCardSubject] = useState('Physics');
  const [cardChapter, setCardChapter] = useState('');
  const [cardCount, setCardCount] = useState(4);

  const handleFileChange = (file?: File | null) => {
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      setErrorMsg('Please select a file smaller than 15 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedFile({
        name: file.name,
        mimeType: file.type || 'application/octet-stream',
        sizeBytes: file.size,
        dataBase64: String(reader.result || ''),
      });
      setErrorMsg('');
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (tab === 'pdf-cbt' && !uploadedFile && !notesText.trim()) {
      setErrorMsg('Please upload a question paper PDF/image or paste question text.');
      return;
    }
    if (tab === 'ai-cards' && cardMode === 'topic' && !cardChapter.trim()) {
      setErrorMsg('Please enter a chapter or topic name.');
      return;
    }
    if (tab === 'ai-cards' && cardMode === 'notes' && !uploadedFile && !notesText.trim()) {
      setErrorMsg('Please upload study notes or paste text to turn into flashcards.');
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setProgressPct(10);
    setProgressMsg('Preparing request...');

    try {
      if (tab === 'pdf-cbt') {
        const res = await fetch('/api/cbt/generate-from-pdf', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
          body: JSON.stringify({
            file: uploadedFile,
            notesText,
            title: pdfTitle.trim(),
            subject: pdfSubject,
            count: pdfCount,
            durationMinutes: pdfDuration,
            stream: true,
          }),
          signal: controller.signal,
        });
        const data = await readStreamResponse<{ test: CBTTest }>(res, (msg, pct) => {
          setProgressMsg(msg);
          setProgressPct(pct);
        });
        onTestCreated(data.test, true);
        onClose();
      } else if (tab === 'custom-cbt') {
        const res = await fetch('/api/cbt/generate-custom', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
          body: JSON.stringify({
            subject: customSubject,
            chapter: customChapter.trim(),
            difficulty: customDifficulty,
            count: customCount,
            durationMinutes: customDuration,
            includeNumerical,
            stream: true,
          }),
          signal: controller.signal,
        });
        const data = await readStreamResponse<{ test: CBTTest }>(res, (msg, pct) => {
          setProgressMsg(msg);
          setProgressPct(pct);
        });
        onTestCreated(data.test, true);
        onClose();
      } else {
        const endpoint =
          cardMode === 'notes' ? '/api/cards/generate-from-notes' : '/api/cards/generate-topic';
        const payload =
          cardMode === 'notes'
            ? { subject: cardSubject, count: cardCount, notesText, file: uploadedFile, stream: true }
            : { subject: cardSubject, chapter: cardChapter.trim(), count: cardCount, stream: true };

        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        const data = await readStreamResponse<{ cards: Omit<Flashcard, 'id'>[] }>(res, (msg, pct) => {
          setProgressMsg(msg);
          setProgressPct(pct);
        });
        const stamped: Flashcard[] = (data.cards || []).map((c, idx) => ({
          ...c,
          id: `ai_${Date.now()}_${idx}`,
          isCustom: true,
        }));
        onCardsCreated(stamped);
        onClose();
      }
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return;
      setErrorMsg((err as Error)?.message || 'Something went wrong while generating.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="New CBT / PDF Studio"
            className="flex max-h-[88vh] w-full max-w-[600px] flex-col rounded-3xl border border-white/20 bg-slate-950/75 shadow-[0_32px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-4">
              <div>
                <h2 className="font-display text-xl font-medium text-[var(--text-primary)]">
                  Momentum Test &amp; Card Studio
                </h2>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  Parse question paper PDFs, build custom CBT mocks, or generate AI flashcards.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  abortRef.current?.abort();
                  onClose();
                }}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-white/5 hover:text-[var(--text-primary)]"
                aria-label="Close studio"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tab Selector */}
            <div className="px-6 pt-4">
              <div className="grid grid-cols-3 gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1">
                {(
                  [
                    { id: 'pdf-cbt', label: 'PDF to CBT', icon: FileText },
                    { id: 'custom-cbt', label: 'Custom CBT', icon: SlidersHorizontal },
                    { id: 'ai-cards', label: 'AI Cards', icon: Layers },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTab(item.id);
                        setErrorMsg('');
                      }}
                      className={`flex h-9 items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Form Body */}
            <form onSubmit={handleGenerate} className="flex flex-1 flex-col gap-4 overflow-y-auto px-6 py-5">
              {tab === 'pdf-cbt' && (
                <>
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleFileChange(e.dataTransfer.files?.[0]);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--accent-border)] bg-[var(--bg-canvas)]/60 px-4 py-6 text-center transition-colors hover:bg-[var(--accent-soft)]"
                  >
                    <Upload className="mb-2 h-6 w-6 text-[var(--accent-bright)]" />
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      {uploadedFile ? uploadedFile.name : 'Drop a question paper PDF or photo'}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {uploadedFile
                        ? `${Math.round(uploadedFile.sizeBytes / 1024)} KB · Click to replace`
                        : 'Supports PDF, PNG, JPG, or TXT up to 15 MB'}
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.txt,.md,image/*"
                      onChange={(e) => handleFileChange(e.target.files?.[0])}
                      className="hidden"
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                        Test title (optional)
                      </label>
                      <input
                        value={pdfTitle}
                        onChange={(e) => setPdfTitle(e.target.value)}
                        placeholder="e.g. JEE Main Shift 2 Paper"
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                        Subject hint
                      </label>
                      <select
                        value={pdfSubject}
                        onChange={(e) => setPdfSubject(e.target.value)}
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                      >
                        <option value="Auto">Auto-detect PCM</option>
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Mathematics">Mathematics</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                        Max questions
                      </label>
                      <input
                        type="number"
                        min={3}
                        max={25}
                        value={pdfCount}
                        onChange={(e) => setPdfCount(Number(e.target.value))}
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 font-mono-tabular text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                        Duration (minutes)
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={180}
                        value={pdfDuration}
                        onChange={(e) => setPdfDuration(Number(e.target.value))}
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 font-mono-tabular text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                      Or paste question text / instructions
                    </label>
                    <textarea
                      rows={3}
                      value={notesText}
                      onChange={(e) => setNotesText(e.target.value)}
                      placeholder="Paste raw MCQs or tell Gemini which section to focus on..."
                      className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </>
              )}

              {tab === 'custom-cbt' && (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                        Subject
                      </label>
                      <select
                        value={customSubject}
                        onChange={(e) => {
                          const s = e.target.value;
                          setCustomSubject(s);
                          setCustomChapter(CHAPTER_SUGGESTIONS[s]?.[0] || '');
                        }}
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                      >
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Mathematics">Mathematics</option>
                        <option value="Mixed">Mixed PCM</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                        Difficulty
                      </label>
                      <select
                        value={customDifficulty}
                        onChange={(e) => setCustomDifficulty(e.target.value)}
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                      >
                        <option value="Easy-Medium">Foundation (Easy-Medium)</option>
                        <option value="JEE Main">JEE Main Standard</option>
                        <option value="JEE Advanced">JEE Advanced Rigor</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                      Chapter / topic focus
                    </label>
                    <input
                      value={customChapter}
                      onChange={(e) => setCustomChapter(e.target.value)}
                      placeholder="e.g. Rotational Dynamics, Thermodynamics"
                      className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {(CHAPTER_SUGGESTIONS[customSubject] || []).slice(0, 4).map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => setCustomChapter(ch)}
                          className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)]"
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                        Questions ({customCount})
                      </label>
                      <input
                        type="range"
                        min={3}
                        max={20}
                        value={customCount}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setCustomCount(v);
                          setCustomDuration(Math.max(10, Math.round(v * 2.5)));
                        }}
                        className="mt-2 w-full accent-[var(--accent)]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                        Timer (minutes)
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={180}
                        value={customDuration}
                        onChange={(e) => setCustomDuration(Number(e.target.value))}
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 font-mono-tabular text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/55 px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                    <input
                      type="checkbox"
                      checked={includeNumerical}
                      onChange={(e) => setIncludeNumerical(e.target.checked)}
                      className="h-4 w-4 accent-[var(--accent)]"
                    />
                    <span>Include numerical value questions (NTA Section B style)</span>
                  </label>
                </>
              )}

              {tab === 'ai-cards' && (
                <>
                  <div className="flex gap-2">
                    {(['topic', 'notes'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setCardMode(m)}
                        className={`flex-1 rounded-lg border py-2 text-xs font-medium transition-colors ${
                          cardMode === m
                            ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-bright)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {m === 'topic' ? 'From Chapter / Topic' : 'From PDF / Notes'}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                        Subject
                      </label>
                      <select
                        value={cardSubject}
                        onChange={(e) => setCardSubject(e.target.value)}
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                      >
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Mathematics">Mathematics</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                        Card count
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={12}
                        value={cardCount}
                        onChange={(e) => setCardCount(Number(e.target.value))}
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 font-mono-tabular text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  </div>

                  {cardMode === 'topic' ? (
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                        Chapter or concept
                      </label>
                      <input
                        value={cardChapter}
                        onChange={(e) => setCardChapter(e.target.value)}
                        placeholder="e.g. Biot-Savart Law & Ampere's Circuital Law"
                        className="h-10 w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  ) : (
                    <>
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[var(--accent-border)] bg-[var(--bg-canvas)]/60 px-4 py-5 text-center hover:bg-[var(--accent-soft)]"
                      >
                        <Upload className="mb-1.5 h-5 w-5 text-[var(--accent-bright)]" />
                        <span className="text-xs font-medium text-[var(--text-primary)]">
                          {uploadedFile ? uploadedFile.name : 'Upload PDF, photo, or text notes'}
                        </span>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,.txt,.md,image/*"
                          onChange={(e) => handleFileChange(e.target.files?.[0])}
                          className="hidden"
                        />
                      </div>
                      <textarea
                        rows={3}
                        value={notesText}
                        onChange={(e) => setNotesText(e.target.value)}
                        placeholder="Or paste your class notes here..."
                        className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </>
                  )}
                </>
              )}

              {/* Progress Bar */}
              {loading && (
                <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3.5">
                  <div className="mb-2 flex items-center justify-between text-xs font-medium text-[var(--text-primary)]">
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--accent-bright)]" />
                      {progressMsg}
                    </span>
                    <span className="font-mono-tabular text-[var(--accent-bright)]">
                      {progressPct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Error Banner */}
              {errorMsg && (
                <div className="flex items-start gap-2 rounded-xl border border-red-400/35 bg-red-500/10 p-3 text-xs text-red-200">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Footer Submit */}
              <div className="mt-auto flex items-center justify-end gap-2.5 border-t border-[var(--border-hairline)] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    abortRef.current?.abort();
                    onClose();
                  }}
                  className="h-10 rounded-full border border-[var(--border-hairline)] px-4 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-bright)] disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {tab === 'pdf-cbt'
                      ? 'Parse PDF & Start CBT'
                      : tab === 'custom-cbt'
                        ? 'Generate & Launch CBT'
                        : 'Generate Flashcards'}
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
