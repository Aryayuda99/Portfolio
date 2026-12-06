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
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#020207] text-xs font-extrabold tracking-tight text-white">
              01
            </span>

            <h2 className="mt-4 text-[2.25rem] font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-[2.75rem]">
              <span className="block text-[#020207]">Tentang</span>
              <span className="block text-[#3F2DE0]">Arya Yuda.</span>
            </h2>

            <div className="mt-5 space-y-4 text-[14.5px] leading-[1.75] text-[#0F172B]/85 sm:text-[15px]">
              {PROFILE_DATA.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Row 1 Right: Dark Navy Card with Live Coding Animation */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 overflow-hidden rounded-[28px] bg-[#0B132B] shadow-[0_24px_60px_-16px_rgba(11,19,43,0.28)] lg:col-span-5"
          >
            <CodeTypingShowcase />
          </motion.div>

          {/* Row 2 Left: Socrates Quote & Reflection */}
          <BentoCard className="flex min-w-0 flex-col justify-center p-6 sm:p-8 lg:col-span-5">
            <div className="text-[14px] leading-[1.72] text-[#0F172B]/85 sm:text-[14.5px]">
              <p className="font-semibold text-[#0F172B]">
                {ABOUT_QUOTE.quote}{' '}
                <span className="font-medium text-[#475569]">{ABOUT_QUOTE.author}</span>
              </p>
              <p className="mt-3">{ABOUT_QUOTE.description}</p>
            </div>
          </BentoCard>

          {/* Row 2 Right: Clickable Tech Stack Marquee Card */}
          <div
            onClick={onOpenTechStack}
            className="group/tech cursor-pointer lg:col-span-7"
          >
            <BentoCard className="marquee-group flex h-full min-w-0 flex-col justify-between gap-5 overflow-hidden py-6 transition-colors group-hover/tech:border-[#4F39F6]/25">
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
                            className="pill-surface inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-slate-100 px-3.5 text-[13px] font-semibold text-[#140F3F] whitespace-nowrap"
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
                  className="inline-flex items-center gap-2.5 text-left text-xl font-bold tracking-tight text-[#1B1464] transition-colors group-hover/tech:text-[#4F39F6] cursor-pointer"
                >
                  <span>Tech Stack</span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#4F39F6]/10 text-[#4F39F6] transition-transform duration-250 group-hover/tech:translate-x-0.5 group-hover/tech:-translate-y-0.5 group-hover/tech:bg-[#4F39F6] group-hover/tech:text-white">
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
