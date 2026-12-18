import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'hero');

  useEffect(() => {
    let intersectionObserver: IntersectionObserver | null = null;
    let observedNodes: HTMLElement[] = [];
    let mutationTimer = 0;
    let scrollRaf = 0;

    const observeSections = () => {
      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) return;

      // Skip rebuilding observer if the exact same section nodes are already observed
      const unchanged =
        elements.length === observedNodes.length &&
        elements.every((el, idx) => el === observedNodes[idx]);
      if (unchanged) return;

      observedNodes = elements;
      intersectionObserver?.disconnect();

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (visible[0]?.target.id) {
            setActiveId(visible[0].target.id);
          }
        },
        {
          rootMargin: '-20% 0px -35% 0px',
          threshold: [0.1, 0.25, 0.5],
        }
      );

      elements.forEach((el) => intersectionObserver?.observe(el));
    };

    const handleScrollBottom = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const lastId = sectionIds[sectionIds.length - 1];
        if (!lastId) return;
        const reachedBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 40;
        if (reachedBottom) {
          setActiveId(lastId);
        }
      });
    };

    observeSections();
    window.addEventListener('scroll', handleScrollBottom, { passive: true });

    // Only watch direct children of <main> (lazy sections mounting), debounced
    const mainEl = document.querySelector('main');
    let mutationObserver: MutationObserver | null = null;
    if (mainEl) {
      mutationObserver = new MutationObserver(() => {
        if (mutationTimer) window.clearTimeout(mutationTimer);
        mutationTimer = window.setTimeout(observeSections, 120);
      });
      mutationObserver.observe(mainEl, { childList: true });
    }

    return () => {
      window.removeEventListener('scroll', handleScrollBottom);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      if (mutationTimer) window.clearTimeout(mutationTimer);
      mutationObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, [sectionIds]);

  return activeId;
}
