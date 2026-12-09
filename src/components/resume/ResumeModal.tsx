import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../../data/achievementsData';
import { PORTFOLIO_CONFIG } from '../../data/portfolioConfig';
import { PROJECTS_DATA } from '../../data/projectsData';
import { SKILL_CATEGORIES } from '../../data/skillsData';
import { isValidEmail, isValidHttpUrl } from '../../utils/configHelpers';

type ResumeModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { profile, about } = PORTFOLIO_CONFIG;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-blue-400/25"
          >
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-800 bg-slate-950/80">
              <div>
                <h2 id="resume-modal-title" className="font-display text-base font-semibold text-white">
                  ATS Resume Template Preview
                </h2>
                <p className="text-xs text-slate-400">
                  Auto-populated from your portfolio config. Click Print / Save as PDF to export.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Sheet */}
            <div className="overflow-y-auto p-4 sm:p-8 bg-slate-900/60">
              <div
                id="printable-resume-sheet"
                className="bg-white text-slate-900 rounded-xl shadow-2xl p-6 sm:p-10 max-w-[820px] mx-auto space-y-5 text-[13px] leading-relaxed"
              >
                {/* Header */}
                <header className="border-b-2 border-slate-900 pb-3">
                  <h1 className="text-2xl font-bold tracking-tight text-slate-950">
                    {profile.name}
                  </h1>
                  <p className="text-sm font-medium text-slate-700 mt-0.5">
                    {profile.headline}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 mt-2">
                    <span>{profile.location}</span>
                    {isValidEmail(profile.email) ? (
                      <span>Email: {profile.email}</span>
                    ) : (
                      <span>Email: {profile.email}</span>
                    )}
                    {isValidHttpUrl(profile.githubUrl) && (
                      <span>GitHub: github.com/{profile.githubUsername}</span>
                    )}
                    {isValidHttpUrl(profile.linkedinUrl) && (
                      <span>LinkedIn: {profile.linkedinUrl}</span>
                    )}
                  </div>
                </header>

                {/* Summary */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Summary
                  </h2>
                  <p className="text-slate-700">{about.lead}</p>
                </section>

                {/* Education */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Education
                  </h2>
                  <div className="flex flex-wrap justify-between gap-2 font-semibold text-slate-900">
                    <span>
                      {about.education.degree} — {about.education.specialization}
                    </span>
                    <span className="font-normal text-slate-600">{about.education.period}</span>
                  </div>
                  <p className="text-slate-700">{about.education.institution}</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Coursework: {about.education.focusAreas.join(' · ')}
                  </p>
                </section>

                {/* Technical Skills */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Technical Skills
                  </h2>
                  <div className="space-y-1">
                    {SKILL_CATEGORIES.map((category) => (
                      <div key={category.id}>
                        <span className="font-semibold text-slate-900">{category.title}: </span>
                        <span className="text-slate-700">
                          {category.skills.map((s) => s.name).join(', ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Projects */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Projects
                  </h2>
                  <div className="space-y-3">
                    {PROJECTS_DATA.map((project) => (
                      <div key={project.id}>
                        <div className="flex flex-wrap justify-between gap-2">
                          <span className="font-semibold text-slate-950">
                            {project.title} — <span className="font-normal text-slate-700">{project.subtitle}</span>
                          </span>
                          <span className="text-xs text-slate-600">
                            {project.technologies.join(', ')}
                          </span>
                        </div>
                        <ul className="list-disc list-inside text-slate-700 mt-1 space-y-0.5">
                          {project.features.slice(0, 3).map((feat) => (
                            <li key={feat}>{feat}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Achievements */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-1 mb-2">
                    Hackathons &amp; Achievements
                  </h2>
                  <ul className="list-disc list-inside text-slate-700 space-y-1">
                    {ACHIEVEMENTS_DATA.filter((a) => !a.isPlaceholder || a.id === 'reddit-hackathon').map(
                      (item) => (
                        <li key={item.id}>
                          <span className="font-semibold text-slate-900">{item.title}</span> (
                          {item.issuer}) — {item.description}
                        </li>
                      ),
                    )}
                  </ul>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
