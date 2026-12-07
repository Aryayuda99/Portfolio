import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const updateTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTick);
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
