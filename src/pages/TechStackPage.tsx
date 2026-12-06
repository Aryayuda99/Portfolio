import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { TechStackIcon } from '../components/common/TechStackIcon';
import { TECH_STACK_ITEMS } from '../data/skills';

interface TechStackPageProps {
  onBack: () => void;
}

export function TechStackPage({ onBack }: TechStackPageProps) {
  return (
    <section
      id="tech-stack"
      className="flex min-h-[calc(100vh-88px)] flex-col items-center justify-center pt-32 pb-24 sm:pt-36 sm:pb-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-12">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex justify-center"
        >
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-2 text-xs font-bold text-[#140F3F] shadow-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-[#4F39F6]/40 hover:text-[#4F39F6] dark:border-white/15 dark:bg-[#0F1629] dark:text-slate-100 dark:hover:border-[#8B7CFF]/50 dark:hover:text-[#A598FF] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Tentang Saya</span>
          </button>
        </motion.div>

        {/* Centered Title */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h1 className="about-title-gradient inline-block pb-1 text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl md:text-[2.75rem]">
            Tech Stack
          </h1>
        </motion.div>

        {/* Centered Square Bento Cards Grid (4 x 2 balanced layout on desktop) */}
        <div className="mx-auto mt-10 flex max-w-[600px] flex-wrap justify-center gap-4 sm:gap-5">
          {TECH_STACK_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className="card-elevated card-elevated-hover flex h-[112px] w-[112px] flex-col items-center justify-center rounded-[22px] border border-slate-100/90 p-3 sm:h-[120px] sm:w-[120px] dark:border-white/10"
            >
              <TechStackIcon id={item.id} className="h-10 w-10 sm:h-11 sm:w-11" />
              <span className="mt-2.5 text-center text-xs font-bold tracking-tight text-[#140F3F] dark:text-slate-100">
                {item.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TechStackPage;
