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
const ContactSection = lazy(() =>
  import('./sections/ContactSection').then((m) => ({
    default: m.ContactSection,
  }))
);
const Footer = lazy(() =>
  import('./components/layout/Footer').then((m) => ({ default: m.Footer }))
);
const TechStackPage = lazy(() => import('./pages/TechStackPage'));

type ActivePage = 'home' | 'tech-stack';

const SECTION_ORDER = ['hero', 'about', 'creative-flow', 'experience', 'contact'];

function resolvePageFromPath(): ActivePage {
  if (typeof window === 'undefined') return 'home';
  return window.location.pathname.replace(/\/+$/, '') === '/tech-stack'
    ? 'tech-stack'
    : 'home';
}

function PortfolioShell() {
  const [activePage, setActivePage] = useState<ActivePage>(resolvePageFromPath);
  const [loadedUpToIndex, setLoadedUpToIndex] = useState(0);
  const pendingScrollRef = useRef<string | null>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onPopState = () => {
      setActivePage(resolvePageFromPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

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
    if (activePage !== 'home' || !pendingScrollRef.current) return;
    const target = pendingScrollRef.current;
    pendingScrollRef.current = null;

    const timer = window.setTimeout(() => {
      scrollTo(target);
    }, 90);
    return () => window.clearTimeout(timer);
  }, [activePage, scrollTo]);

  const handleOpenTechStack = useCallback(() => {
    if (window.location.pathname !== '/tech-stack') {
      window.history.pushState({ page: 'tech-stack' }, '', '/tech-stack');
    }
    setActivePage('tech-stack');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigate = useCallback(
    (href: string) => {
      const targetId = href.replace(/^#/, '');
      const idx = SECTION_ORDER.indexOf(targetId);
      if (idx > 0) {
        setLoadedUpToIndex((prev) => Math.max(prev, idx));
      }

      if (activePage === 'tech-stack') {
        if (window.location.pathname !== '/') {
          window.history.pushState({ page: 'home' }, '', '/');
        }
        pendingScrollRef.current = href;
        setActivePage('home');
        return;
      }

      scrollTo(href);
    },
    [activePage, scrollTo]
  );

  const handleBackToAbout = useCallback(() => {
    handleNavigate('#about');
  }, [handleNavigate]);

  return (
    <div className="relative min-h-screen bg-[#FAFAFA] text-[#0F172B]">
      <FloatingNavRail
        forcedActiveId={activePage === 'tech-stack' ? 'about' : undefined}
        onNavigate={handleNavigate}
      />

      <main>
        {activePage === 'tech-stack' ? (
          <Suspense
            fallback={
              <div className="flex min-h-[75vh] items-center justify-center pt-32">
                <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#4F39F6]/20 border-t-[#4F39F6]" />
              </div>
            }
          >
            <TechStackPage onBack={handleBackToAbout} />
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
              <ExperienceSection />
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

      <LazySection
        id="footer-shell"
        minHeightClass="min-h-[88px]"
        forceLoad={activePage === 'tech-stack' || loadedUpToIndex >= 4}
      >
        <Footer />
      </LazySection>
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
