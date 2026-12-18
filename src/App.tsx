import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { MotionConfig } from 'motion/react';
import { LazySection } from './components/common/LazySection';
import { FloatingNavRail } from './components/layout/FloatingNavRail';
import {
  SmoothScrollProvider,
  useSmoothScroll,
} from './components/layout/SmoothScrollProvider';
import { EXPERIENCE_LIST } from './data/experience';
import { useTheme } from './hooks/useTheme';
import { HeroSection } from './sections/HeroSection';

const AboutSection = lazy(() =>
  import('./sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const CreativeFlowSection = lazy(() =>
  import('./sections/CreativeFlowSection').then((m) => ({
    default: m.CreativeFlowSection,
  }))
);
const ExperienceSection = lazy(() =>
  import('./sections/ExperienceSection').then((m) => ({
    default: m.ExperienceSection,
  }))
);
const ProjectPromptSection = lazy(() =>
  import('./sections/ProjectPromptSection')
);
const ContactSection = lazy(() =>
  import('./sections/ContactSection').then((m) => ({
    default: m.ContactSection,
  }))
);
const Footer = lazy(() =>
  import('./components/layout/Footer').then((m) => ({ default: m.Footer }))
);
const TechStackPage = lazy(() => import('./pages/TechStackPage'));
const ActivityOutputPage = lazy(() => import('./pages/ActivityOutputPage'));

type RouteState =
  | { page: 'home' }
  | { page: 'tech-stack' }
  | { page: 'activity-output'; activityId: string };

const SECTION_ORDER = ['hero', 'about', 'creative-flow', 'experience', 'contact'];

function resolveRouteFromPath(): RouteState {
  if (typeof window === 'undefined') return { page: 'home' };
  const cleanPath = window.location.pathname.replace(/\/+$/, '');

  if (cleanPath === '/tech-stack') {
    return { page: 'tech-stack' };
  }

  if (cleanPath.startsWith('/activities/')) {
    const slug = cleanPath.replace('/activities/', '');
    const matched = EXPERIENCE_LIST.find((item) => item.id === slug);
    return {
      page: 'activity-output',
      activityId: matched?.id ?? EXPERIENCE_LIST[0].id,
    };
  }

  return { page: 'home' };
}

function PortfolioShell() {
  const { theme, toggleTheme } = useTheme();
  const [route, setRoute] = useState<RouteState>(resolveRouteFromPath);
  const [loadedUpToIndex, setLoadedUpToIndex] = useState(0);
  const [showAllActivities, setShowAllActivities] = useState(false);
  const savedActivityScrollYRef = useRef<number | null>(null);
  const savedTechStackScrollYRef = useRef<number | null>(null);
  const pendingScrollRef = useRef<{
    target: string | number;
    requiredSectionId?: string;
    immediate?: boolean;
  } | null>(null);
  const prevPageRef = useRef<RouteState['page']>(route.page);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onPopState = () => {
      const nextRoute = resolveRouteFromPath();
      if (nextRoute.page === 'home' && prevPageRef.current === 'activity-output') {
        setLoadedUpToIndex((prev) => Math.max(prev, 3));
        pendingScrollRef.current = {
          target: savedActivityScrollYRef.current ?? '#experience',
          requiredSectionId: 'experience',
          immediate: true,
        };
      } else if (
        nextRoute.page === 'home' &&
        prevPageRef.current === 'tech-stack'
      ) {
        setLoadedUpToIndex((prev) => Math.max(prev, 1));
        pendingScrollRef.current = {
          target: savedTechStackScrollYRef.current ?? '#about',
          requiredSectionId: 'about',
          immediate: true,
        };
      }
      setRoute(nextRoute);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    prevPageRef.current = route.page;
  }, [route.page]);

  useEffect(() => {
    const onForceLoad = (event: Event) => {
      const target = (event as CustomEvent<string>).detail;
      const targetId = target?.replace(/^#/, '');
      const idx = SECTION_ORDER.indexOf(targetId);
      if (idx > 0) {
        setLoadedUpToIndex((prev) => Math.max(prev, idx));
      }
    };
    window.addEventListener('portfolio:force-load', onForceLoad);
    return () => window.removeEventListener('portfolio:force-load', onForceLoad);
  }, []);

  useEffect(() => {
    if (route.page !== 'home' || !pendingScrollRef.current) return;
    const { target, requiredSectionId, immediate } = pendingScrollRef.current;
    const targetId =
      requiredSectionId ??
      (typeof target === 'string' ? target.replace(/^#/, '') : 'hero');
    const targetIdx = SECTION_ORDER.indexOf(targetId);

    let rafId = 0;
    let attempts = 0;

    const tryScrollWhenReady = () => {
      attempts += 1;
      const requiredIds =
        targetIdx > 0 ? SECTION_ORDER.slice(0, targetIdx + 1) : [targetId];
      const allSectionsMounted = requiredIds.every(
        (id) => document.querySelector(`section#${id}`) !== null
      );

      if (allSectionsMounted || attempts >= 90) {
        pendingScrollRef.current = null;
        scrollTo(target, { immediate });
        return;
      }

      rafId = window.requestAnimationFrame(tryScrollWhenReady);
    };

    rafId = window.requestAnimationFrame(tryScrollWhenReady);
    return () => window.cancelAnimationFrame(rafId);
  }, [route, scrollTo]);

  const handleOpenTechStack = useCallback(() => {
    savedTechStackScrollYRef.current = window.scrollY;
    if (window.location.pathname !== '/tech-stack') {
      window.history.pushState({ page: 'tech-stack' }, '', '/tech-stack');
    }
    setRoute({ page: 'tech-stack' });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleOpenActivityOutput = useCallback((activityId: string) => {
    savedActivityScrollYRef.current = window.scrollY;
    const nextPath = `/activities/${activityId}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState(
        { page: 'activity-output', activityId },
        '',
        nextPath
      );
    }
    setRoute({ page: 'activity-output', activityId });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigate = useCallback(
    (href: string, immediate = false) => {
      const targetId = href.replace(/^#/, '');
      const idx = SECTION_ORDER.indexOf(targetId);
      if (idx > 0) {
        setLoadedUpToIndex((prev) => Math.max(prev, idx));
      }

      if (route.page !== 'home') {
        if (window.location.pathname !== '/') {
          window.history.pushState({ page: 'home' }, '', '/');
        }
        pendingScrollRef.current = { target: href, immediate };
        setRoute({ page: 'home' });
        return;
      }

      scrollTo(href, { immediate });
    },
    [route.page, scrollTo]
  );

  const handleBackToAbout = useCallback(() => {
    setLoadedUpToIndex((prev) => Math.max(prev, 1));
    if (window.location.pathname !== '/') {
      window.history.pushState({ page: 'home' }, '', '/');
    }
    pendingScrollRef.current = {
      target: savedTechStackScrollYRef.current ?? '#about',
      requiredSectionId: 'about',
      immediate: true,
    };
    setRoute({ page: 'home' });
  }, []);

  const handleBackToActivities = useCallback(() => {
    setLoadedUpToIndex((prev) => Math.max(prev, 3));
    if (window.location.pathname !== '/') {
      window.history.pushState({ page: 'home' }, '', '/');
    }
    pendingScrollRef.current = {
      target: savedActivityScrollYRef.current ?? '#experience',
      requiredSectionId: 'experience',
      immediate: true,
    };
    setRoute({ page: 'home' });
  }, []);

  const forcedActiveNavId =
    route.page === 'tech-stack'
      ? 'about'
      : route.page === 'activity-output'
        ? 'experience'
        : undefined;

  return (
    <div className="relative min-h-screen bg-[#F4F6FB] text-[#0F172B] transition-colors duration-300 dark:bg-[#060A15] dark:text-slate-100">
      {/* Ambient Liquid Glass Refraction Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-[16%] -left-[10%] h-[520px] w-[520px] rounded-full bg-[#4F39F6]/[0.11] blur-[110px] dark:bg-[#4F39F6]/[0.2]" />
        <div className="absolute top-[24%] -right-[12%] h-[540px] w-[540px] rounded-full bg-[#38BDF8]/[0.12] blur-[120px] dark:bg-[#38BDF8]/[0.12]" />
        <div className="absolute top-[58%] left-[12%] h-[460px] w-[460px] rounded-full bg-[#A855F7]/[0.1] blur-[120px] dark:bg-[#7C3AED]/[0.16]" />
        <div className="absolute -bottom-[14%] right-[16%] h-[500px] w-[500px] rounded-full bg-[#6366F1]/[0.11] blur-[120px] dark:bg-[#4F39F6]/[0.18]" />
      </div>

      <FloatingNavRail
        forcedActiveId={forcedActiveNavId}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="relative z-10">
        {route.page === 'tech-stack' ? (
          <Suspense
            fallback={
              <div className="flex min-h-[75vh] items-center justify-center pt-32">
                <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#4F39F6]/20 border-t-[#4F39F6]" />
              </div>
            }
          >
            <TechStackPage onBack={handleBackToAbout} />
          </Suspense>
        ) : route.page === 'activity-output' ? (
          <Suspense
            fallback={
              <div className="flex min-h-[75vh] items-center justify-center pt-32">
                <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#4F39F6]/20 border-t-[#4F39F6]" />
              </div>
            }
          >
            <ActivityOutputPage
              activityId={route.activityId}
              onBack={handleBackToActivities}
            />
          </Suspense>
        ) : (
          <>
            <HeroSection />

            <LazySection
              id="about"
              minHeightClass="min-h-[620px]"
              forceLoad={loadedUpToIndex >= 1}
            >
              <AboutSection onOpenTechStack={handleOpenTechStack} />
            </LazySection>

            <LazySection
              id="creative-flow"
              minHeightClass="min-h-[560px]"
              forceLoad={loadedUpToIndex >= 2}
            >
              <CreativeFlowSection />
            </LazySection>

            <LazySection
              id="experience"
              minHeightClass="min-h-[640px]"
              forceLoad={loadedUpToIndex >= 3}
            >
              <ExperienceSection
                onSelectActivity={handleOpenActivityOutput}
                showAll={showAllActivities}
                onToggleShowAll={() => setShowAllActivities((prev) => !prev)}
              />
            </LazySection>

            <LazySection
              id="project-prompt"
              minHeightClass="min-h-[320px]"
              forceLoad={loadedUpToIndex >= 4}
            >
              <ProjectPromptSection />
            </LazySection>

            <LazySection
              id="contact"
              minHeightClass="min-h-[420px]"
              forceLoad={loadedUpToIndex >= 4}
            >
              <ContactSection />
            </LazySection>
          </>
        )}
      </main>

      <div className="relative z-10">
        <LazySection
          id="footer-shell"
          minHeightClass="min-h-[88px]"
          forceLoad={route.page !== 'home' || loadedUpToIndex >= 4}
        >
          <Footer />
        </LazySection>
      </div>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <PortfolioShell />
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

export default App;
