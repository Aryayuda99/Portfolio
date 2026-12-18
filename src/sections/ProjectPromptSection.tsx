import { motion } from 'motion/react';

export function ProjectPromptSection() {
  return (
    <section
      id="project-prompt"
      className="flex min-h-[38vh] items-center justify-center px-6 py-20 transition-colors duration-300 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="card-elevated rounded-full border px-8 py-6 sm:px-12 sm:py-7"
      >
        <p className="font-inter w-full max-w-[681px] text-center text-[18px] font-semibold leading-[30px] text-[#0F172B] sm:text-[20px] dark:text-white">
          Got a project in mind? Let&apos;s bring your idea to life.
        </p>
      </motion.div>
    </section>
  );
}

export default ProjectPromptSection;
