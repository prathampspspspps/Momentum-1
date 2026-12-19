import React, { useState } from 'react';
import { Check, Image as ImageIcon, RotateCcw } from 'lucide-react';
import type { AppSettings } from '../types';
import { useWallpaper } from '../context/WallpaperContext';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdate: (next: AppSettings) => void;
  onResetAllData: () => void;
  onOpenWallpapers: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdate,
  onResetAllData,
  onOpenWallpapers,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const { wallpapers, activeWallpaper, selectWallpaper } = useWallpaper();

  return (
    <div className="mx-auto w-full max-w-[920px] space-y-5 pb-12">
      {/* Wallpaper Quick Picker */}
      <section className="glass-panel rounded-3xl p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">Backdrop wallpaper</h2>
            <p className="mt-0.5 text-xs text-white/65">
              Choose a luminous glass backdrop or open the full gallery for Admin uploads.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenWallpapers}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/15 px-4 text-xs font-semibold text-white hover:bg-white/25"
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>Gallery</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {wallpapers.slice(0, 5).map((wp) => {
            const active = activeWallpaper.id === wp.id;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => selectWallpaper(wp.id)}
                className={`relative h-20 overflow-hidden rounded-2xl border text-left transition-all ${
                  active ? 'border-white ring-2 ring-white/50' : 'border-white/20 hover:border-white/45'
                }`}
                style={{
                  backgroundImage: `url("${wp.url}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute right-2 bottom-1.5 left-2 truncate text-[10.5px] font-semibold text-white">
                  {wp.name}
                </span>
                {active && (
                  <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-slate-900">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* CBT Preferences */}
      <section className="glass-panel rounded-3xl p-6">
        <h2 className="text-lg font-semibold text-white">CBT player &amp; workspace</h2>
        <div className="mt-4 divide-y divide-white/12">
          <label className="flex cursor-pointer items-center justify-between gap-4 py-3.5">
            <div>
              <div className="text-sm font-medium text-white">Auto-collapse sidebar during CBT tests</div>
              <div className="text-xs text-white/65">Folds the glass rail to 72px when starting a mock.</div>
            </div>
            <input
              type="checkbox"
              checked={settings.autoCollapseInCBT}
              onChange={(e) => onUpdate({ ...settings, autoCollapseInCBT: e.target.checked })}
              className="h-4 w-4 accent-amber-400"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-4 py-3.5">
            <div>
              <div className="text-sm font-medium text-white">Enter Zen Mode automatically in CBT</div>
              <div className="text-xs text-white/65">Hides the sidebar rail while a timed test is active.</div>
            </div>
            <input
              type="checkbox"
              checked={settings.zenModeDefault}
              onChange={(e) => onUpdate({ ...settings, zenModeDefault: e.target.checked })}
              className="h-4 w-4 accent-amber-400"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-4 py-3.5">
            <div>
              <div className="text-sm font-medium text-white">Show keyboard shortcut hints</div>
              <div className="text-xs text-white/65">Display quiet shortcut labels under flashcard controls.</div>
            </div>
            <input
              type="checkbox"
              checked={settings.showKeyboardHints}
              onChange={(e) => onUpdate({ ...settings, showKeyboardHints: e.target.checked })}
              className="h-4 w-4 accent-amber-400"
            />
          </label>
        </div>
      </section>

      {/* Shortcuts Reference */}
      <section className="glass-panel rounded-3xl p-6">
        <h2 className="text-lg font-semibold text-white">Keyboard shortcuts</h2>
        <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
          {[
            ['Space', 'Flip active flashcard'],
            ['← / →', 'Previous / Next flashcard'],
            ['B', 'Toggle bookmark on card'],
            ['⌘K / Ctrl+K', 'Open Quick Search'],
          ].map(([key, desc]) => (
            <div key={key} className="flex items-center justify-between rounded-2xl bg-black/20 px-4 py-2.5">
              <span className="text-white/80">{desc}</span>
              <kbd className="rounded bg-white/15 px-2 py-0.5 font-mono-tabular font-semibold text-white">{key}</kbd>
            </div>
          ))}
        </div>
      </section>

      {/* Reset Local Data */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-rose-300/30 bg-rose-500/15 p-6 backdrop-blur-2xl">
        <div>
          <h3 className="text-sm font-semibold text-white">Reset local study data</h3>
          <p className="mt-0.5 text-xs text-white/75">
            Clears custom tests, attempts, bookmarks, and activity logs stored in this browser.
          </p>
        </div>
        {confirmReset ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="h-9 rounded-full border border-white/25 px-4 text-xs text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onResetAllData();
                setConfirmReset(false);
              }}
              className="h-9 rounded-full bg-rose-500 px-4 text-xs font-semibold text-white hover:bg-rose-400"
            >
              Confirm Reset
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-rose-200/40 bg-rose-500/20 px-4 text-xs font-semibold text-white hover:bg-rose-500/35"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Data</span>
          </button>
        )}
      </section>
    </div>
  );
};
