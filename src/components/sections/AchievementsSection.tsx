import { motion } from 'framer-motion';
import { Award, BookCheck, ExternalLink, FolderGit2, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../../data/achievementsData';
import type { AchievementItem } from '../../types/portfolio';
import { isValidHttpUrl } from '../../utils/configHelpers';
import { SectionWrapper } from '../ui/SectionWrapper';

const categoryIcons: Record<AchievementItem['category'], typeof Award> = {
  Hackathon: Trophy,
  Project: FolderGit2,
  Certification: Award,
  Coursework: BookCheck,
  Academic: GraduationCap,
};

export function AchievementsSection() {
  return (
    <SectionWrapper
      id="achievements"
      eyebrow="Recognition & Credentials"
      title="Achievements & Certifications"
      subtitle="Hackathon builds, verified technical milestones, and configurable credential cards ready for your verified certificates."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACHIEVEMENTS_DATA.map((item, idx) => {
          const Icon = categoryIcons[item.category];
          const hasCredential = isValidHttpUrl(item.credentialUrl);

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/25 flex items-center justify-center text-cyan-300">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-400">{item.date}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-400/25 text-purple-300">
                    {item.category}
                  </span>
                  {item.isPlaceholder && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 border border-amber-400/20 text-amber-300">
                      Placeholder
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-blue-300/90">{item.issuer}</p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {hasCredential && (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200 pt-2 border-t border-slate-800/80"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
