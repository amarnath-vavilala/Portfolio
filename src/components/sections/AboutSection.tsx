import { motion } from 'framer-motion';
import { Brain, Code2, GraduationCap, Rocket, Users } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolioConfig';
import { SectionWrapper } from '../ui/SectionWrapper';

const pillarIcons = [Brain, Code2, Users, Rocket];

export function AboutSection() {
  const { about } = PORTFOLIO_CONFIG;

  return (
    <SectionWrapper
      id="about"
      eyebrow="About Me"
      title={about.title}
      subtitle={about.lead}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Story & Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-slate-300 leading-relaxed text-base">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Education Card */}
          <div className="glass-panel rounded-2xl p-6 sm:p-7 border border-blue-400/20">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-cyan-300 shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {about.education.degree}
                  </h3>
                  <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 px-2.5 py-0.5 rounded-full">
                    {about.education.period}
                  </span>
                </div>
                <p className="text-sm text-blue-300 font-medium">
                  {about.education.specialization}
                </p>
                <p className="text-sm text-slate-400">{about.education.institution}</p>

                <div className="flex flex-wrap gap-2 pt-3">
                  {about.education.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Engineering Pillars */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {about.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index % pillarIcons.length];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-400/25 flex items-center justify-center text-cyan-300 mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-100 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
