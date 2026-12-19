import type { ThemePreset } from '../types';

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'espresso',
    name: 'Momentum Espresso',
    description: 'Warm charcoal & gold default palette',
    vars: {
      bgCanvas: '#1E1C1A',
      bgCard: '#282522',
      bgSubtle: '#302C28',
      bgDock: 'rgba(36, 33, 30, 0.8)',
      borderHairline: '#383430',
      borderGlass: 'rgba(255, 255, 255, 0.08)',
      textPrimary: '#F3EAD8',
      textSecondary: '#C9BEA8',
      textMuted: '#8F8473',
      accent: '#F5A623',
      accentBright: '#FFB800',
      accentInk: '#1E1C1A',
    },
  },
  {
    id: 'gruvbox',
    name: 'Gruvbox Dark',
    description: 'Classic warm retro-terminal tones',
    vars: {
      bgCanvas: '#282828',
      bgCard: '#3C3836',
      bgSubtle: '#46413E',
      bgDock: 'rgba(50, 48, 47, 0.82)',
      borderHairline: 'rgba(235, 219, 178, 0.14)',
      borderGlass: 'rgba(235, 219, 178, 0.12)',
      textPrimary: '#EBDBB2',
      textSecondary: '#D5C4A1',
      textMuted: '#A89984',
      accent: '#FABD2F',
      accentBright: '#FECE4D',
      accentInk: '#1D2021',
    },
  },
  {
    id: 'obsidian',
    name: 'Midnight Amber',
    description: 'Deep carbon contrast for late-night drills',
    vars: {
      bgCanvas: '#141312',
      bgCard: '#1D1B19',
      bgSubtle: '#262320',
      bgDock: 'rgba(24, 22, 20, 0.84)',
      borderHairline: '#2E2A26',
      borderGlass: 'rgba(255, 255, 255, 0.08)',
      textPrimary: '#F5EFE2',
      textSecondary: '#C7BDA9',
      textMuted: '#8A8072',
      accent: '#F5A623',
      accentBright: '#FFC43D',
      accentInk: '#141312',
    },
  },
  {
    id: 'parchment',
    name: 'Warm Paper',
    description: 'Daylight reading mode with sepia ink',
    isLight: true,
    vars: {
      bgCanvas: '#F6F1E7',
      bgCard: '#FFFDF8',
      bgSubtle: '#EFE8DA',
      bgDock: 'rgba(255, 252, 246, 0.84)',
      borderHairline: '#DDD3C2',
      borderGlass: 'rgba(30, 28, 26, 0.09)',
      textPrimary: '#241E18',
      textSecondary: '#4E4438',
      textMuted: '#7C7061',
      accent: '#C47A0A',
      accentBright: '#D9890F',
      accentInk: '#FFFDF8',
    },
  },
];

export function applyThemePreset(themeId: string, backdropOpacity = 48): void {
  const preset = THEME_PRESETS.find((t) => t.id === themeId) || THEME_PRESETS[0];
  const root = document.documentElement;
  root.style.setProperty('--bg-canvas', preset.vars.bgCanvas);
  root.style.setProperty('--bg-card', preset.vars.bgCard);
  root.style.setProperty('--bg-subtle', preset.vars.bgSubtle);
  root.style.setProperty('--bg-dock', preset.vars.bgDock);
  root.style.setProperty('--border-hairline', preset.vars.borderHairline);
  root.style.setProperty('--border-glass', preset.vars.borderGlass);
  root.style.setProperty('--text-primary', preset.vars.textPrimary);
  root.style.setProperty('--text-secondary', preset.vars.textSecondary);
  root.style.setProperty('--text-muted', preset.vars.textMuted);
  root.style.setProperty('--accent', preset.vars.accent);
  root.style.setProperty('--accent-bright', preset.vars.accentBright);
  root.style.setProperty('--accent-ink', preset.vars.accentInk);
  root.style.setProperty('--accent-soft', preset.isLight ? 'rgba(196, 122, 10, 0.12)' : 'rgba(245, 166, 35, 0.14)');
  root.style.setProperty('--accent-border', preset.isLight ? 'rgba(196, 122, 10, 0.34)' : 'rgba(245, 166, 35, 0.32)');
  root.style.setProperty('--backdrop-opacity', String(Math.max(0, Math.min(100, backdropOpacity)) / 100));
  root.style.colorScheme = preset.isLight ? 'light' : 'dark';
  if (preset.isLight) {
    root.classList.remove('dark');
  } else {
    root.classList.add('dark');
  }
}
