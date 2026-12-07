import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const WORDS = ['Design', 'Create', 'Inspire'] as const;
const TOTAL_DURATION_MS = 2500;

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (prefersReducedMotion) {
      setProgress(100);
      setWordIndex(2);
      const quickTimer = window.setTimeout(() => {
        onComplete();
      }, 350);
      return () => {
        window.clearTimeout(quickTimer);
        document.body.style.overflow = prevOverflow;
      };
    }

    let rafId = 0;
    let completeTimer = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / TOTAL_DURATION_MS, 1);
      const nextProgress = Math.round(ratio * 100);

      setProgress(nextProgress);

      if (ratio < 0.32) {
        setWordIndex(0);
      } else if (ratio < 0.64) {
        setWordIndex(1);
      } else if (ratio < 0.94) {
        setWordIndex(2);
      } else {
        setWordIndex(3);
      }

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        completeTimer = window.setTimeout(() => {
          onComplete();
        }, 220);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(completeTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete, prefersReducedMotion]);

  const activeWord = WORDS[wordIndex] ?? null;

  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '-100%' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Memuat portofolio"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAFAFA] select-none dark:bg-[#070B16]"
    >
      {/* Top spacer */}
      <div className="h-12" />

      {/* Center 3D Cube Word Stage */}
      <div className="flex flex-1 items-center justify-center px-6">
        <div
          style={{ perspective: 900 }}
          className="relative flex h-[56px] w-full max-w-[360px] items-center justify-center overflow-hidden"
        >
          <AnimatePresence mode="popLayout" initial>
            {activeWord && (
              <motion.span
                key={activeWord}
                initial={{ rotateX: -90, y: 26, opacity: 0 }}
                animate={{ rotateX: 0, y: 0, opacity: 1 }}
                exit={{ rotateX: 90, y: -26, opacity: 0 }}
                transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                }}
                className="font-italiana block text-center text-[48px] leading-[50px] font-normal text-black dark:text-white"
              >
                {activeWord}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Progress Bar & Counter */}
      <div className="w-full pb-5 sm:pb-6">
        <div className="flex items-end justify-between px-4 pb-2 sm:px-6">
          <span className="font-inter text-[11px] font-medium tracking-tight text-black/85 dark:text-slate-300">
            Loading Portfolio
          </span>
          <span className="font-inter text-2xl leading-none font-normal tabular-nums tracking-tight text-black sm:text-[28px] dark:text-white">
            {String(progress).padStart(3, '0')}
          </span>
        </div>

        <div className="h-[2px] w-full">
          <div
            className="h-full bg-black dark:bg-white"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
