import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  Bookmark,
  Clock,
  FileText,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import type { AppView, StudioTab } from '../types';

export interface FloatingGlassSidebarProps {
  expanded: boolean;
  onToggleExpanded: () => void;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenStudio: (tab: StudioTab) => void;
  onOpenCountdown: () => void;
  countdownLabel: string;
  countdownDays: number;
  hasActiveTest: boolean;
  bookmarkCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  zenHidden?: boolean;
}

const HoverPill: React.FC<{ label: string; visible: boolean }> = ({ label, visible }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        initial={{ opacity: 0, x: -6, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -4, scale: 0.96 }}
        transition={{ duration: 0.14 }}
        className="pointer-events-none absolute left-[calc(100%+12px)] top-1/2 z-[70] -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 shadow-[0_10px_28px_rgba(0,0,0,0.4)]"
      >
        {label}
      </motion.div>
    )}
  </AnimatePresence>
);

export const FloatingGlassSidebar: React.FC<FloatingGlassSidebarProps> = ({
  expanded,
  onToggleExpanded,
  activeView,
  onNavigate,
  onOpenStudio,
  onOpenCountdown,
  countdownLabel,
  countdownDays,
  hasActiveTest,
  bookmarkCount,
  mobileOpen,
  onCloseMobile,
  zenHidden = false,
}) => {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const navItems: Array<{
    key: string;
    label: string;
    icon: React.FC<{ className?: string }>;
    isActive: boolean;
    badge?: string;
    onClick: () => void;
  }> = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      icon: LayoutGrid,
      isActive: activeView === 'dashboard' || activeView === 'testPlayer',
      badge: hasActiveTest ? 'Live' : undefined,
      onClick: () => onNavigate('dashboard'),
    },
    {
      key: 'cards',
      label: 'Revision Cards',
      icon: Layers,
      isActive: activeView === 'cards',
      onClick: () => onNavigate('cards'),
    },
    {
      key: 'pdf-cbt',
      label: 'PDF to CBT',
      icon: FileText,
      isActive: false,
      onClick: () => onOpenStudio('pdf-cbt'),
    },
    {
      key: 'custom-cbt',
      label: 'Custom CBT',
      icon: SlidersHorizontal,
      isActive: false,
      onClick: () => onOpenStudio('custom-cbt'),
    },
    {
      key: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      isActive: activeView === 'analytics',
      onClick: () => onNavigate('analytics'),
    },
    {
      key: 'bookmarks',
      label: 'Bookmarks',
      icon: Bookmark,
      isActive: activeView === 'bookmarks',
      badge: bookmarkCount > 0 ? String(bookmarkCount) : undefined,
      onClick: () => onNavigate('bookmarks'),
    },
    {
      key: 'wallpapers',
      label: 'Wallpapers',
      icon: ImageIcon,
      isActive: activeView === 'wallpapers',
      onClick: () => onNavigate('wallpapers'),
    },
  ];

  const renderContent = (isExpanded: boolean, isMobile = false) => (
    <div className="flex h-full flex-col">
      {/* Top Brand Logo + Collapse Toggle */}
      <div
        className={`flex h-16 items-center px-4 ${
          isExpanded ? 'justify-between gap-2' : 'justify-center'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            onNavigate('dashboard');
            if (isMobile) onCloseMobile();
          }}
          className="flex min-w-0 items-center gap-3 text-left transition-opacity hover:opacity-90"
          aria-label="Momentum JEE Revision Hub"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md">
            <Sparkles className="h-[18px] w-[18px]" />
          </span>
          {isExpanded && (
            <span className="truncate text-[17px] font-semibold tracking-tight text-white">
              Momentum
            </span>
          )}
        </button>

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close menu"
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white/80 hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          isExpanded && (
            <button
              type="button"
              onClick={onToggleExpanded}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white/70 transition-colors hover:bg-white/15 hover:text-white"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )
        )}
      </div>

      {/* Expand button when collapsed */}
      {!isExpanded && !isMobile && (
        <div className="flex justify-center pb-2">
          <button
            type="button"
            onClick={onToggleExpanded}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Primary Navigation */}
      <nav
        className="mt-1 flex flex-1 flex-col gap-1.5 overflow-y-auto overflow-x-visible px-3 pb-3"
        aria-label="Main navigation"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                item.onClick();
                if (isMobile) onCloseMobile();
              }}
              onMouseEnter={() => setHoveredKey(item.key)}
              onMouseLeave={() => setHoveredKey(null)}
              aria-current={item.isActive ? 'page' : undefined}
              className={`relative flex w-full items-center rounded-2xl transition-all duration-150 ${
                isExpanded ? 'h-11 gap-3 px-3.5' : 'mx-auto h-11 w-11 justify-center'
              } ${
                item.isActive
                  ? 'bg-white/25 font-semibold text-white shadow-[0_4px_20px_rgba(255,255,255,0.14),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md'
                  : 'text-white/75 hover:bg-white/12 hover:text-white'
              }`}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              {isExpanded && (
                <>
                  <span className="min-w-0 flex-1 truncate text-left text-[13.5px] whitespace-nowrap">
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 font-mono-tabular text-[10px] font-semibold ${
                        item.badge === 'Live'
                          ? 'bg-emerald-400/25 text-emerald-100'
                          : 'bg-white/18 text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {!isExpanded && !isMobile && (
                <HoverPill label={item.label} visible={hoveredKey === item.key} />
              )}
            </button>
          );
        })}

        <div className="my-2 border-t border-white/15" />

        {/* Exam Countdown Shortcut */}
        <button
          type="button"
          onClick={() => {
            onOpenCountdown();
            if (isMobile) onCloseMobile();
          }}
          onMouseEnter={() => setHoveredKey('countdown')}
          onMouseLeave={() => setHoveredKey(null)}
          className={`relative flex w-full items-center rounded-2xl text-white/80 transition-colors hover:bg-white/12 hover:text-white ${
            isExpanded ? 'h-11 gap-3 px-3.5' : 'mx-auto h-11 w-11 justify-center'
          }`}
        >
          <Clock className="h-[18px] w-[18px] shrink-0 text-amber-300" />
          {isExpanded && (
            <span className="min-w-0 flex-1 truncate text-left font-mono-tabular text-xs font-semibold text-white">
              {countdownLabel}: {countdownDays}d
            </span>
          )}
          {!isExpanded && !isMobile && (
            <HoverPill
              label={`${countdownLabel}: ${countdownDays}d left`}
              visible={hoveredKey === 'countdown'}
            />
          )}
        </button>

        {/* Settings */}
        <button
          type="button"
          onClick={() => {
            onNavigate('settings');
            if (isMobile) onCloseMobile();
          }}
          onMouseEnter={() => setHoveredKey('settings')}
          onMouseLeave={() => setHoveredKey(null)}
          className={`relative flex w-full items-center rounded-2xl transition-all ${
            isExpanded ? 'h-11 gap-3 px-3.5' : 'mx-auto h-11 w-11 justify-center'
          } ${
            activeView === 'settings'
              ? 'bg-white/25 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md'
              : 'text-white/75 hover:bg-white/12 hover:text-white'
          }`}
        >
          <Settings className="h-[18px] w-[18px] shrink-0" />
          {isExpanded && (
            <span className="truncate text-[13.5px]">Settings</span>
          )}
          {!isExpanded && !isMobile && (
            <HoverPill label="Settings" visible={hoveredKey === 'settings'} />
          )}
        </button>
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Full-Height Translucent Glass Sidebar Rail (72px <-> 230px) */}
      <motion.aside
        initial={false}
        animate={{
          width: expanded ? 230 : 72,
          x: zenHidden ? -100 : 0,
          opacity: zenHidden ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 32, mass: 0.9 }}
        className={`fixed top-0 bottom-0 left-0 z-40 hidden border-r border-white/15 bg-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-2xl lg:block ${
          zenHidden ? 'pointer-events-none' : ''
        }`}
        aria-label="Sidebar navigation"
      >
        {renderContent(expanded, false)}
      </motion.aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="fixed top-0 bottom-0 left-0 z-50 w-[250px] border-r border-white/20 bg-slate-950/65 shadow-[0_16px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl lg:hidden"
            >
              {renderContent(true, true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
