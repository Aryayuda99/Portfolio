import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'hero');

  useEffect(() => {
    let intersectionObserver: IntersectionObserver | null = null;

    const observeSections = () => {
      intersectionObserver?.disconnect();

      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) return;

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
      const lastId = sectionIds[sectionIds.length - 1];
      if (!lastId) return;
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (reachedBottom) {
        setActiveId(lastId);
      }
    };

    observeSections();
    window.addEventListener('scroll', handleScrollBottom, { passive: true });

    // Re-attach observer whenever lazy-loaded sections mount into <main>
    const mainEl = document.querySelector('main') ?? document.body;
    const mutationObserver = new MutationObserver(() => {
      observeSections();
    });
    mutationObserver.observe(mainEl, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('scroll', handleScrollBottom);
      mutationObserver.disconnect();
      intersectionObserver?.disconnect();
    };
  }, [sectionIds]);

  return activeId;
}
