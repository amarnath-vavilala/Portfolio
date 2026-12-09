import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Eye, Github, X } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/projectsData';
import type { ProjectItem } from '../../types/portfolio';
import { isValidHttpUrl } from '../../utils/configHelpers';
import { ProjectIllustration } from '../projects/ProjectIllustration';
import { SectionWrapper } from '../ui/SectionWrapper';

const CATEGORIES = ['All', 'Full-Stack', 'Systems & Architecture', 'AI / ML', 'Operating Systems'] as const;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === selectedCategory);

  return (
    <SectionWrapper
      id="projects"
      eyebrow="Featured Projects"
      title="Engineered Systems & Applications"
      subtitle="Selected builds spanning cryptography games, computer architecture simulation, machine learning recommendations, and multi-CPU OS scheduling."
    >
      {/* Category Filter */}
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="flex flex-wrap gap-2 mb-10"
      >
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                isSelected
                  ? 'bg-blue-500/20 text-cyan-200 border border-blue-400/40'
                  : 'glass-panel text-slate-400 hover:text-slate-200'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {filteredProjects.map((project, idx) => {
          const hasGithub = isValidHttpUrl(project.githubUrl);
          const hasDemo = isValidHttpUrl(project.liveDemoUrl);

          return (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="glass-panel glass-panel-hover rounded-2xl flex flex-col overflow-hidden group"
            >
              <ProjectIllustration theme={project.visualTheme} />

              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-cyan-300">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-blue-600/90 to-purple-600/90 hover:from-blue-500 hover:to-purple-500 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>View Project</span>
                  </button>

                  {hasGithub ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-200 glass-panel hover:border-blue-400/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span
                      title="Configure repository URL in src/data/portfolioConfig.ts"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-500 bg-slate-900/50 border border-slate-800/80 cursor-not-allowed"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>Repo Unconfigured</span>
                    </span>
                  )}

                  {hasDemo && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-cyan-200 bg-cyan-500/10 border border-cyan-400/25 hover:bg-cyan-500/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-blue-400/25"
            >
              <ProjectIllustration theme={activeProject.visualTheme} />

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-cyan-300">
                      {activeProject.category} · {activeProject.subtitle}
                    </span>
                    <h3
                      id="project-modal-title"
                      className="font-display text-2xl sm:text-3xl font-bold text-white mt-1"
                    >
                      {activeProject.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    aria-label="Close project details"
                    className="p-2 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  {activeProject.longDescription}
                </p>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {activeProject.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2
                          className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800">
                  {isValidHttpUrl(activeProject.githubUrl) ? (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Source on GitHub</span>
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-slate-400">
                      Set PROJECT_LINKS[&apos;{activeProject.id}&apos;].githubUrl in portfolioConfig.ts to link repository.
                    </span>
                  )}

                  {isValidHttpUrl(activeProject.liveDemoUrl) && (
                    <a
                      href={activeProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-cyan-200 bg-cyan-500/15 border border-cyan-400/30 hover:bg-cyan-500/25 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
