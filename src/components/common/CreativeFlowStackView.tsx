import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Code2,
  FileText,
  Layers,
  Palette,
  PenTool,
} from 'lucide-react';
import {
  animate,
  motion,
  useMotionValue,
  type PanInfo,
} from 'motion/react';
import { CREATIVE_FLOW_CATEGORIES } from '../../data/services';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import type {
  CreativeFlowCategory,
  CreativeFlowCategoryId,
  CreativeFlowProject,
} from '../../types/portfolio';

interface CreativeFlowStackViewProps {
  activeTab: CreativeFlowCategoryId;
  currentCategory: CreativeFlowCategory;
  onChangeTab: (categoryId: CreativeFlowCategoryId) => void;
  onSelectProject: (project: CreativeFlowProject) => void;
}

const CATEGORY_META: Record<
  CreativeFlowCategoryId,
  { icon: typeof Code2; hint: string }
> = {
  'web-dev': {
    icon: Code2,
    hint: 'Aplikasi & website responsif',
  },
  'ui-ux': {
    icon: Palette,
    hint: 'Antarmuka & prototipe interaktif',
  },
  'graphic-design': {
    icon: PenTool,
    hint: 'Logo & identitas visual',
  },
  'data-analytics': {
    icon: BarChart3,
    hint: 'Analisis & visualisasi data',
  },
  'system-analysis': {
    icon: FileText,
    hint: 'Dokumentasi & arsitektur sistem',
  },
};

const CARD_GRADIENTS = [
  'bg-gradient-to-b from-[#E8EEFF]/75 via-[#A9B8FF]/65 to-[#5B47F6]/75 dark:from-[#1E2B58]/70 dark:via-[#3D35A8]/60 dark:to-[#634EF8]/70',
  'bg-gradient-to-b from-[#FDE8D7]/75 via-[#F9A26C]/65 to-[#EA580C]/75 dark:from-[#3B2314]/70 dark:via-[#9A3412]/60 dark:to-[#EA580C]/70',
  'bg-gradient-to-b from-[#EFE3FF]/75 via-[#C084FC]/65 to-[#7C3AED]/75 dark:from-[#2B1B4D]/70 dark:via-[#6D28D9]/60 dark:to-[#9333EA]/70',
  'bg-gradient-to-b from-[#DCFCE7]/75 via-[#86EFAC]/65 to-[#22C55E]/75 dark:from-[#103324]/70 dark:via-[#15803D]/60 dark:to-[#22C55E]/70',
];

function updateCardGlassGlint(e: ReactMouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--glass-mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--glass-my', `${e.clientY - rect.top}px`);
}

const SWIPE_OFFSET_THRESHOLD = 65;
const SWIPE_VELOCITY_THRESHOLD = 380;
const DECK_SPRING = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 29,
  mass: 0.85,
};

interface DeckCardProps {
  project: CreativeFlowProject;
  gradientClass: string;
  categoryLabel: string;
  depth: number;
  isFlying: boolean;
  flyDirection: 1 | -1;
  isRejoining: boolean;
  isEnteringLeft: boolean;
  canSwipe: boolean;
  stepX: number;
  stepY: number;
  onSwipeAway: (dir: 1 | -1) => void;
  onPromote: () => void;
  onOpenDetail: (project: CreativeFlowProject) => void;
}

function DeckCard({
  project,
  gradientClass,
  categoryLabel,
  depth,
  isFlying,
  flyDirection,
  isRejoining,
  isEnteringLeft,
  canSwipe,
  stepX,
  stepY,
  onSwipeAway,
  onPromote,
  onOpenDetail,
}: DeckCardProps) {
  const tilt = useMotionValue(0);
  const tiltAnimRef = useRef<ReturnType<typeof animate> | null>(null);
  const isFront = depth === 0 && !isFlying && !isEnteringLeft;
  const isVisibleBehind = depth === 1 || depth === 2;

  const stopTiltAnim = () => {
    tiltAnimRef.current?.stop();
    tiltAnimRef.current = null;
  };

  useEffect(() => {
    stopTiltAnim();
    if (isFlying) {
      tiltAnimRef.current = animate(tilt, flyDirection * 10, {
        duration: 0.2,
        ease: [0.22, 1, 0.36, 1],
      });
    } else if (isEnteringLeft) {
      tilt.set(-8);
    } else if (depth === 0) {
      tiltAnimRef.current = animate(tilt, 0, DECK_SPRING);
    } else {
      tilt.set(0);
    }
    return stopTiltAnim;
  }, [isFlying, flyDirection, isEnteringLeft, depth, tilt]);

  const target = (() => {
    if (isEnteringLeft) {
      return {
        x: -210,
        y: -10,
        scale: 0.96,
        opacity: 0,
      };
    }

    if (isFlying) {
      // Keep right-exit travel compact so it fades cleanly before reaching the right menu card
      const exitX = flyDirection === 1 ? 195 : -260;
      return {
        x: exitX,
        y: -16,
        scale: 0.93,
        opacity: 0,
      };
    }

    if (isRejoining) {
      const clampedDepth = Math.min(depth, 2);
      return {
        x: clampedDepth * stepX + 10,
        y: clampedDepth * stepY + 8,
        scale: 0.9,
        opacity: 0,
      };
    }

    if (depth === 0) {
      return { x: 0, y: 0, scale: 1, opacity: 1 };
    }
    if (depth === 1) {
      return { x: stepX, y: stepY, scale: 0.97, opacity: 0.96 };
    }
    if (depth === 2) {
      return { x: stepX * 2, y: stepY * 2, scale: 0.94, opacity: 0.9 };
    }
    return {
      x: stepX * 2.2,
      y: stepY * 2.2,
      scale: 0.9,
      opacity: 0,
    };
  })();

  const zIndex =
    isFlying || isEnteringLeft
      ? 40
      : depth === 0
        ? 30
        : depth === 1
          ? 20
          : depth === 2
            ? 10
            : 5;

  const transition =
    isRejoining || isEnteringLeft
      ? { duration: 0 }
      : isFlying
        ? { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const }
        : DECK_SPRING;

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    stopTiltAnim();
    const nextTilt = Math.max(-10, Math.min(10, info.offset.x * 0.045));
    tilt.set(nextTilt);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    stopTiltAnim();
    if (!canSwipe) {
      tiltAnimRef.current = animate(tilt, 0, {
        type: 'spring',
        stiffness: 360,
        damping: 28,
      });
      return;
    }

    if (
      info.offset.x < -SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x < -SWIPE_VELOCITY_THRESHOLD
    ) {
      onSwipeAway(-1);
      return;
    }

    if (
      info.offset.x > SWIPE_OFFSET_THRESHOLD ||
      info.velocity.x > SWIPE_VELOCITY_THRESHOLD
    ) {
      onSwipeAway(1);
      return;
    }

    tiltAnimRef.current = animate(tilt, 0, {
      type: 'spring',
      stiffness: 380,
      damping: 28,
    });
  };

  return (
    <motion.article
      style={{
        rotate: tilt,
        zIndex,
        touchAction: isFront ? 'pan-y' : 'auto',
        willChange: 'transform, opacity',
      }}
      drag={isFront && canSwipe ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.68}
      dragTransition={{ bounceStiffness: 380, bounceDamping: 30 }}
      onDrag={isFront ? handleDrag : undefined}
      onDragEnd={isFront ? handleDragEnd : undefined}
      initial={false}
      animate={target}
      transition={transition}
      onClick={!isFront && isVisibleBehind ? onPromote : undefined}
      onMouseMove={isFront ? updateCardGlassGlint : undefined}
      className={`group/deckcard absolute inset-0 flex flex-col overflow-hidden rounded-[30px] border border-white/85 bg-white/62 p-3 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(79,57,246,0.06),0_22px_48px_-14px_rgba(15,23,43,0.16),0_4px_14px_-4px_rgba(79,57,246,0.08)] backdrop-blur-md backdrop-saturate-150 select-none dark:border-white/18 dark:bg-[#0E172E]/58 dark:shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.18),inset_0_-1px_1px_rgba(139,124,255,0.08),0_24px_52px_-14px_rgba(0,0,0,0.68)] ${
        isFront && canSwipe
          ? 'cursor-grab active:cursor-grabbing'
          : isVisibleBehind
            ? 'cursor-pointer'
            : 'pointer-events-none'
      }`}
    >
      {/* Top Specular Liquid Glass Edge & Cursor Glint */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/95 to-transparent dark:via-white/35"
      />
      {isFront && (
        <span
          aria-hidden="true"
          className="glass-glint pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/deckcard:opacity-100"
        />
      )}

      {/* Large Square Translucent Liquid Glass Visual Frame */}
      <div
        className={`relative z-10 flex aspect-square w-full items-center justify-center overflow-hidden rounded-[22px] border border-white/55 p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)] dark:border-white/12 ${gradientClass}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/40 dark:from-black/15 dark:to-white/15"
        />

        <div
          className={`relative z-10 flex items-center justify-center overflow-hidden rounded-2xl border border-white/80 bg-white/90 shadow-[0_16px_34px_-10px_rgba(15,23,43,0.28)] dark:border-white/15 dark:bg-[#0B1120]/90 ${
            project.aspectClass === 'landscape'
              ? 'aspect-[16/10] w-full p-1.5'
              : project.aspectClass === 'portrait'
                ? 'aspect-[3/4] h-[88%] p-1.5'
                : 'aspect-square w-[84%] p-1.5'
          }`}
        >
          <img
            src={project.imageSrc}
            alt={project.title}
            draggable={false}
            decoding="async"
            className="pointer-events-none h-full w-full rounded-xl object-contain"
          />
        </div>
      </div>

      {/* Compact Single-Row Footer */}
      <div className="relative z-10 mt-3.5 flex items-center justify-between gap-2.5 px-1.5 pb-1">
        <div className="min-w-0">
          <h3 className="truncate text-[15px] font-extrabold tracking-tight text-[#0F172B] sm:text-base dark:text-white">
            {project.title}
          </h3>
          <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
            <span
              className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-300 ${
                isFront
                  ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]'
                  : 'bg-rose-400/85'
              }`}
            />
            <span className="truncate">{categoryLabel}</span>
          </div>
        </div>

        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            if (isFront) onOpenDetail(project);
            else onPromote();
          }}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[13px] bg-[#141418] px-3.5 py-2.5 text-[11.5px] font-bold text-white shadow-[0_10px_22px_-8px_rgba(2,2,7,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4F39F6] dark:bg-white dark:text-[#020207] dark:hover:bg-[#A598FF] dark:hover:text-[#020207] cursor-pointer"
        >
          <span>Detail</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </button>
      </div>
    </motion.article>
  );
}

export function CreativeFlowStackView({
  activeTab,
  currentCategory,
  onChangeTab,
  onSelectProject,
}: CreativeFlowStackViewProps) {
  const isDesktop = useMediaQuery('(min-width: 640px)');
  const stepX = isDesktop ? 54 : 30;
  const stepY = isDesktop ? 36 : 24;

  const projects = currentCategory.projects;
  const total = projects.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredCategory, setHoveredCategory] =
    useState<CreativeFlowCategoryId | null>(null);
  const [flyingCard, setFlyingCard] = useState<{
    id: string;
    dir: 1 | -1;
  } | null>(null);
  const [rejoiningId, setRejoiningId] = useState<string | null>(null);
  const [enteringLeftId, setEnteringLeftId] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const isBusyRef = useRef(false);
  const flyTimerRef = useRef<number>(0);
  const unlockTimerRef = useRef<number>(0);
  const rafRef1 = useRef<number>(0);
  const rafRef2 = useRef<number>(0);

  const clearTimers = () => {
    if (flyTimerRef.current) {
      window.clearTimeout(flyTimerRef.current);
      flyTimerRef.current = 0;
    }
    if (unlockTimerRef.current) {
      window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = 0;
    }
    if (rafRef1.current) {
      window.cancelAnimationFrame(rafRef1.current);
      rafRef1.current = 0;
    }
    if (rafRef2.current) {
      window.cancelAnimationFrame(rafRef2.current);
      rafRef2.current = 0;
    }
    isBusyRef.current = false;
  };

  useEffect(() => {
    clearTimers();
    setActiveIndex(0);
    setFlyingCard(null);
    setRejoiningId(null);
    setEnteringLeftId(null);
    setIsAnimating(false);
    return clearTimers;
  }, [activeTab]);

  const safeIndex = total > 0 ? activeIndex % total : 0;

  // Discard top card (left or right) to cleanly reveal the next card directly beneath it
  const triggerNext = (dir: 1 | -1 = -1, targetIdx?: number) => {
    if (total <= 1 || isBusyRef.current) return;
    const currentFront = projects[safeIndex];
    if (!currentFront) return;

    const nextIdx =
      targetIdx !== undefined
        ? ((targetIdx % total) + total) % total
        : (safeIndex + 1) % total;
    if (nextIdx === safeIndex) return;

    isBusyRef.current = true;
    setIsAnimating(true);
    setEnteringLeftId(null);
    setRejoiningId(null);
    setFlyingCard({ id: currentFront.id, dir });
    setActiveIndex(nextIdx);

    flyTimerRef.current = window.setTimeout(() => {
      setFlyingCard(null);
      setRejoiningId(currentFront.id);
      rafRef1.current = window.requestAnimationFrame(() => {
        rafRef2.current = window.requestAnimationFrame(() => {
          setRejoiningId(null);
          isBusyRef.current = false;
          setIsAnimating(false);
        });
      });
    }, 240);
  };

  // Bring previous card smoothly IN from the left onto the top of the deck
  const triggerPrev = (targetIdx?: number) => {
    if (total <= 1 || isBusyRef.current) return;
    const prevIdx =
      targetIdx !== undefined
        ? ((targetIdx % total) + total) % total
        : (safeIndex - 1 + total) % total;
    const incomingCard = projects[prevIdx];
    if (!incomingCard || prevIdx === safeIndex) return;

    isBusyRef.current = true;
    setIsAnimating(true);
    setFlyingCard(null);
    setRejoiningId(null);
    setEnteringLeftId(incomingCard.id);

    rafRef1.current = window.requestAnimationFrame(() => {
      rafRef2.current = window.requestAnimationFrame(() => {
        setActiveIndex(prevIdx);
        setEnteringLeftId(null);
        unlockTimerRef.current = window.setTimeout(() => {
          isBusyRef.current = false;
          setIsAnimating(false);
        }, 220);
      });
    });
  };

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.18fr_0.92fr] lg:gap-12">
      {/* LEFT: Smooth Single-Deck Swipeable Card Stack */}
      <div className="order-2 flex flex-col items-center lg:order-1">
        {total === 0 ? (
          <div className="card-elevated flex aspect-square w-full max-w-[330px] flex-col items-center justify-center rounded-[30px] border px-8 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4F39F6]/10 text-[#4F39F6] dark:bg-[#8B7CFF]/15 dark:text-[#A598FF]">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#140F3F] dark:text-white">
              {currentCategory.label}
            </h3>
            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
              Studi kasus dan proyek visualisasi data akan segera ditambahkan
              di sini.
            </p>
          </div>
        ) : (
          <>
            <div
              className={`relative w-full ${
                total > 2
                  ? 'max-w-[345px] pr-[60px] pb-[48px] sm:max-w-[445px] sm:pr-[108px] sm:pb-[74px]'
                  : total === 2
                    ? 'max-w-[320px] pr-[30px] pb-[24px] sm:max-w-[395px] sm:pr-[54px] sm:pb-[38px]'
                    : 'max-w-[310px] sm:max-w-[336px]'
              }`}
            >
              <div className="relative aspect-[1/1.19] w-full">
                {projects.map((project, projectIdx) => {
                  const depth = (projectIdx - safeIndex + total) % total;
                  const isFlying = flyingCard?.id === project.id;
                  const isRejoining = rejoiningId === project.id;
                  const isEnteringLeft = enteringLeftId === project.id;

                  return (
                    <DeckCard
                      key={project.id}
                      project={project}
                      gradientClass={
                        CARD_GRADIENTS[projectIdx % CARD_GRADIENTS.length]
                      }
                      categoryLabel={currentCategory.label}
                      depth={depth}
                      isFlying={isFlying}
                      flyDirection={flyingCard?.dir ?? -1}
                      isRejoining={isRejoining}
                      isEnteringLeft={isEnteringLeft}
                      canSwipe={total > 1 && !isAnimating}
                      stepX={stepX}
                      stepY={stepY}
                      onSwipeAway={(dir) => triggerNext(dir)}
                      onPromote={() => triggerNext(-1, projectIdx)}
                      onOpenDetail={onSelectProject}
                    />
                  );
                })}
              </div>
            </div>

            {/* Swipe Controls & Progress Indicator */}
            {total > 1 && (
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => triggerPrev()}
                  aria-label="Proyek sebelumnya"
                  className="glass-control flex h-9 w-9 items-center justify-center rounded-full text-[#140F3F] hover:text-[#4F39F6] dark:text-slate-100 dark:hover:text-[#A598FF] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="glass-well flex items-center gap-2 rounded-full px-3.5 py-2">
                  {projects.map((p, idx) => {
                    const isDotActive = idx === safeIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          if (idx === safeIndex) return;
                          if (idx > safeIndex) {
                            triggerNext(-1, idx);
                          } else {
                            triggerPrev(idx);
                          }
                        }}
                        aria-label={`Pilih proyek ${p.title}`}
                        className={`h-2 rounded-full transition-all duration-250 cursor-pointer ${
                          isDotActive
                            ? 'w-6 bg-[#020207] dark:bg-white'
                            : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-white/25 dark:hover:bg-white/45'
                        }`}
                      />
                    );
                  })}
                  <span className="ml-1.5 font-mono text-[11px] font-bold text-[#475569] dark:text-slate-300">
                    {String(safeIndex + 1).padStart(2, '0')}/
                    {String(total).padStart(2, '0')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => triggerNext(-1)}
                  aria-label="Proyek berikutnya"
                  className="glass-control flex h-9 w-9 items-center justify-center rounded-full text-[#140F3F] hover:text-[#4F39F6] dark:text-slate-100 dark:hover:text-[#A598FF] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* RIGHT: Interactive Liquid Glass Category Menu Card */}
      <aside className="relative z-20 order-1 w-full lg:order-2">
        <div
          onMouseMove={updateCardGlassGlint}
          onMouseLeave={() => setHoveredCategory(null)}
          className="card-elevated group/stackmenu relative overflow-hidden rounded-[28px] border p-5 sm:p-6"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/95 to-transparent dark:via-white/30"
          />
          <span
            aria-hidden="true"
            className="glass-glint pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/stackmenu:opacity-100"
          />

          <div className="relative z-10 flex items-center justify-between gap-3 border-b border-slate-200/60 pb-4 dark:border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#4F39F6] dark:text-[#A598FF]">
                <Layers className="h-3.5 w-3.5" />
                <span>Kategori</span>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Pilih kategori untuk menampilkan &amp; geser kartu proyek
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Menu Kategori Creative Flow"
            className="relative z-10 mt-3.5 space-y-2"
          >
            {CREATIVE_FLOW_CATEGORIES.map((category) => {
              const isSelected = category.id === activeTab;
              const isHovered = hoveredCategory === category.id && !isSelected;
              const meta = CATEGORY_META[category.id];
              const Icon = meta.icon;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeTab(category.id)}
                  onMouseEnter={() => setHoveredCategory(category.id)}
                  onFocus={() => setHoveredCategory(category.id)}
                  onBlur={() => setHoveredCategory(null)}
                  className={`group/item relative flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'text-white dark:text-[#020207]'
                      : isHovered
                        ? 'text-[#4F39F6] dark:text-[#C2B8FF]'
                        : 'text-[#140F3F] dark:text-slate-200'
                  }`}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="creativeFlowStackMenuHover"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-2xl border border-white/75 bg-[#4F39F6]/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    />
                  )}
                  {isSelected && (
                    <motion.span
                      layoutId="creativeFlowStackMenuActive"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-2xl bg-[#020207] shadow-[0_10px_24px_-10px_rgba(2,2,7,0.5)] dark:bg-white dark:shadow-[0_10px_24px_-10px_rgba(255,255,255,0.3)]"
                    />
                  )}

                  <div className="relative z-10 flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-white/15 text-white dark:bg-[#020207]/12 dark:text-[#020207]'
                          : 'bg-[#4F39F6]/10 text-[#4F39F6] group-hover/item:bg-[#4F39F6]/15 dark:bg-white/10 dark:text-[#A598FF]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold tracking-tight">
                        {category.label}
                      </p>
                      <p
                        className={`truncate text-[11px] ${
                          isSelected
                            ? 'text-white/70 dark:text-[#020207]/65'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {meta.hint}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`relative z-10 inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full px-2 font-mono text-[11px] font-bold ${
                      isSelected
                        ? 'bg-white/20 text-white dark:bg-[#020207]/15 dark:text-[#020207]'
                        : 'bg-slate-200/75 text-slate-600 dark:bg-white/10 dark:text-slate-300'
                    }`}
                  >
                    {category.projects.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}
