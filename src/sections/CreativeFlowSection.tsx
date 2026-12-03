import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { CREATIVE_FLOW_CARDS } from '../data/services';

gsap.registerPlugin(ScrollTrigger);

export function CreativeFlowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const fanContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fanEl = fanContainerRef.current;
    if (!fanEl) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.creative-fan-card');
        const centerIndex = (cards.length - 1) / 2;

        gsap.from(cards, {
          x: (i) => (centerIndex - i) * 145,
          y: 65,
          rotation: 0,
          scale: 0.9,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.05,
          scrollTrigger: {
            trigger: fanEl,
            start: 'top 80%',
            end: 'top 40%',
            scrub: 0.85,
          },
        });
      });
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="creative-flow"
      className="relative overflow-hidden py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1220px] px-6 sm:px-10">
        {/* Stacked Two-Tone Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h2 className="text-[3rem] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-[4.25rem] md:text-[5rem]">
            <span className="block text-[#020207]">Creative</span>
            <span className="creative-flow-sub block">Flow</span>
          </h2>
        </motion.div>

        {/* Desktop: Fanned Overlapping Pastel Cards Arc */}
        <div
          ref={fanContainerRef}
          className="mt-16 hidden items-end justify-center pt-10 pb-8 lg:flex"
        >
          {CREATIVE_FLOW_CARDS.map((card, idx) => (
            <div
              key={card.id}
              style={{
                transform: `translateY(${card.offsetY}px) rotate(${card.rotateDeg}deg)`,
                zIndex: idx === 2 ? 3 : idx === 1 || idx === 3 ? 2 : 1,
              }}
              className="creative-fan-card group -mx-3 first:ml-0 last:mr-0"
            >
              <div
                style={{ backgroundColor: card.bgColor }}
                className="flex h-[320px] w-[240px] flex-col justify-end rounded-[28px] p-6 shadow-[0_20px_40px_-18px_rgba(15,23,43,0.16)] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5 group-hover:scale-[1.03] group-hover:shadow-[0_28px_50px_-14px_rgba(15,23,43,0.22)] xl:h-[345px] xl:w-[258px]"
              >
                <h3 className="text-lg font-extrabold tracking-tight text-[#140F3F]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#0F172B]/80">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Mobile: Clean Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
          {CREATIVE_FLOW_CARDS.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              style={{ backgroundColor: card.bgColor }}
              className={`flex min-h-[190px] flex-col justify-end rounded-[24px] p-6 shadow-[0_14px_30px_-14px_rgba(15,23,43,0.12)] ${
                idx === 4 ? 'sm:col-span-2' : ''
              }`}
            >
              <h3 className="text-lg font-extrabold tracking-tight text-[#140F3F]">
                {card.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#0F172B]/80">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
