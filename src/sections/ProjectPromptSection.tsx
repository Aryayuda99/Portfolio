import { motion } from 'motion/react';

export function ProjectPromptSection() {
  return (
    <section
      id="project-prompt"
      className="flex min-h-[38vh] items-center justify-center bg-[#FAFAFA] px-6 py-20 transition-colors duration-300 sm:py-28 dark:bg-[#070B16]"
    >
      <motion.p
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="font-inter w-full max-w-[681px] text-center text-[20px] font-semibold leading-[30px] text-black dark:text-white"
      >
        Got a project in mind? Let&apos;s bring your idea to life.
      </motion.p>
    </section>
  );
}

export default ProjectPromptSection;
