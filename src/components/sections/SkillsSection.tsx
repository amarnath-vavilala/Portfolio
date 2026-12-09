import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/skillsData';
import { SectionWrapper } from '../ui/SectionWrapper';

const categoryIconMap: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  'ai-ml': BrainCircuit,
  database: Database,
  tools: Wrench,
};

const accentBorderMap: Record<string, string> = {
  blue: 'border-blue-400/25 hover:border-blue-400/50',
  purple: 'border-purple-400/25 hover:border-purple-400/50',
  cyan: 'border-cyan-400/25 hover:border-cyan-400/50',
  indigo: 'border-indigo-400/25 hover:border-indigo-400/50',
};

const accentIconMap: Record<string, string> = {
  blue: 'text-blue-300 bg-blue-500/15 border-blue-400/30',
  purple: 'text-purple-300 bg-purple-500/15 border-purple-400/30',
  cyan: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
  indigo: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <SectionWrapper
      id="skills"
      eyebrow="Technical Stack"
      title="Tools & Technologies I Build With"
      subtitle="A structured overview of the languages, frameworks, machine learning libraries, databases, and developer tools I use across projects."
    >
      {/* Interactive Category Filter */}
      <div
        role="tablist"
        aria-label="Filter skills by category"
        className="flex flex-wrap gap-2 mb-10"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
            selectedCategory === 'all'
              ? 'bg-blue-500/20 text-cyan-200 border border-blue-400/40'
              : 'glass-panel text-slate-400 hover:text-slate-200'
          }`}
        >
          All Categories
        </button>

        {SKILL_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                isSelected
                  ? 'bg-blue-500/20 text-cyan-200 border border-blue-400/40'
                  : 'glass-panel text-slate-400 hover:text-slate-200'
              }`}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleCategories.map((category, idx) => {
          const Icon = categoryIconMap[category.id] ?? Code2;
          return (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`glass-panel rounded-2xl p-6 transition-colors duration-300 ${
                accentBorderMap[category.accent]
              }`}
            >
              <div className="flex items-center gap-3.5 mb-3">
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
                    accentIconMap[category.accent]
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-400">{category.subtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 mt-5">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.15 }}
                    className="group flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/75 border border-slate-800 hover:border-blue-400/40 transition-colors"
                  >
                    <span className="text-sm font-medium text-slate-100 group-hover:text-cyan-200 transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-400">
                      {skill.tag}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
