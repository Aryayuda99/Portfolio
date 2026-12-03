import { motion } from 'motion/react';
import { BentoCard } from '../components/common/BentoCard';
import { CodeTypingShowcase } from '../components/common/CodeTypingShowcase';
import { TECH_STACK_ROWS } from '../data/skills';

export function SkillsBentoSection() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10 lg:pr-28">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center text-3xl font-extrabold tracking-[-0.025em] text-[#140F3F] sm:text-4xl md:text-[2.75rem] lg:text-left"
        >
          Skills &amp; Technologies
        </motion.h2>

        {/* Asymmetric Bento Grid matching reference-design.png */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[250px_280px]"
        >
          {/* Top-Left Empty Card 1 (kosongkan dulu per user request) */}
          <BentoCard className="min-h-[210px] p-7 lg:min-h-0" />

          {/* Top-Center Empty Card 2 (kosongkan dulu per user request) */}
          <BentoCard className="min-h-[210px] p-7 lg:min-h-0" />

          {/* Right Tall Card: Live Auto-Typing Code Animation */}
          <BentoCard className="min-h-[380px] overflow-hidden md:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1">
            <CodeTypingShowcase />
          </BentoCard>

          {/* Bottom-Left Wide Card: Tech Stack Marquee */}
          <BentoCard className="marquee-group flex min-h-[260px] flex-col justify-between overflow-hidden py-7 md:col-span-2 lg:col-start-1 lg:row-start-2">
            <div className="flex flex-col gap-3.5 overflow-hidden">
              {TECH_STACK_ROWS.map((row, rowIndex) => {
                const isReverse = rowIndex % 2 === 1;
                const doubledItems = [...row, ...row];
                return (
                  <div key={rowIndex} className="flex overflow-hidden py-1">
                    <div
                      className={`flex shrink-0 items-center gap-3.5 pr-3.5 ${
                        isReverse
                          ? 'animate-marquee-right'
                          : 'animate-marquee-left'
                      }`}
                    >
                      {doubledItems.map((item, itemIdx) => (
                        <span
                          key={`${item.name}-${itemIdx}`}
                          className="pill-surface inline-flex h-11 shrink-0 items-center rounded-full border border-slate-100 px-6 text-sm font-semibold text-[#140F3F] whitespace-nowrap"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 px-7">
              <span className="text-xl font-bold tracking-tight text-[#140F3F]">
                Tech Stack
              </span>
            </div>
          </BentoCard>
        </motion.div>
      </div>
    </section>
  );
}
