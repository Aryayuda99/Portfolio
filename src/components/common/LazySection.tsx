import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface LazySectionProps {
  id: string;
  children: ReactNode;
  minHeightClass?: string;
  forceLoad?: boolean;
}

function SectionSkeleton({
  id,
  minHeightClass,
}: {
  id: string;
  minHeightClass: string;
}) {
  return (
    <div
      id={id}
      className={`mx-auto flex w-full max-w-[1240px] items-center justify-center px-6 py-20 sm:px-12 ${minHeightClass}`}
      aria-busy="true"
      aria-label="Memuat bagian halaman"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#4F39F6]/20 border-t-[#4F39F6]" />
    </div>
  );
}

/**
 * Combines viewport-driven IntersectionObserver mounting with React.Suspense
 * so below-the-fold sections load and hydrate lazily while preserving anchor IDs.
 */
export function LazySection({
  id,
  children,
  minHeightClass = 'min-h-[380px]',
  forceLoad = false,
}: LazySectionProps) {
  const placeholderRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(forceLoad);

  useEffect(() => {
    if (forceLoad) {
      setShouldRender(true);
    }
  }, [forceLoad]);

  useEffect(() => {
    if (shouldRender) {
      const timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 80);
      return () => window.clearTimeout(timer);
    }

    const el = placeholderRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '700px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldRender]);

  if (!shouldRender) {
    return (
      <div
        ref={placeholderRef}
        id={id}
        className={minHeightClass}
        aria-hidden="true"
      />
    );
  }

  return (
    <Suspense
      fallback={<SectionSkeleton id={id} minHeightClass={minHeightClass} />}
    >
      {children}
    </Suspense>
  );
}
