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
            start: 'top 88%',
            end: 'top 52%',
            scrub: 0.75,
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
        {/* Top Row: 02 Badge + Stacked Two-Tone Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-[1060px]"
        >
          <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#020207] text-xs font-extrabold tracking-tight text-white lg:mb-0 lg:absolute lg:top-2 lg:left-0">
            02
          </span>

          <h2 className="text-center text-[3rem] font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-[4.25rem] md:text-[5rem]">
            <span className="block bg-[linear-gradient(180deg,#000_35%,#1E165C_100%)] bg-clip-text text-transparent">
              Creative
            </span>
            <span className="creative-flow-sub block">Flow</span>
          </h2>
        </motion.div>

        {/* Desktop: Fanned Overlapping Light Cards Arc */}
        <div
          ref={fanContainerRef}
          className="mt-14 hidden items-end justify-center pt-12 pb-12 lg:flex"
        >
          {CREATIVE_FLOW_CARDS.map((card, idx) => (
            <div
              key={card.id}
              style={{
                transform: `translateY(${card.offsetY}px) rotate(${card.rotateDeg}deg)`,
                zIndex: idx === 2 ? 3 : idx === 1 || idx === 3 ? 2 : 1,
              }}
              className="creative-fan-card group relative -mx-1 first:ml-0 last:mr-0 hover:!z-20"
            >
              <div
                style={{ backgroundColor: card.bgColor }}
                className="flex h-[310px] w-[204px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/80 px-7 py-5 shadow-[0_18px_40px_-18px_rgba(15,23,43,0.14)] transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-4 group-hover:scale-[1.03] group-hover:shadow-[0_28px_50px_-14px_rgba(15,23,43,0.2)] xl:h-[340px] xl:w-[244px]"
              >
                <div className="flex flex-1 items-center justify-center overflow-hidden p-2">
                  <img
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full max-h-[168px] w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>

                <div className="pt-2">
                  <h3 className="text-[16px] font-extrabold tracking-tight text-[#140F3F]">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#0F172B]/75">
                    {card.description}
                  </p>
                </div>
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
              className={`flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/80 p-5 shadow-[0_14px_30px_-14px_rgba(15,23,43,0.12)] ${
                idx === 4 ? 'sm:col-span-2' : ''
              }`}
            >
              <div className="flex flex-1 items-center justify-center overflow-hidden py-2">
                <img
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-28 w-auto object-contain"
                />
              </div>

              <div className="pt-2">
                <h3 className="text-[16px] font-extrabold tracking-tight text-[#140F3F]">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#0F172B]/75">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
