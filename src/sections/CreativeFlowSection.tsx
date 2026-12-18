import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Code2,
  Maximize2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CREATIVE_FLOW_CATEGORIES } from '../data/services';
import type {
  CreativeFlowCategoryId,
  CreativeFlowProject,
} from '../types/portfolio';

export function CreativeFlowSection() {
  const [activeTab, setActiveTab] = useState<CreativeFlowCategoryId>('web-dev');
  const [selectedProject, setSelectedProject] =
    useState<CreativeFlowProject | null>(null);

  const currentCategory =
    CREATIVE_FLOW_CATEGORIES.find((c) => c.id === activeTab) ??
    CREATIVE_FLOW_CATEGORIES[0];

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const handleChangeTab = (categoryId: CreativeFlowCategoryId) => {
    setActiveTab(categoryId);
    setSelectedProject(null);
  };

  const gridClassName = (() => {
    const count = currentCategory.projects.length;
    if (count === 1) {
      return 'mx-auto grid max-w-[300px] grid-cols-1 gap-5';
    }
    if (count <= 3) {
      return 'mx-auto grid max-w-[960px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3';
    }
    return 'grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4';
  })();

  const viewKey = selectedProject
    ? `detail-${selectedProject.id}`
    : `grid-${currentCategory.id}`;

  return (
    <section
      id="creative-flow"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-12">
        {/* Top Header: 02 Badge + Creative Flow Title (Matching Activities) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-4"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#020207] text-xs font-extrabold tracking-tight text-white dark:bg-white dark:text-[#020207]">
            02
          </span>

          <h2 className="about-title-gradient font-poppins inline-block pb-1 text-[2.25rem] font-extrabold tracking-[-0.025em] sm:text-[2.75rem]">
            Creative Flow
          </h2>
        </motion.div>

        {/* Recessed Segmented Control */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex justify-center sm:mt-12"
        >
          <div
            role="tablist"
            aria-label="Kategori Creative Flow"
            className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-slate-200/80 bg-[#EFF2F7] p-1.5 dark:border-white/10 dark:bg-[#131B31]"
          >
            {CREATIVE_FLOW_CATEGORIES.map((category) => {
              const isSelected = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleChangeTab(category.id)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors duration-200 sm:text-[13px] cursor-pointer ${
                    isSelected
                      ? 'text-[#4F39F6] dark:text-[#A598FF]'
                      : 'text-[#475569] hover:text-[#0F172B] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="creativeFlowActiveTab"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-white shadow-[0_4px_14px_-4px_rgba(15,23,43,0.12)] dark:bg-[#1E2947]"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                  <span
                    className={`relative z-10 inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1.5 font-mono text-[10px] font-bold transition-colors ${
                      isSelected
                        ? 'bg-[#4F39F6]/10 text-[#4F39F6] dark:bg-[#8B7CFF]/20 dark:text-[#C2B8FF]'
                        : 'bg-slate-200/80 text-slate-500 dark:bg-white/10 dark:text-slate-400'
                    }`}
                  >
                    {category.projects.length}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Cards Grid / Detail Showcase Card */}
        <div className="mt-10 sm:mt-12">
          <AnimatePresence mode="wait">
            {selectedProject ? (
              <motion.div
                key={viewKey}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Back Button */}
                <div className="mb-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-2 text-xs font-bold text-[#140F3F] shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-[#4F39F6]/40 hover:text-[#4F39F6] dark:border-white/15 dark:bg-[#0F1629] dark:text-slate-100 dark:hover:border-[#8B7CFF]/50 dark:hover:text-[#A598FF] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Kembali ke {currentCategory.label}</span>
                  </button>
                </div>

                {/* Output-Style Two-Column Showcase Card */}
                <div className="card-elevated rounded-[28px] border border-slate-100/90 p-6 sm:p-9 dark:border-white/10">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_1.25fr] lg:items-start">
                    {/* Left Column: Metadata, Title, Description, Deliverables */}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#4F39F6]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#4F39F6] dark:bg-[#8B7CFF]/20 dark:text-[#C2B8FF]">
                          {currentCategory.label}
                        </span>
                        {selectedProject.date && (
                          <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {selectedProject.date}
                          </span>
                        )}
                        {selectedProject.date && selectedProject.role && (
                          <span className="text-xs text-slate-300 dark:text-slate-600">
                            •
                          </span>
                        )}
                        {selectedProject.role && (
                          <span className="text-xs font-semibold text-[#140F3F] dark:text-slate-200">
                            {selectedProject.role}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-xl font-extrabold tracking-tight text-[#020207] sm:text-2xl lg:text-[1.75rem] dark:text-white">
                        {selectedProject.fullTitle ?? selectedProject.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                        {selectedProject.description}
                      </p>

                      {selectedProject.deliverables.length > 0 && (
                        <div className="mt-6">
                          <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1B1464] dark:text-[#A598FF]">
                            Hasil yang Dihasilkan
                          </h4>
                          <ul className="mt-3 space-y-2.5">
                            {selectedProject.deliverables.map(
                              (deliverable, dIdx) => (
                                <li
                                  key={dIdx}
                                  className="flex items-start gap-2.5 text-xs leading-relaxed font-medium text-[#0F172B]/85 sm:text-[13px] dark:text-slate-200"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F39F6] dark:text-[#8B7CFF]" />
                                  <span>{deliverable}</span>
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      )}

                      <div className="mt-6 border-t border-slate-100 pt-5 dark:border-white/10">
                        <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#1B1464] dark:text-[#A598FF]">
                          <Code2 className="h-4 w-4 text-[#4F39F6] dark:text-[#8B7CFF]" />
                          <span>Tech Stack</span>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2.5">
                          {selectedProject.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center rounded-lg border border-[#4F39F6]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#140F3F] dark:border-[#8B7CFF]/35 dark:bg-[#161F38] dark:text-slate-100"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Full-View Visual Showcase + Visit Link */}
                    <div
                      className={
                        selectedProject.aspectClass === 'portrait'
                          ? 'mx-auto w-full max-w-[380px]'
                          : selectedProject.aspectClass === 'square'
                            ? 'mx-auto w-full max-w-[460px]'
                            : 'w-full'
                      }
                    >
                      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-[#F8FAFC] p-2.5 dark:border-white/10 dark:bg-[#141D35]">
                        <div
                          className={`relative w-full overflow-hidden rounded-xl bg-white dark:bg-[#0B1120] ${
                            selectedProject.aspectClass === 'landscape'
                              ? 'aspect-[19/10]'
                              : selectedProject.aspectClass === 'square'
                                ? 'aspect-square p-2'
                                : 'aspect-[4/4.6] p-2'
                          }`}
                        >
                          <img
                            src={selectedProject.imageSrc}
                            alt={selectedProject.title}
                            decoding="async"
                            className="h-full w-full object-contain"
                          />
                        </div>

                        <div className="px-1 pt-3 pb-1">
                          {selectedProject.visitUrl ? (
                            <a
                              href={selectedProject.visitUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link inline-flex items-center gap-2 text-xs font-extrabold tracking-wide text-[#1B1464] transition-colors hover:text-[#4F39F6] dark:text-[#A598FF] dark:hover:text-white"
                            >
                              <Code2 className="h-4 w-4 text-[#4F39F6] dark:text-[#8B7CFF]" />
                              <span>
                                {selectedProject.visitLabel ??
                                  `Visit ${selectedProject.title}`}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                            </a>
                          ) : (
                            <span
                              title="Link belum diisi"
                              className="inline-flex items-center gap-2 text-xs font-extrabold tracking-wide text-[#1B1464]/80 dark:text-[#A598FF]/80"
                            >
                              <Code2 className="h-4 w-4 text-[#4F39F6] dark:text-[#8B7CFF]" />
                              <span>
                                {selectedProject.visitLabel ??
                                  `Visit ${selectedProject.title}`}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={viewKey}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                {currentCategory.projects.length === 0 ? (
                  <div className="mx-auto flex max-w-[460px] flex-col items-center justify-center rounded-[24px] border border-dashed border-slate-200 bg-white/80 px-8 py-14 text-center dark:border-white/15 dark:bg-[#0F1629]/70">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4F39F6]/10 text-[#4F39F6] dark:bg-[#8B7CFF]/15 dark:text-[#A598FF]">
                      <BarChart3 className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#140F3F] dark:text-white">
                      {currentCategory.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
                      Studi kasus dan proyek visualisasi data akan segera
                      ditambahkan di sini.
                    </p>
                  </div>
                ) : (
                  <div className={gridClassName}>
                    {currentCategory.projects.map((project) => {
                      const frameAspectClass =
                        project.aspectClass === 'landscape'
                          ? 'aspect-[19/10]'
                          : project.aspectClass === 'square'
                            ? 'aspect-square'
                            : 'aspect-[4/4.6]';

                      const imageFitClass =
                        project.aspectClass === 'landscape'
                          ? 'object-contain'
                          : 'object-contain p-2.5';

                      return (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="card-elevated card-elevated-hover group flex h-full flex-col overflow-hidden rounded-[22px] border border-slate-100/90 p-3 text-left dark:border-white/10 cursor-pointer"
                        >
                          <div
                            className={`relative w-full shrink-0 overflow-hidden rounded-2xl bg-[#F8FAFC] ring-1 ring-slate-100 dark:bg-[#0B1120] dark:ring-white/10 ${frameAspectClass}`}
                          >
                            <img
                              src={project.imageSrc}
                              alt={project.title}
                              loading="lazy"
                              decoding="async"
                              className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${imageFitClass}`}
                            />

                            <span className="pointer-events-none absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#140F3F] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 dark:bg-[#0F1629]/90 dark:text-white">
                              <Maximize2 className="h-3.5 w-3.5" />
                            </span>
                          </div>

                          <div className="flex flex-1 flex-col px-1.5 pt-3 pb-1">
                            <h3 className="text-sm font-bold tracking-tight text-[#140F3F] transition-colors group-hover:text-[#4F39F6] dark:text-white dark:group-hover:text-[#A598FF]">
                              {project.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                              {project.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
