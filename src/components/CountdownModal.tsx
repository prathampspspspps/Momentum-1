import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, X } from 'lucide-react';
import type { ExamTarget } from '../types';
import { daysUntil } from '../utils/storage';

interface CountdownModalProps {
  open: boolean;
  onClose: () => void;
  targets: ExamTarget[];
  onChangeTargets: (next: ExamTarget[]) => void;
}

export const CountdownModal: React.FC<CountdownModalProps> = ({
  open,
  onClose,
  targets,
  onChangeTargets,
}) => {
  const updateDate = (id: string, date: string) => {
    onChangeTargets(targets.map((t) => (t.id === id ? { ...t, date } : t)));
  };

  const setPrimary = (id: string) => {
    onChangeTargets(targets.map((t) => ({ ...t, primary: t.id === id })));
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-white/20 bg-slate-950/75 p-6 shadow-[0_30px_70px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display flex items-center gap-2 text-xl font-medium text-[var(--text-primary)]">
                  <Calendar className="h-4 w-4 text-[var(--accent-bright)]" />
                  Exam Countdown
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Adjust target dates and choose which countdown appears in your sidebar.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {targets.map((target) => {
                const days = daysUntil(target.date);
                return (
                  <div
                    key={target.id}
                    className={`rounded-xl border p-3.5 transition-colors ${
                      target.primary
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]/55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                        <input
                          type="radio"
                          name="primary-exam"
                          checked={Boolean(target.primary)}
                          onChange={() => setPrimary(target.id)}
                          className="accent-[var(--accent)]"
                        />
                        {target.label}
                      </label>
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono-tabular text-[11px] font-semibold ${
                          days <= 45
                            ? 'bg-amber-500/15 text-[var(--accent-bright)]'
                            : 'bg-emerald-500/15 text-emerald-300'
                        }`}
                      >
                        {days}d left
                      </span>
                    </div>

                    <input
                      type="date"
                      value={target.date}
                      onChange={(e) => updateDate(target.id, e.target.value)}
                      className="mt-2.5 h-9 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3 font-mono-tabular text-xs text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="h-9 rounded-full bg-[var(--accent)] px-5 text-xs font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-bright)]"
              >
                Save Targets
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
