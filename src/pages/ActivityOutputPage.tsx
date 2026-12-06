import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Layers,
  Maximize2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ImageLightbox } from '../components/common/ImageLightbox';
import { EXPERIENCE_LIST } from '../data/experience';
import type { ActivityOutputMedia } from '../types/portfolio';

const SIMRS_MODULES = [
  'Pendaftaran Pasien',
  'Rekam Medis Elektronik',
  'Manajemen Tenaga Medis',
  'Ketersediaan Rawat Inap',
  'Farmasi & Laboratorium',
  'Keuangan Terpusat',
];

interface ActivityOutputPageProps {
  activityId: string;
  onBack: () => void;
}

export function ActivityOutputPage({
  activityId,
  onBack,
}: ActivityOutputPageProps) {
  const [previewMedia, setPreviewMedia] = useState<ActivityOutputMedia | null>(
    null
  );

  const selectedActivity =
    EXPERIENCE_LIST.find((item) => item.id === activityId) ??
    EXPERIENCE_LIST[0];

  return (
    <section
      id="activity-output"
      className="min-h-[calc(100vh-88px)] pt-32 pb-24 sm:pt-36 sm:pb-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-12">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-2 text-xs font-bold text-[#140F3F] shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-[#4F39F6]/40 hover:text-[#4F39F6] dark:border-white/15 dark:bg-[#0F1629] dark:text-slate-100 dark:hover:border-[#8B7CFF]/50 dark:hover:text-[#A598FF] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Activities</span>
          </button>
        </motion.div>

        {/* Output Showcase Card */}
        <motion.div
          key={selectedActivity.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="card-elevated rounded-[28px] border border-slate-100/90 p-6 sm:p-9 dark:border-white/10"
        >
          {/* Two-Column Output Layout */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_1.25fr] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#4F39F6]/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#4F39F6] dark:bg-[#8B7CFF]/20 dark:text-[#C2B8FF]">
                  Output Proyek
                </span>
                <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {selectedActivity.date}
                </span>
                <span className="text-xs text-slate-300 dark:text-slate-600">
                  •
                </span>
                <span className="text-xs font-semibold text-[#140F3F] dark:text-slate-200">
                  {selectedActivity.role}
                </span>
              </div>

              <h1 className="mt-3 text-xl font-extrabold tracking-tight text-[#020207] sm:text-2xl lg:text-[1.75rem] dark:text-white">
                {selectedActivity.projectName}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                {selectedActivity.outputs.summary}
              </p>

              <div className="mt-6">
                <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1B1464] dark:text-[#A598FF]">
                  Hasil yang Dihasilkan
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {selectedActivity.outputs.deliverables.map(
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

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5 dark:border-white/10">
                <span className="mr-1 text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400">
                  {selectedActivity.teamCount} •
                </span>
                {selectedActivity.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#4F39F6]/20 bg-white px-3 py-1 text-[11px] font-semibold text-[#140F3F] dark:border-[#8B7CFF]/25 dark:bg-[#161F38] dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Output Gallery */}
            <div>
              {selectedActivity.outputs.media.length > 0 ? (
                <div
                  className={`grid gap-4 ${
                    selectedActivity.outputs.media.length === 1
                      ? selectedActivity.outputs.media[0]?.aspectClass ===
                        'portrait'
                        ? 'mx-auto max-w-[360px] grid-cols-1'
                        : 'grid-cols-1'
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {selectedActivity.outputs.media.map((media, mIdx) => (
                    <button
                      key={mIdx}
                      type="button"
                      onClick={() => setPreviewMedia(media)}
                      className="group overflow-hidden rounded-2xl border border-slate-100 bg-[#F8FAFC] p-2.5 text-left transition-all hover:border-[#4F39F6]/30 hover:shadow-md dark:border-white/10 dark:bg-[#141D35] dark:hover:border-[#8B7CFF]/45 cursor-pointer"
                    >
                      <div
                        className={`relative w-full overflow-hidden rounded-xl bg-white dark:bg-[#0B1120] ${
                          media.aspectClass === 'landscape'
                            ? 'aspect-[19/10]'
                            : 'aspect-[4/4.6]'
                        }`}
                      >
                        <img
                          src={media.imageSrc}
                          alt={media.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <span className="pointer-events-none absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#140F3F] opacity-0 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-[#0F1629]/90 dark:text-white">
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      <div className="px-1 pt-2.5 pb-0.5">
                        <p className="text-xs font-bold text-[#140F3F] group-hover:text-[#4F39F6] dark:text-white dark:group-hover:text-[#A598FF]">
                          {media.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {media.caption}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 dark:border-white/10 dark:bg-[#141D35]">
                  <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#4F39F6] dark:text-[#A598FF]">
                    <Layers className="h-4 w-4" />
                    <span>Arsitektur Modul Terintegrasi</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Cakupan modul sistem terpusat yang dirancang dalam proyek{' '}
                    {selectedActivity.projectName}:
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {SIMRS_MODULES.map((mod) => (
                      <div
                        key={mod}
                        className="flex items-center gap-2 rounded-xl border border-slate-200/70 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#140F3F] dark:border-white/10 dark:bg-[#0F1629] dark:text-slate-200"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4F39F6] dark:bg-[#8B7CFF]" />
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <ImageLightbox
        isOpen={Boolean(previewMedia)}
        onClose={() => setPreviewMedia(null)}
        title={previewMedia?.title ?? ''}
        subtitle={previewMedia?.caption}
        imageSrc={previewMedia?.imageSrc ?? ''}
      />
    </section>
  );
}

export default ActivityOutputPage;
