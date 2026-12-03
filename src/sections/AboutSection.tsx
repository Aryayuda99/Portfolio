import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_ORBS, PROFILE_DATA } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const orbRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const orbs = orbRefs.current.filter(
        (el): el is HTMLDivElement => el !== null
      );

      // Helper to calculate exact delta from each orb's final position to the section center
      const getCenterDelta = (orbEl: HTMLElement) => {
        const sRect = sectionEl.getBoundingClientRect();
        const oRect = orbEl.getBoundingClientRect();
        const currentTx = Number(gsap.getProperty(orbEl, 'x')) || 0;
        const currentTy = Number(gsap.getProperty(orbEl, 'y')) || 0;
        const baseCenterX = oRect.left - currentTx + oRect.width / 2;
        const baseCenterY = oRect.top - currentTy + oRect.height / 2;
        const targetCenterX = sRect.left + sRect.width / 2;
        const targetCenterY = sRect.top + sRect.height / 2;
        return {
          x: targetCenterX - baseCenterX,
          y: targetCenterY - baseCenterY,
        };
      };

      // Timeline: starts with all 8 orbs converged as 1 at the center, then spreads outward
      const spreadTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 76%',
          end: 'center 48%',
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });

      spreadTl
        .from(
          orbs,
          {
            x: (_i, target: HTMLElement) => getCenterDelta(target).x,
            y: (_i, target: HTMLElement) => getCenterDelta(target).y,
            scale: 0.85,
            opacity: 0.65,
            ease: 'power3.out',
            stagger: {
              amount: 0.14,
              from: 'center',
            },
          },
          0
        )
        .from(
          textRef.current,
          {
            opacity: 0,
            y: 26,
            scale: 0.97,
            ease: 'power2.out',
          },
          0.18
        );

      // Gentle ambient float on inner orb layer so it doesn't conflict with ScrollTrigger x/y
      orbs.forEach((orb, idx) => {
        const inner = orb.firstElementChild;
        if (!inner) return;
        gsap.to(inner, {
          y: idx % 2 === 0 ? -10 : 10,
          x: idx % 3 === 0 ? 6 : -6,
          duration: 3.2 + (idx % 4) * 0.65,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative flex min-h-[760px] items-center justify-center overflow-hidden py-32 sm:min-h-[820px] sm:py-40 lg:min-h-[880px]"
    >
      <div className="relative mx-auto flex h-[540px] w-full max-w-[1140px] items-center justify-center px-6 sm:h-[600px] lg:pr-24">
        {/* 8 Abstract Floating Orbs */}
        {ABOUT_ORBS.map((orb, idx) => (
          <div
            key={orb.id}
            ref={(el) => {
              orbRefs.current[idx] = el;
            }}
            aria-hidden="true"
            className={`pointer-events-none absolute ${orb.desktopPosClass} ${
              orb.hideOnMobile ? 'hidden sm:block' : ''
            }`}
          >
            <div
              className={`${orb.sizeClass} rounded-full bg-gradient-to-br from-[#E2E4E9] via-[#D9D9D9] to-[#CFD2D8] shadow-[inset_0_2px_6px_rgba(255,255,255,0.65),0_12px_30px_-14px_rgba(15,23,43,0.12)]`}
            />
          </div>
        ))}

        {/* Centered Bio Content */}
        <div
          ref={textRef}
          className="relative z-10 mx-auto max-w-[620px] text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-[#211866] sm:text-4xl md:text-[2.75rem]">
            {PROFILE_DATA.aboutTitle}
          </h2>
          <p className="mt-5 text-base font-normal leading-[1.75] text-[#0F172B]/85 sm:text-lg">
            {PROFILE_DATA.aboutBio}
          </p>
        </div>
      </div>
    </section>
  );
}
