import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { NavSectionId } from '../../types/portfolio';

type SectionWrapperProps = {
  id: NavSectionId;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
};

export function SectionWrapper({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = '',
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 sm:mb-14 max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-xs font-mono uppercase tracking-widest text-cyan-300 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" aria-hidden="true" />
          {eyebrow}
        </div>
        <h2
          id={`${id}-heading`}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            {subtitle}
          </p>
        )}
      </motion.div>
      {children}
    </section>
  );
}
