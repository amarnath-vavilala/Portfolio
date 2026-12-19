import { motion } from 'framer-motion';
import { Award, BookOpen, Code2, Cpu, Radio, Sparkles } from 'lucide-react';
import { TIMELINE_DATA } from '../../data/timelineData';
import type { TimelineItem } from '../../types/portfolio';
import { SectionWrapper } from '../ui/SectionWrapper';

const iconMap: Record<TimelineItem['type'], typeof BookOpen> = {
  education: BookOpen,
  internship: Radio,
  specialization: Sparkles,
  project: Cpu,
  hackathon: Award,
  milestone: Code2,
};

export function ExperienceSection() {
  return (
    <SectionWrapper
      id="experience"
      eyebrow="Journey & Milestones"
      title="Academic & Engineering Timeline"
      subtitle="My progression across Computer Science fundamentals, AI/ML specialization, hackathon builds, and systems engineering projects."
    >
      <div className="relative pl-6 sm:pl-10 max-w-4xl">
        {/* Vertical line */}
        <div
          className="absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/70 via-purple-500/50 to-cyan-400/20"
          aria-hidden="true"
        />

        <div className="space-y-8">
          {TIMELINE_DATA.map((item, idx) => {
            const Icon = iconMap[item.type];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative"
              >
                {/* Node dot */}
                <div
                  className="absolute -left-6 sm:-left-10 top-6 w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-[#090d1a] border border-blue-400/40 flex items-center justify-center text-cyan-300 shadow-md shadow-blue-950/60"
                  aria-hidden="true"
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>

                <div className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 px-2.5 py-0.5 rounded-full">
                      {item.period}
                    </span>
                    {item.isPlaceholder && (
                      <span className="text-[11px] font-mono text-amber-300/90 bg-amber-500/10 border border-amber-400/20 px-2 py-0.5 rounded">
                        Editable Placeholder
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-blue-300/90 font-medium mt-0.5">
                    {item.organization}
                  </p>

                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed mt-3">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
