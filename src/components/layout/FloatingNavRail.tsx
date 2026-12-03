import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { PROFILE_DATA } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useSmoothScroll } from './SmoothScrollProvider';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function FloatingNavRail() {
  const [isOpen, setIsOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (href: string) => {
    setIsOpen(false);
    scrollTo(href);
  };

  return (
    <>
      {/* Desktop Floating Right Pill Rail (matches reference-design.png) */}
      <aside
        aria-label="Navigasi Utama"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:flex"
      >
        <div className="rail-surface flex h-[430px] w-[72px] flex-col items-center justify-between rounded-[36px] border border-white/80 py-3.5">
          {/* Top Monogram Badge */}
          <button
            type="button"
            onClick={() => handleNavigate('#hero')}
            aria-label="Kembali ke atas"
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#020207] text-base font-extrabold tracking-tight text-white transition-transform duration-200 hover:scale-105 cursor-pointer"
          >
            {PROFILE_DATA.monogram}
          </button>

          {/* Center Minimal Progress Track */}
          <div className="relative flex flex-1 flex-col items-center justify-center py-6">
            <div className="relative h-full w-[2px] overflow-hidden rounded-full bg-slate-200/70">
              <motion.div
                style={{ scaleY: smoothProgress, originY: 0 }}
                className="h-full w-full rounded-full bg-gradient-to-b from-[#4020F6] to-[#140F3F]"
              />
            </div>
          </div>

          {/* Bottom MENU Trigger */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu navigasi'}
            className="group flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[10px] font-bold tracking-[0.18em] text-[#4020F6] transition-colors hover:bg-[#F7F9FC] cursor-pointer"
          >
            <span>{isOpen ? 'CLOSE' : 'MENU'}</span>
          </button>
        </div>
      </aside>

      {/* Mobile & Tablet Floating Top Pill Bar */}
      <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4 lg:hidden">
        <div className="rail-surface flex w-full max-w-md items-center justify-between rounded-full border border-white/80 px-3 py-2">
          <button
            type="button"
            onClick={() => handleNavigate('#hero')}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#020207] text-xs font-extrabold text-white">
              {PROFILE_DATA.monogram}
            </span>
            <span className="text-xs font-bold tracking-tight text-[#140F3F]">
              {PROFILE_DATA.shortName}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F9FC] px-3.5 py-2 text-[11px] font-bold tracking-[0.14em] text-[#4020F6] cursor-pointer"
          >
            <span>{isOpen ? 'CLOSE' : 'MENU'}</span>
            {isOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </header>

      {/* Interactive Menu Drawer / Popover */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-[#0F172B]/20 backdrop-blur-[2px]"
            />

            <motion.nav
              aria-label="Menu Section"
              initial={{ opacity: 0, scale: 0.94, x: 16 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.94, x: 16 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="rail-surface fixed right-4 top-20 z-50 w-[calc(100vw-2rem)] max-w-xs rounded-[28px] border border-white p-5 lg:right-28 lg:top-1/2 lg:-translate-y-1/2"
            >
              <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  Navigasi
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Tutup menu"
                  className="rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#140F3F] cursor-pointer"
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
                            ? 'bg-[#4020F6]/8 text-[#4020F6]'
                            : 'text-[#140F3F] hover:bg-[#F7F9FC]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-[11px] text-slate-400">
                            0{idx + 1}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-transform ${
                            isActive ? 'text-[#4020F6]' : 'text-slate-300'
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
