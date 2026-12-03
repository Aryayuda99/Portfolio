import { MotionConfig } from 'motion/react';
import { FloatingNavRail } from './components/layout/FloatingNavRail';
import { Footer } from './components/layout/Footer';
import { SmoothScrollProvider } from './components/layout/SmoothScrollProvider';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { CreativeFlowSection } from './sections/CreativeFlowSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { SkillsBentoSection } from './sections/SkillsBentoSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="relative min-h-screen bg-[#FAFAFA] text-[#0F172B]">
          <FloatingNavRail />

          <main>
            <HeroSection />
            <AboutSection />
            <CreativeFlowSection />
            <SkillsBentoSection />
            <ExperienceSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

export default App;
