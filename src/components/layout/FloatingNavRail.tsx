import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import type { ThemeMode } from '../../hooks/useTheme';
import { useSmoothScroll } from './SmoothScrollProvider';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

interface FloatingNavRailProps {
  forcedActiveId?: string;
  onNavigate?: (href: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function FloatingNavRail({
  forcedActiveId,
  onNavigate,
  theme,
  onToggleTheme,
}: FloatingNavRailProps) {
  const [isOpen, setIsOpen] = useState(false);
  const detectedActiveId = useActiveSection(SECTION_IDS);
  const activeId = forcedActiveId ?? detectedActiveId;
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (href: string) => {
    setIsOpen(false);
    if (onNavigate) {
      onNavigate(href);
      return;
    }
    scrollTo(href);
  };

  return (
    <>
      {/* Desktop Floating Top Pill Navbar */}
      <header className="fixed inset-x-0 top-5 z-40 hidden justify-center px-6 sm:px-12 lg:flex">
        <div className="rail-surface flex w-full max-w-[1080px] items-center justify-between rounded-full border border-white/90 bg-white/95 px-6 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-[#0F1629]/90">
          {/* Left Portfolio Brand Text */}
          <button
            type="button"
            onClick={() => handleNavigate('#hero')}
            aria-label="Kembali ke atas"
            className="shrink-0 text-[15px] font-extrabold tracking-tight text-[#020207] transition-opacity duration-200 hover:opacity-75 dark:text-white cursor-pointer"
          >
            PORTFOLIO.
          </button>

          {/* Center Navigation Links */}
          <nav aria-label="Navigasi Utama" className="flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.href)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 font-mono text-[12.5px] transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'font-semibold text-white dark:text-[#020207]'
                      : 'font-medium text-[#020207] hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/10'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeDesktopNav"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#020207] dark:bg-white"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Theme Toggle (Light / Dark Mode) */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'
            }
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#020207] transition-all duration-200 hover:bg-black/5 dark:text-amber-300 dark:hover:bg-white/10 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Moon className="h-[18px] w-[18px]" />
            ) : (
              <Sun className="h-[18px] w-[18px] fill-[#020207]" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Floating Top Pill Bar */}
      <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4 lg:hidden">
        <div className="rail-surface flex w-full max-w-md items-center justify-between rounded-full border border-white/80 bg-white/95 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-[#0F1629]/90">
          <button
            type="button"
            onClick={() => handleNavigate('#hero')}
            className="text-sm font-extrabold tracking-tight text-[#020207] dark:text-white cursor-pointer"
          >
            PORTFOLIO.
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'
              }
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[#020207] transition-colors dark:bg-white/10 dark:text-amber-300 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4 fill-[#020207]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#020207] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-white dark:bg-white dark:text-[#020207] cursor-pointer"
            >
              <span>{isOpen ? 'CLOSE' : 'MENU'}</span>
              {isOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Interactive Menu Drawer / Popover (Mobile & Tablet) */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-[#0F172B]/20 backdrop-blur-[2px] dark:bg-black/50 lg:hidden"
            />

            <motion.nav
              aria-label="Menu Section"
              initial={{ opacity: 0, scale: 0.94, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="rail-surface fixed right-4 top-20 z-50 w-[calc(100vw-2rem)] max-w-xs rounded-[28px] border border-white p-5 dark:border-white/10 dark:bg-[#0F1629] lg:hidden"
            >
              <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  Navigasi
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Tutup menu"
                  className="rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#140F3F] dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="space-y-1">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavigate(item.href)}
                        className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-sm font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#020207] text-white dark:bg-white dark:text-[#020207]'
                            : 'text-[#020207] hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/10'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`font-mono text-[11px] ${
                              isActive
                                ? 'text-white/60 dark:text-[#020207]/60'
                                : 'text-slate-400'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform ${
                            isActive
                              ? 'text-white dark:text-[#020207]'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
