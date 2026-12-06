import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface BentoCardProps {
  children?: ReactNode;
  className?: string;
}

export function BentoCard({ children, className = '' }: BentoCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`card-elevated card-elevated-hover rounded-[28px] border border-slate-100/80 dark:border-white/10 ${className}`}
    >
      {children}
    </motion.div>
  );
}
