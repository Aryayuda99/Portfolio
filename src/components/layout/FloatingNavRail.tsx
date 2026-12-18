import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import type { ThemeMode } from '../../hooks/useTheme';
import { useSmoothScroll } from './SmoothScrollProvider';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);
const SCROLL_THRESHOLD_PX = 24;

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
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > SCROLL_THRESHOLD_PX : false
  );
  const desktopGlassRef = useRef<HTMLDivElement>(null);
  const detectedActiveId = useActiveSection(SECTION_IDS);
  const activeId = forcedActiveId ?? detectedActiveId;
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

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

  const handleGlassMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = desktopGlassRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--nav-mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--nav-my', `${e.clientY - rect.top}px`);
  };

  return (
    <>
      {/* Desktop Glass Navbar: Full-Width Rectangle at Top -> Floating Glass Pill on Scroll */}
      <header
        style={{
          paddingTop: isScrolled ? '20px' : '0px',
          paddingLeft: isScrolled ? 'max(24px, calc(50% - 540px))' : '0px',
          paddingRight: isScrolled ? 'max(24px, calc(50% - 540px))' : '0px',
        }}
        className="fixed inset-x-0 top-0 z-40 hidden justify-center transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex"
      >
        <div
          ref={desktopGlassRef}
          onMouseMove={handleGlassMouseMove}
          style={{
            borderRadius: isScrolled ? '36px' : '0px',
          }}
          className={`group/glass relative w-full overflow-hidden border backdrop-blur-xl backdrop-saturate-150 transition-[border-radius,background-color,border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled
              ? 'border-white/75 bg-white/65 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_18px_40px_-14px_rgba(15,23,43,0.16),0_4px_12px_-2px_rgba(79,57,246,0.08)] ring-1 ring-slate-900/[0.04] hover:-translate-y-[1.5px] hover:bg-white/75 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_22px_46px_-14px_rgba(33,24,102,0.2),0_6px_16px_-4px_rgba(79,57,246,0.12)] dark:border-white/15 dark:bg-[#0D152A]/60 dark:ring-white/[0.06] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.14),0_20px_44px_-14px_rgba(0,0,0,0.65)] dark:hover:bg-[#111C38]/70 dark:hover:border-white/25'
              : 'border-transparent border-b-white/70 bg-white/60 shadow-[inset_0_-1px_0_rgba(15,23,43,0.06),0_8px_28px_-18px_rgba(15,23,43,0.12)] hover:bg-white/70 dark:border-transparent dark:border-b-white/15 dark:bg-[#0B1224]/55 dark:shadow-[inset_0_-1px_0_rgba(255,255,255,0.08),0_10px_28px_-18px_rgba(0,0,0,0.55)] dark:hover:bg-[#0E172E]/65'
          }`}
        >
          {/* Specular Top Edge Highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent opacity-80 dark:via-white/25"
          />

          {/* Cursor-Following Glass Light Glint */}
          <span
            aria-hidden="true"
            style={{
              background:
                theme === 'dark'
                  ? 'radial-gradient(220px circle at var(--nav-mx, 50%) var(--nav-my, 50%), rgba(139, 124, 255, 0.22), rgba(255, 255, 255, 0.06) 45%, transparent 72%)'
                  : 'radial-gradient(220px circle at var(--nav-mx, 50%) var(--nav-my, 50%), rgba(79, 57, 246, 0.13), rgba(255, 255, 255, 0.65) 45%, transparent 72%)',
            }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/glass:opacity-100"
          />

          <div
            className={`relative z-10 mx-auto flex w-full items-center justify-between transition-[max-width,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isScrolled
                ? 'max-w-[1080px] px-6 py-2.5'
                : 'max-w-[1240px] px-6 py-4 sm:px-12'
            }`}
          >
            {/* Left Portfolio Brand Text */}
            <button
              type="button"
              onClick={() => handleNavigate('#hero')}
              aria-label="Kembali ke atas"
              className="shrink-0 text-[15px] font-extrabold tracking-tight text-[#020207] transition-all duration-200 hover:scale-[1.03] hover:text-[#4F39F6] dark:text-white dark:hover:text-[#A598FF] cursor-pointer"
            >
              PORTFOLIO.
            </button>

            {/* Center Navigation Links with Sliding Glass Hover Pill */}
            <nav
              aria-label="Navigasi Utama"
              onMouseLeave={() => setHoveredId(null)}
              className="flex items-center gap-1 xl:gap-2"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                const isHovered = hoveredId === item.id && !isActive;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.href)}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onFocus={() => setHoveredId(item.id)}
                    onBlur={() => setHoveredId(null)}
                    className={`relative whitespace-nowrap rounded-full px-4 py-2 font-mono text-[12.5px] transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'font-semibold text-white dark:text-[#020207]'
                        : isHovered
                          ? 'font-semibold text-[#4F39F6] dark:text-[#C2B8FF]'
                          : 'font-medium text-[#020207] dark:text-slate-200'
                    }`}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="hoverDesktopNav"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full border border-white/70 bg-[#4F39F6]/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] dark:border-white/15 dark:bg-white/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="activeDesktopNav"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#020207] shadow-[0_6px_16px_-6px_rgba(2,2,7,0.45)] dark:bg-white dark:shadow-[0_6px_16px_-6px_rgba(255,255,255,0.35)]"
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
              className="group/theme flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-transparent text-[#020207] transition-all duration-250 hover:scale-105 hover:border-white/70 hover:bg-white/70 hover:shadow-xs dark:text-amber-300 dark:hover:border-white/15 dark:hover:bg-white/12 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Moon className="h-[18px] w-[18px] transition-transform duration-300 group-hover/theme:-rotate-12" />
              ) : (
                <Sun className="h-[18px] w-[18px] fill-[#020207] transition-transform duration-300 group-hover/theme:rotate-45" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Glass Navbar: Full-Width Rectangle at Top -> Floating Pill on Scroll */}
      <header
        style={{
          paddingTop: isScrolled ? '16px' : '0px',
          paddingLeft: isScrolled ? 'max(16px, calc(50% - 224px))' : '0px',
          paddingRight: isScrolled ? 'max(16px, calc(50% - 224px))' : '0px',
        }}
        className="fixed inset-x-0 top-0 z-40 flex justify-center transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden"
      >
        <div
          style={{
            borderRadius: isScrolled ? '32px' : '0px',
          }}
          className={`flex w-full items-center justify-between border backdrop-blur-xl backdrop-saturate-150 transition-[border-radius,padding,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled
              ? 'border-white/75 bg-white/65 px-4 py-2.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_16px_36px_-14px_rgba(15,23,43,0.16)] ring-1 ring-slate-900/[0.04] dark:border-white/15 dark:bg-[#0D152A]/60 dark:ring-white/[0.06] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.12),0_18px_38px_-14px_rgba(0,0,0,0.65)]'
              : 'border-transparent border-b-white/70 bg-white/60 px-5 py-3.5 shadow-[inset_0_-1px_0_rgba(15,23,43,0.06),0_8px_24px_-16px_rgba(15,23,43,0.12)] dark:border-transparent dark:border-b-white/15 dark:bg-[#0B1224]/55 dark:shadow-[inset_0_-1px_0_rgba(255,255,255,0.08)]'
          }`}
        >
          <button
            type="button"
            onClick={() => handleNavigate('#hero')}
            className="text-sm font-extrabold tracking-tight text-[#020207] transition-colors hover:text-[#4F39F6] dark:text-white dark:hover:text-[#A598FF] cursor-pointer"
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
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-white/60 text-[#020207] transition-all hover:scale-105 hover:bg-white/85 dark:border-white/15 dark:bg-white/10 dark:text-amber-300 dark:hover:bg-white/20 cursor-pointer"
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
              className="inline-flex items-center gap-1.5 rounded-full bg-[#020207] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-white transition-transform hover:scale-[1.03] dark:bg-white dark:text-[#020207] cursor-pointer"
            >
              <span>{isOpen ? 'CLOSE' : 'MENU'}</span>
              {isOpen ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <Menu className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Interactive Glass Menu Drawer / Popover (Mobile & Tablet) */}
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
              className={`fixed right-4 z-50 w-[calc(100vw-2rem)] max-w-xs rounded-[28px] border border-white/80 bg-white/75 p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_20px_48px_-14px_rgba(15,23,43,0.2)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/15 dark:bg-[#0D152A]/75 dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.12),0_22px_48px_-14px_rgba(0,0,0,0.7)] lg:hidden ${
                isScrolled ? 'top-20' : 'top-[72px]'
              }`}
            >
              <div className="mb-3 flex items-center justify-between border-b border-slate-200/70 pb-3 dark:border-white/10">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  Navigasi
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Tutup menu"
                  className="rounded-full p-1 text-slate-400 transition-colors hover:bg-white/70 hover:text-[#140F3F] dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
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
                            : 'text-[#020207] hover:bg-[#4F39F6]/10 hover:text-[#4F39F6] dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-[#C2B8FF]'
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
