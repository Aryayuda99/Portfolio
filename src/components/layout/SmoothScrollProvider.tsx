import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';

interface ScrollOptions {
  immediate?: boolean;
}

interface SmoothScrollContextValue {
  scrollTo: (target: string | number, options?: ScrollOptions) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    // Native touch scrolling is faster & smoother on mobile/touch devices
    if (prefersReducedMotion || isCoarsePointer) {
      return;
    }

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.05,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number, options?: ScrollOptions) => {
      if (typeof target === 'string' && target.startsWith('#')) {
        window.dispatchEvent(
          new CustomEvent('portfolio:force-load', { detail: target })
        );
      }

      const offset =
        typeof target === 'number' || target === '#hero' ? 0 : -72;
      const immediate = options?.immediate ?? false;

      if (lenisRef.current) {
        lenisRef.current.resize();
        lenisRef.current.scrollTo(target, { offset, immediate });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({
          top: Math.max(0, target),
          behavior: immediate ? ('instant' as ScrollBehavior) : 'smooth',
        });
        return;
      }

      if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) {
          const top =
            el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({
            top: Math.max(0, top),
            behavior: immediate
              ? ('instant' as ScrollBehavior)
              : 'smooth',
          });
        }
      }
    },
    []
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
