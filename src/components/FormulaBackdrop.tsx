import React, { useEffect, useMemo, useRef } from 'react';
import type { BackdropMode, Flashcard } from '../types';
import { renderLatex } from '../utils/math';

interface FormulaBackdropProps {
  cards: Flashcard[];
  mode: BackdropMode;
  opacity: number;
}

export const FormulaBackdrop: React.FC<FormulaBackdropProps> = ({ cards, mode, opacity }) => {
  const tilesRef = useRef<(HTMLDivElement | null)[]>([]);
  const sampleCards = useMemo(() => cards.slice(0, 20), [cards]);

  useEffect(() => {
    if (mode === 'off' || sampleCards.length === 0) return;

    let rafId = 0;
    const total = sampleCards.length;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const renderFrame = (timeMs: number) => {
      const t = prefersReduced ? 0 : timeMs * 0.00018;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const radius = Math.min(vw, vh) * 0.44;

      for (let i = 0; i < total; i++) {
        const el = tilesRef.current[i];
        if (!el) continue;

        if (mode === 'globe') {
          const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i + t;
          const x = radius * Math.sin(phi) * Math.cos(theta);
          const y = radius * Math.cos(phi) * 0.72;
          const z = radius * Math.sin(phi) * Math.sin(theta);
          const depth = (z + radius) / (2 * radius); // 0..1
          const scale = 0.62 + depth * 0.44;
          const alpha = 0.12 + depth * 0.5;
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) scale(${scale.toFixed(3)})`;
          el.style.opacity = alpha.toFixed(2);
          el.style.zIndex = String(Math.round(depth * 10));
        } else {
          // Perspective tunnel ribbon
          const progress = ((i / total) + t * 0.25) % 1;
          const angle = progress * Math.PI * 2 + i * 0.35;
          const z = -900 + progress * 1100;
          const spreadX = Math.cos(angle) * Math.min(vw * 0.36, 460);
          const spreadY = Math.sin(angle) * Math.min(vh * 0.32, 270);
          const fade = progress < 0.15 ? progress / 0.15 : progress > 0.85 ? (1 - progress) / 0.15 : 1;
          el.style.transform = `translate3d(${spreadX.toFixed(1)}px, ${spreadY.toFixed(1)}px, ${z.toFixed(1)}px) rotate(${(Math.sin(angle) * 6).toFixed(1)}deg)`;
          el.style.opacity = (fade * 0.55).toFixed(2);
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [mode, sampleCards]);

  if (mode === 'off' || opacity <= 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-300"
      style={{ opacity: Math.min(1, opacity / 100) }}
      aria-hidden="true"
    >
      <div className="bg-stage-scene absolute inset-0">
        {sampleCards.map((card, i) => (
          <div
            key={card.id}
            ref={(el) => {
              tilesRef.current[i] = el;
            }}
            className="bg-formula-tile"
          >
            <span className="max-w-full truncate text-[9px] font-semibold tracking-wider text-[var(--accent)] uppercase">
              {card.chapter}
            </span>
            <div
              className="max-w-full overflow-hidden text-[10px] leading-tight text-[var(--text-primary)]"
              dangerouslySetInnerHTML={{ __html: renderLatex(card.formula, false) }}
            />
          </div>
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 54% 50%, color-mix(in srgb, var(--bg-canvas) 35%, transparent) 8%, var(--bg-canvas) 82%)',
        }}
      />
    </div>
  );
};
