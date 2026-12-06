import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ImageLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  badge?: string;
  imageSrc: string;
}

export function ImageLightbox({
  isOpen,
  onClose,
  title,
  subtitle,
  badge,
  imageSrc,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B132B]/70 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-[26px] border border-slate-100 bg-white p-4 shadow-2xl sm:p-6 dark:border-white/10 dark:bg-[#0F1629]"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                {badge && (
                  <span className="mb-1 inline-block rounded-full bg-[#4F39F6]/10 px-2.5 py-0.5 text-[10.5px] font-bold text-[#4F39F6] dark:bg-[#4F39F6]/25 dark:text-[#A598FF]">
                    {badge}
                  </span>
                )}
                <h3 className="text-base font-extrabold text-[#140F3F] sm:text-lg dark:text-white">
                  {title}
                </h3>
                {subtitle && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pratinjau"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 hover:text-[#020207] dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex max-h-[72vh] items-center justify-center overflow-hidden rounded-2xl bg-[#F8FAFC] p-2 ring-1 ring-slate-100 dark:bg-[#070B16] dark:ring-white/10">
              <img
                src={imageSrc}
                alt={title}
                loading="lazy"
                decoding="async"
                className="max-h-[68vh] w-auto rounded-xl object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
