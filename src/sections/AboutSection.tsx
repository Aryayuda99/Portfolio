import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BentoCard } from '../components/common/BentoCard';
import { CodeTypingShowcase } from '../components/common/CodeTypingShowcase';
import { TechStackIcon } from '../components/common/TechStackIcon';
import { PROFILE_DATA } from '../data/profile';
import { ABOUT_QUOTE, TECH_STACK_ROWS } from '../data/skills';

interface AboutSectionProps {
  onOpenTechStack?: () => void;
}

export function AboutSection({ onOpenTechStack }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-12">
        {/* Revised 2x2 Asymmetric Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Row 1 Left: 01 Badge + Stacked "Tentang / Arya Yuda." + Bio Paragraphs */}
          <div className="flex min-w-0 flex-col justify-center pr-0 lg:col-span-7 lg:pr-6">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#020207] text-xs font-extrabold tracking-tight text-white dark:bg-white dark:text-[#020207]">
              01
            </span>

            <h2 className="about-heading-gradient mt-4 w-full max-w-[683px] text-[2.25rem] font-black leading-[1.15] tracking-[-0.02em] sm:text-[56px] sm:leading-[65px]">
              Tentang
              <br />
              Arya Yuda.
            </h2>

            <div className="mt-5 space-y-4 text-[14.5px] leading-[1.75] text-[#0F172B]/85 sm:text-[15px] dark:text-slate-300">
              {PROFILE_DATA.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Row 1 Right: Smoked Dark Liquid Glass Card with Live Coding Animation */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 overflow-hidden rounded-[28px] border border-white/20 bg-[#0B132B]/85 shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_24px_60px_-16px_rgba(11,19,43,0.34)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/15 dark:bg-[#0B132B]/75 lg:col-span-5"
          >
            <CodeTypingShowcase />
          </motion.div>

          {/* Row 2 Left: Socrates Quote & Reflection */}
          <BentoCard className="flex min-w-0 flex-col justify-center p-6 sm:p-8 lg:col-span-5">
            <div className="text-[14px] leading-[1.72] text-[#0F172B]/85 sm:text-[14.5px] dark:text-slate-300">
              <p className="font-semibold text-[#0F172B] dark:text-white">
                {ABOUT_QUOTE.quote}{' '}
                <span className="font-medium text-[#475569] dark:text-slate-400">
                  {ABOUT_QUOTE.author}
                </span>
              </p>
              <p className="mt-3">{ABOUT_QUOTE.description}</p>
            </div>
          </BentoCard>

          {/* Row 2 Right: Clickable Tech Stack Marquee Card */}
          <div
            onClick={onOpenTechStack}
            className="group/tech cursor-pointer lg:col-span-7"
          >
            <BentoCard className="marquee-group flex h-full min-w-0 flex-col justify-between gap-5 overflow-hidden py-6 transition-colors group-hover/tech:border-[#4F39F6]/25 dark:group-hover/tech:border-[#8B7CFF]/40">
              <div className="flex flex-col gap-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
                {TECH_STACK_ROWS.map((row, rowIndex) => {
                  const isReverse = rowIndex % 2 === 1;
                  const doubledItems = [...row, ...row];
                  return (
                    <div key={rowIndex} className="flex overflow-hidden py-1">
                      <div
                        className={`flex shrink-0 items-center gap-3 pr-3 ${
                          isReverse ? 'animate-marquee-right' : 'animate-marquee-left'
                        }`}
                      >
                        {doubledItems.map((item, itemIdx) => (
                          <span
                            key={`${item.id}-${itemIdx}`}
                            className="pill-surface inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-3.5 text-[13px] font-semibold text-[#140F3F] whitespace-nowrap dark:text-slate-100"
                          >
                            <TechStackIcon id={item.id} className="h-4.5 w-4.5 shrink-0" />
                            <span>{item.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="px-6 sm:px-8">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenTechStack?.();
                  }}
                  aria-label="Lihat halaman Tech Stack"
                  className="inline-flex items-center gap-2.5 text-left text-xl font-bold tracking-tight text-[#1B1464] transition-colors group-hover/tech:text-[#4F39F6] dark:text-white dark:group-hover/tech:text-[#A598FF] cursor-pointer"
                >
                  <span>Tech Stack</span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#4F39F6]/10 text-[#4F39F6] transition-transform duration-250 group-hover/tech:translate-x-0.5 group-hover/tech:-translate-y-0.5 group-hover/tech:bg-[#4F39F6] group-hover/tech:text-white dark:bg-[#8B7CFF]/15 dark:text-[#A598FF] dark:group-hover/tech:bg-[#8B7CFF] dark:group-hover/tech:text-[#070B16]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </BentoCard>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
