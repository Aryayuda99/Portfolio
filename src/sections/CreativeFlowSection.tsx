import { useState } from 'react';
import { BarChart3, Maximize2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ImageLightbox } from '../components/common/ImageLightbox';
import { CREATIVE_FLOW_CATEGORIES } from '../data/services';
import type {
  CreativeFlowCategoryId,
  CreativeFlowProject,
} from '../types/portfolio';

export function CreativeFlowSection() {
  const [activeTab, setActiveTab] = useState<CreativeFlowCategoryId>('web-dev');
  const [previewProject, setPreviewProject] =
    useState<CreativeFlowProject | null>(null);

  const currentCategory =
    CREATIVE_FLOW_CATEGORIES.find((c) => c.id === activeTab) ??
    CREATIVE_FLOW_CATEGORIES[0];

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
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#020207] text-xs font-extrabold tracking-tight text-white">
            02
          </span>

          <h2 className="about-title-gradient font-poppins inline-block pb-1 text-[2.25rem] font-extrabold tracking-[-0.025em] sm:text-[2.75rem]">
            Creative Flow
          </h2>
        </motion.div>

        {/* Recessed Segmented Control (Visually Distinct from Global Floating Navbar) */}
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
            className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border border-slate-200/80 bg-[#EFF2F7] p-1.5"
          >
            {CREATIVE_FLOW_CATEGORIES.map((category) => {
              const isSelected = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(category.id)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors duration-200 sm:text-[13px] cursor-pointer ${
                    isSelected
                      ? 'text-[#4F39F6]'
                      : 'text-[#475569] hover:text-[#0F172B]'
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
                      className="absolute inset-0 rounded-xl bg-white shadow-[0_4px_14px_-4px_rgba(15,23,43,0.12)]"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                  <span
                    className={`relative z-10 inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1.5 font-mono text-[10px] font-bold transition-colors ${
                      isSelected
                        ? 'bg-[#4F39F6]/10 text-[#4F39F6]'
                        : 'bg-slate-200/80 text-slate-500'
                    }`}
                  >
                    {category.projects.length}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="mt-10 sm:mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCategory.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {currentCategory.projects.length === 0 ? (
                <div className="mx-auto flex max-w-[460px] flex-col items-center justify-center rounded-[24px] border border-dashed border-slate-200 bg-white/80 px-8 py-14 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4F39F6]/10 text-[#4F39F6]">
                    <BarChart3 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#140F3F]">
                    {currentCategory.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
                    Studi kasus dan proyek visualisasi data akan segera
                    ditambahkan di sini.
                  </p>
                </div>
              ) : (
                <div className={gridClassName}>
                  {currentCategory.projects.map((project, idx) => {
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
                      <motion.button
                        key={project.id}
                        type="button"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.32, delay: idx * 0.05 }}
                        onClick={() => setPreviewProject(project)}
                        className="card-elevated card-elevated-hover group flex h-full flex-col overflow-hidden rounded-[22px] border border-slate-100/90 p-3 text-left cursor-pointer"
                      >
                        <div
                          className={`relative w-full shrink-0 overflow-hidden rounded-2xl bg-[#F8FAFC] ring-1 ring-slate-100 ${frameAspectClass}`}
                        >
                          <img
                            src={project.imageSrc}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${imageFitClass}`}
                          />

                          <span className="pointer-events-none absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#140F3F] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                            <Maximize2 className="h-3.5 w-3.5" />
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col px-1.5 pt-3 pb-1">
                          <h3 className="text-sm font-bold tracking-tight text-[#140F3F] transition-colors group-hover:text-[#4F39F6]">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-slate-500">
                            {project.subtitle}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Lightbox Preview Modal */}
      <ImageLightbox
        isOpen={Boolean(previewProject)}
        onClose={() => setPreviewProject(null)}
        title={previewProject?.title ?? ''}
        subtitle={previewProject?.subtitle}
        badge={currentCategory.label}
        imageSrc={previewProject?.imageSrc ?? ''}
      />
    </section>
  );
}
