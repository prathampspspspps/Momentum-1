import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CURATED_WALLPAPERS, type WallpaperItem } from '../data/wallpapers';
import {
  idbDeleteWallpaper,
  idbListWallpapers,
  idbSaveWallpaper,
  sha256Hex,
} from '../utils/wallpaperDb';

const ACTIVE_WALLPAPER_KEY = 'momentum_active_wallpaper_v3';
const ADMIN_HASH_KEY = 'momentum_admin_passcode_hash_v1';
const ADMIN_SESSION_KEY = 'momentum_admin_unlocked_v1';

interface WallpaperContextValue {
  wallpapers: WallpaperItem[];
  activeWallpaper: WallpaperItem;
  selectWallpaper: (id: string) => void;
  hasConfiguredEnvPasscode: boolean;
  hasConfiguredPasscode: boolean;
  isAdminUnlocked: boolean;
  unlockAdmin: (passcode: string) => Promise<{ ok: boolean; error?: string }>;
  setupAdminPasscode: (passcode: string) => Promise<{ ok: boolean; error?: string }>;
  lockAdmin: () => void;
  uploadWallpaper: (file: File, name?: string) => Promise<{ ok: boolean; error?: string }>;
  removeWallpaper: (id: string) => Promise<{ ok: boolean; error?: string }>;
}

const WallpaperContext = createContext<WallpaperContextValue | null>(null);

const ENV_PASSCODE = (import.meta.env.VITE_ADMIN_PASSCODE as string | undefined)?.trim() || '';

export const WallpaperProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customWallpapers, setCustomWallpapers] = useState<WallpaperItem[]>([]);
  const [activeId, setActiveId] = useState<string>(() => {
    try {
      return localStorage.getItem(ACTIVE_WALLPAPER_KEY) || CURATED_WALLPAPERS[0].id;
    } catch {
      return CURATED_WALLPAPERS[0].id;
    }
  });
  const [localPasscodeHash, setLocalPasscodeHash] = useState<string>(() => {
    try {
      return localStorage.getItem(ADMIN_HASH_KEY) || '';
    } catch {
      return '';
    }
  });
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [sessionPasscode, setSessionPasscode] = useState<string>('');

  // Load persisted wallpapers from IndexedDB and optionally merge backend /api/wallpapers
  useEffect(() => {
    let alive = true;
    (async () => {
      const localItems = await idbListWallpapers();
      let serverItems: WallpaperItem[] = [];
      try {
        const res = await fetch('/api/wallpapers');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.wallpapers)) {
            serverItems = data.wallpapers.map((w: WallpaperItem) => ({ ...w, isCustom: true }));
          }
        }
      } catch {
        // Offline or backend unavailable — IndexedDB handles local gallery gracefully
      }
      if (!alive) return;
      const mergedMap = new Map<string, WallpaperItem>();
      [...serverItems, ...localItems].forEach((item) => mergedMap.set(item.id, item));
      setCustomWallpapers(Array.from(mergedMap.values()));
    })();
    return () => {
      alive = false;
    };
  }, []);

  const wallpapers = useMemo(
    () => [...customWallpapers, ...CURATED_WALLPAPERS],
    [customWallpapers]
  );

  const activeWallpaper = useMemo(
    () => wallpapers.find((w) => w.id === activeId) || CURATED_WALLPAPERS[0],
    [wallpapers, activeId]
  );

  const selectWallpaper = useCallback((id: string) => {
    setActiveId(id);
    try {
      localStorage.setItem(ACTIVE_WALLPAPER_KEY, id);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const hasConfiguredEnvPasscode = ENV_PASSCODE.length > 0;
  const hasConfiguredPasscode = hasConfiguredEnvPasscode || localPasscodeHash.length > 0;

  const setupAdminPasscode = useCallback(async (passcode: string) => {
    const clean = passcode.trim();
    if (clean.length < 4) {
      return { ok: false, error: 'Passcode must be at least 4 characters.' };
    }
    const hash = await sha256Hex(clean);
    setLocalPasscodeHash(hash);
    setSessionPasscode(clean);
    setIsAdminUnlocked(true);
    try {
      localStorage.setItem(ADMIN_HASH_KEY, hash);
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    return { ok: true };
  }, []);

  const unlockAdmin = useCallback(
    async (passcode: string) => {
      const clean = passcode.trim();
      if (!clean) return { ok: false, error: 'Please enter the admin passcode.' };

      if (hasConfiguredEnvPasscode) {
        if (clean === ENV_PASSCODE) {
          setIsAdminUnlocked(true);
          setSessionPasscode(clean);
          sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
          return { ok: true };
        }
        return { ok: false, error: 'Incorrect admin passcode.' };
      }

      if (localPasscodeHash) {
        const candidate = await sha256Hex(clean);
        if (candidate === localPasscodeHash) {
          setIsAdminUnlocked(true);
          setSessionPasscode(clean);
          sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
          return { ok: true };
        }
        return { ok: false, error: 'Incorrect admin passcode.' };
      }

      return { ok: false, error: 'No admin passcode configured yet. Set one up first.' };
    },
    [hasConfiguredEnvPasscode, localPasscodeHash]
  );

  const lockAdmin = useCallback(() => {
    setIsAdminUnlocked(false);
    setSessionPasscode('');
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const uploadWallpaper = useCallback(
    async (file: File, name?: string) => {
      if (!isAdminUnlocked) {
        return { ok: false, error: 'Admin mode must be unlocked to upload wallpapers.' };
      }
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        return { ok: false, error: 'Only JPG, PNG, and WEBP images are supported.' };
      }
      if (file.size > 10 * 1024 * 1024) {
        return { ok: false, error: 'Image must be smaller than 10 MB.' };
      }

      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
      });

      const cleanName = (name || file.name.replace(/\.[^.]+$/, '') || 'Custom Wallpaper').slice(0, 40);
      const id = `wp_${Date.now()}`;
      let savedItem: WallpaperItem = {
        id,
        name: cleanName,
        subtitle: 'Custom uploaded wallpaper',
        url: dataUrl,
        previewGradient: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
        accentHex: '#FFFFFF',
        isCustom: true,
        createdAt: new Date().toISOString(),
      };

      // Persist to backend if available
      try {
        const res = await fetch('/api/wallpapers', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(sessionPasscode ? { 'x-admin-passcode': sessionPasscode } : {}),
          },
          body: JSON.stringify({
            id,
            name: cleanName,
            mimeType: file.type,
            dataBase64: dataUrl,
          }),
        });
        if (res.ok) {
          const payload = await res.json();
          if (payload?.wallpaper?.url) {
            savedItem = { ...savedItem, ...payload.wallpaper, isCustom: true };
          }
        }
      } catch {
        // Keep local IndexedDB copy
      }

      await idbSaveWallpaper(savedItem);
      setCustomWallpapers((prev) => [savedItem, ...prev.filter((w) => w.id !== savedItem.id)]);
      selectWallpaper(savedItem.id);
      return { ok: true };
    },
    [isAdminUnlocked, selectWallpaper, sessionPasscode]
  );

  const removeWallpaper = useCallback(
    async (id: string) => {
      if (!isAdminUnlocked) {
        return { ok: false, error: 'Admin mode required to remove wallpapers.' };
      }
      await idbDeleteWallpaper(id);
      try {
        await fetch(`/api/wallpapers/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: sessionPasscode ? { 'x-admin-passcode': sessionPasscode } : {},
        });
      } catch {
        // Ignore network error if local only
      }
      setCustomWallpapers((prev) => prev.filter((w) => w.id !== id));
      if (activeId === id) {
        selectWallpaper(CURATED_WALLPAPERS[0].id);
      }
      return { ok: true };
    },
    [isAdminUnlocked, activeId, selectWallpaper, sessionPasscode]
  );

  return (
    <WallpaperContext.Provider
      value={{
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
      }}
    >
      {children}
    </WallpaperContext.Provider>
  );
};

export function useWallpaper(): WallpaperContextValue {
  const ctx = useContext(WallpaperContext);
  if (!ctx) throw new Error('useWallpaper must be used inside WallpaperProvider');
  return ctx;
}
