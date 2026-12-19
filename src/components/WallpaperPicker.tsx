import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Image as ImageIcon, Lock, ShieldCheck, Trash2, Unlock, Upload, X } from 'lucide-react';
import { useWallpaper } from '../context/WallpaperContext';

interface WallpaperPopoverProps {
  open: boolean;
  onClose: () => void;
  onOpenFullGallery: () => void;
}

export const WallpaperPopover: React.FC<WallpaperPopoverProps> = ({
  open,
  onClose,
  onOpenFullGallery,
}) => {
  const { wallpapers, activeWallpaper, selectWallpaper } = useWallpaper();

  return (
    <AnimatePresence>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-[calc(100%+10px)] right-0 z-50 w-[300px] rounded-3xl border border-white/20 bg-slate-950/65 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-semibold text-white">Wallpaper</h4>
                <p className="text-[11px] text-white/60">Choose your frosted glass backdrop</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wallpaper picker"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {wallpapers.slice(0, 6).map((wp) => {
                const active = activeWallpaper.id === wp.id;
                return (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => selectWallpaper(wp.id)}
                    className={`group relative h-16 overflow-hidden rounded-2xl border text-left transition-all ${
                      active
                        ? 'border-white ring-2 ring-white/50'
                        : 'border-white/20 hover:border-white/45'
                    }`}
                    style={{
                      backgroundImage: `url("${wp.url}")`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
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

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullGallery();
              }}
              className="mt-3 flex h-9 w-full items-center justify-center gap-1.5 rounded-2xl bg-white/15 text-xs font-semibold text-white transition-colors hover:bg-white/25"
            >
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Open Gallery</span>
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export const WallpapersView: React.FC = () => {
  const {
    wallpapers,
    activeWallpaper,
    selectWallpaper,
    hasConfiguredEnvPasscode,
    hasConfiguredPasscode,
    isAdminUnlocked,
    unlockAdmin,
    setupAdminPasscode,
    lockAdmin,
    uploadWallpaper,
    removeWallpaper,
  } = useWallpaper();

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [uploadName, setUploadName] = useState('');
  const [uploadMsg, setUploadMsg] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setBusy(true);
    const res = hasConfiguredPasscode
      ? await unlockAdmin(passcodeInput)
      : await setupAdminPasscode(passcodeInput);
    setBusy(false);
    if (res.ok) {
      setPasscodeInput('');
      setShowAuthModal(false);
    } else {
      setAuthError(res.error || 'Authentication failed.');
    }
  };

  const handleFile = async (file?: File | null) => {
    if (!file) return;
    setUploadError('');
    setUploadMsg('');
    setBusy(true);
    const res = await uploadWallpaper(file, uploadName.trim() || undefined);
    setBusy(false);
    if (res.ok) {
      setUploadName('');
      setUploadMsg('Wallpaper uploaded and applied.');
    } else {
      setUploadError(res.error || 'Upload failed.');
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6 pb-12">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/20 bg-white/10 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
        <div>
          <h2 className="font-display text-2xl font-medium text-white">Wallpaper Gallery</h2>
          <p className="mt-1 text-sm text-white/70">
            Select a luminous backdrop for your entire Momentum workspace. Saved automatically in your browser.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {isAdminUnlocked ? (
            <button
              type="button"
              onClick={lockAdmin}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-emerald-300/35 bg-emerald-500/20 px-4 text-xs font-semibold text-emerald-100 backdrop-blur-md transition-colors hover:bg-emerald-500/30"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Admin Active · Lock</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAuthError('');
                setShowAuthModal(true);
              }}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-medium text-white/80 backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Admin Access</span>
            </button>
          )}
        </div>
      </div>

      {/* Admin-Only Uploader (Hidden unless Admin Mode is unlocked) */}
      {isAdminUnlocked && (
        <section className="rounded-3xl border border-white/25 bg-white/12 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-amber-400/25 text-amber-200">
                <Unlock className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-white">Upload Custom Wallpaper</h3>
                <p className="text-xs text-white/65">
                  Admin-only · Supports JPG, PNG, or WEBP up to 10 MB
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_auto]">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFile(e.dataTransfer.files?.[0]);
              }}
              onClick={() => fileRef.current?.click()}
              className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/35 bg-white/5 px-6 py-7 text-center transition-colors hover:bg-white/10"
            >
              <Upload className="mb-2 h-6 w-6 text-white" />
              <div className="text-sm font-medium text-white">
                {busy ? 'Uploading wallpaper...' : 'Drop a wallpaper image or click to browse'}
              </div>
              <p className="mt-1 text-xs text-white/60">High-resolution 16:9 images look best</p>
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => handleFile(e.target.files?.[0])}
                className="hidden"
              />
            </div>

            <div className="flex flex-col justify-center gap-2.5 md:w-64">
              <label className="text-xs font-medium text-white/75">Display Name (optional)</label>
              <input
                value={uploadName}
                onChange={(e) => setUploadName(e.target.value)}
                placeholder="e.g. Alpine Dusk"
                className="h-10 rounded-xl border border-white/20 bg-white/10 px-3 text-sm text-white placeholder:text-white/45 focus:border-white/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={busy}
                className="h-10 rounded-xl bg-white/25 px-4 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/35 disabled:opacity-50"
              >
                Choose Image
              </button>
            </div>
          </div>

          {uploadMsg && <p className="mt-3 text-xs font-medium text-emerald-200">{uploadMsg}</p>}
          {uploadError && <p className="mt-3 text-xs font-medium text-rose-200">{uploadError}</p>}
        </section>
      )}

      {/* Clean Public Wallpaper Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {wallpapers.map((wp) => {
          const active = activeWallpaper.id === wp.id;
          return (
            <article
              key={wp.id}
              className={`group relative overflow-hidden rounded-3xl border transition-all duration-300 ${
                active
                  ? 'border-white/70 ring-2 ring-white/45 shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
                  : 'border-white/20 hover:border-white/45'
              }`}
            >
              <button
                type="button"
                onClick={() => selectWallpaper(wp.id)}
                className="relative block h-48 w-full text-left"
                style={{
                  backgroundImage: `url("${wp.url}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                {active && (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-900">
                    <Check className="h-3 w-3 stroke-[3]" />
                    Active
                  </span>
                )}
                <div className="absolute right-4 bottom-4 left-4">
                  <div className="text-base font-semibold text-white">{wp.name}</div>
                  <div className="text-xs text-white/75">{wp.subtitle}</div>
                </div>
              </button>

              {isAdminUnlocked && wp.isCustom && (
                <button
                  type="button"
                  onClick={() => removeWallpaper(wp.id)}
                  aria-label={`Delete ${wp.name}`}
                  className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white/85 backdrop-blur-md transition-colors hover:bg-rose-500/75 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </article>
          );
        })}
      </div>

      {/* Passcode Modal */}
      <AnimatePresence>
        {showAuthModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md"
            onClick={() => setShowAuthModal(false)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleAuthSubmit}
              className="w-full max-w-sm rounded-3xl border border-white/20 bg-slate-950/75 p-6 shadow-[0_24px_64px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-xl font-medium text-white">
                    {hasConfiguredPasscode ? 'Admin Unlock' : 'Set Admin Passcode'}
                  </h3>
                  <p className="mt-1 text-xs text-white/65">
                    {hasConfiguredPasscode
                      ? hasConfiguredEnvPasscode
                        ? 'Enter your VITE_ADMIN_PASSCODE to unlock wallpaper uploads.'
                        : 'Enter your admin passcode to manage custom wallpapers.'
                      : 'No VITE_ADMIN_PASSCODE detected. Create an owner passcode (min 4 characters) to lock uploads.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  className="text-white/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <input
                autoFocus
                type="password"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder={hasConfiguredPasscode ? 'Enter passcode' : 'Create owner passcode'}
                className="mt-5 h-11 w-full rounded-xl border border-white/20 bg-white/10 px-3.5 text-sm text-white placeholder:text-white/45 focus:border-white/55 focus:outline-none"
              />

              {authError && <p className="mt-2.5 text-xs font-medium text-rose-300">{authError}</p>}

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAuthModal(false)}
                  className="h-10 rounded-full border border-white/20 px-4 text-xs font-medium text-white/80 hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="h-10 rounded-full bg-white/25 px-5 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/35"
                >
                  {hasConfiguredPasscode ? 'Unlock' : 'Save & Unlock'}
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
