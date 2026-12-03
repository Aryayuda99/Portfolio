import { Activity, Code2, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPERIENCE_LIST } from '../data/experience';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10 lg:pr-28">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center text-3xl font-extrabold tracking-[-0.025em] text-[#140F3F] sm:text-4xl md:text-[2.75rem]"
        >
          Experience &amp; Activities
        </motion.h2>

        <div className="mt-14 space-y-8">
          {EXPERIENCE_LIST.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="card-elevated card-elevated-hover rounded-[28px] border border-slate-100/90 p-6 sm:p-9"
            >
              {/* Card Header */}
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0F172B] text-base font-extrabold tracking-tight text-white shadow-sm sm:h-16 sm:w-16">
                    {exp.logoMonogram}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full bg-[#4020F6]/8 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#4020F6]">
                        {exp.employmentType}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-slate-500">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#020207] sm:text-2xl">
                      {exp.company}
                    </h3>

                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      <span>{exp.location}</span>
                    </p>
                  </div>
                </div>

                <div className="md:text-right">
                  <div className="inline-block">
                    <span className="text-base font-extrabold tracking-tight text-[#020207] sm:text-lg">
                      {exp.role}
                    </span>
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.25 }}
                      className="mt-1.5 h-[2.5px] w-full origin-left rounded-full bg-[#4020F6]"
                    />
                  </div>
                </div>
              </div>

              {/* Summary Quote Box */}
              <div className="mt-6 rounded-2xl bg-[#F7F9FC] px-5 py-4">
                <p className="text-sm leading-relaxed text-[#0F172B]/80">
                  &ldquo;{exp.summaryQuote}&rdquo;
                </p>
              </div>

              {/* Achievements & Tech Stack Split */}
              <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-[1.35fr_1fr]">
                <div>
                  <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#211866]">
                    <Activity className="h-3.5 w-3.5 text-[#4020F6]" />
                    <span>Pencapaian Utama</span>
                  </h4>

                  <ul className="mt-3.5 space-y-2.5">
                    {exp.achievements.map((item, aIdx) => (
                      <li
                        key={aIdx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed font-medium text-[#0F172B]/85 sm:text-[13px]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4020F6]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#211866]">
                    <Code2 className="h-3.5 w-3.5 text-[#4020F6]" />
                    <span>Tech Stack</span>
                  </h4>

                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center rounded-xl border border-[#4020F6]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#211866]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
