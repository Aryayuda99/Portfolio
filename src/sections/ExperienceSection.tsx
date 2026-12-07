import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { EXPERIENCE_LIST } from '../data/experience';

const INITIAL_VISIBLE_COUNT = 3;

interface ExperienceSectionProps {
  onSelectActivity?: (id: string) => void;
  showAll?: boolean;
  onToggleShowAll?: () => void;
}

export function ExperienceSection({
  onSelectActivity,
  showAll: controlledShowAll,
  onToggleShowAll,
}: ExperienceSectionProps) {
  const [internalShowAll, setInternalShowAll] = useState(false);
  const showAll = controlledShowAll ?? internalShowAll;

  const handleToggleShowAll = () => {
    if (onToggleShowAll) {
      onToggleShowAll();
      return;
    }
    setInternalShowAll((prev) => !prev);
  };

  const visibleActivities = showAll
    ? EXPERIENCE_LIST
    : EXPERIENCE_LIST.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-12">
        {/* Top Header: 03 Badge + Activities Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-4"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#020207] text-xs font-extrabold tracking-tight text-white dark:bg-white dark:text-[#020207]">
            03
          </span>

          <h2 className="about-title-gradient font-poppins inline-block pb-1 text-[2.25rem] font-extrabold tracking-[-0.025em] sm:text-[2.75rem]">
            Activities
          </h2>
        </motion.div>

        {/* Alternating Center-Spine Timeline */}
        <div className="relative mt-12 sm:mt-14">
          {/* Center vertical timeline spine (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-1/2 hidden w-[1.5px] -translate-x-1/2 bg-slate-300/80 dark:bg-slate-700/80 lg:block"
          />

          <div className="space-y-8 lg:space-y-12">
            {visibleActivities.map((item, idx) => {
              const isRight = idx % 2 === 1;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative grid grid-cols-1 items-center lg:grid-cols-2 lg:gap-16"
                >
                  {/* Timeline center node dot */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#020207] ring-4 ring-[#FAFAFA] dark:bg-[#8B7CFF] dark:ring-[#070B16] lg:block"
                  />

                  <article
                    onClick={() => onSelectActivity?.(item.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectActivity?.(item.id);
                      }
                    }}
                    aria-label={`Lihat halaman output proyek ${item.projectName}`}
                    className={`card-elevated card-elevated-hover group cursor-pointer rounded-[26px] border border-slate-100/90 p-6 transition-all hover:border-[#4F39F6]/30 sm:p-8 dark:border-white/10 dark:hover:border-[#8B7CFF]/45 ${
                      isRight ? 'lg:col-start-2 lg:text-right' : 'lg:col-start-1'
                    }`}
                  >
                    {/* Card Header: Date + Arrow Output Trigger */}
                    <div
                      className={`flex items-center justify-between gap-3 ${
                        isRight ? 'lg:flex-row-reverse' : ''
                      }`}
                    >
                      <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {item.date}
                      </span>

                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4F39F6]/10 text-[#4F39F6] transition-all duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#4F39F6] group-hover:text-white dark:bg-[#8B7CFF]/15 dark:text-[#A598FF] dark:group-hover:bg-[#8B7CFF] dark:group-hover:text-[#070B16]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    {/* Role / Jabatan */}
                    <h3 className="mt-3 text-lg font-extrabold tracking-tight text-[#020207] sm:text-xl dark:text-white">
                      {item.role}
                    </h3>

                    {/* Project Name */}
                    <p className="mt-1.5 text-sm font-bold leading-snug text-[#1B1464] dark:text-[#A598FF]">
                      {item.projectName}
                    </p>

                    {/* Description */}
                    <p className="mt-3 text-[13px] leading-[1.72] text-[#475569] sm:text-[13.5px] dark:text-slate-300">
                      {item.description}
                    </p>

                    {/* Team */}
                    <div className="mt-5">
                      <div
                        className={`inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#4F39F6] dark:text-[#A598FF] ${
                          isRight ? 'lg:flex-row-reverse' : ''
                        }`}
                      >
                        <Users className="h-3.5 w-3.5" />
                        <span>Team</span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#140F3F] dark:text-slate-200">
                        {item.teamCount}
                      </p>
                    </div>

                    {/* Tech Stack */}
                    <div className="mt-4">
                      <div
                        className={`inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#4F39F6] dark:text-[#A598FF] ${
                          isRight ? 'lg:flex-row-reverse' : ''
                        }`}
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Tech Stack</span>
                      </div>

                      <div
                        className={`mt-2 flex flex-wrap gap-1.5 ${
                          isRight ? 'lg:justify-end' : ''
                        }`}
                      >
                        {item.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center rounded-full border border-[#4F39F6]/20 bg-white px-3 py-1 text-[11px] font-semibold text-[#140F3F] dark:border-[#8B7CFF]/25 dark:bg-[#161F38] dark:text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Show More / Show Less Toggle (After first 3 activities) */}
        {EXPERIENCE_LIST.length > INITIAL_VISIBLE_COUNT && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={handleToggleShowAll}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-xs font-bold text-[#140F3F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4F39F6]/40 hover:text-[#4F39F6] dark:border-white/15 dark:bg-[#0F1629] dark:text-slate-100 dark:hover:border-[#8B7CFF]/50 dark:hover:text-[#A598FF] cursor-pointer"
            >
              <span>{showAll ? 'Show Less' : 'Show More'}</span>
              {showAll ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
