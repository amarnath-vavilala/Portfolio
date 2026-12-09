import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for systems, algorithms, and web engineering',
    accent: 'blue',
    skills: [
      { name: 'C', tag: 'Systems' },
      { name: 'C++', tag: 'DSA & Systems' },
      { name: 'Java', tag: 'OOP' },
      { name: 'Python', tag: 'AI/ML & Scripting' },
      { name: 'JavaScript', tag: 'Web Runtime' },
      { name: 'TypeScript', tag: 'Type-Safe Web' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML',
    subtitle: 'Data preprocessing, modeling, and evaluation workflows',
    accent: 'purple',
    skills: [
      { name: 'Machine Learning', tag: 'Supervised Models' },
      { name: 'Random Forest', tag: 'Ensemble Learning' },
      { name: 'NumPy', tag: 'Numerical Computing' },
      { name: 'Pandas', tag: 'Data Manipulation' },
      { name: 'Scikit-learn', tag: 'Model Pipelines' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern, responsive, accessible user interfaces',
    accent: 'cyan',
    skills: [
      { name: 'HTML', tag: 'Semantic Markup' },
      { name: 'CSS', tag: 'Responsive Layout' },
      { name: 'React', tag: 'Component UI' },
      { name: 'Tailwind CSS', tag: 'Design Systems' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic and structured API design',
    accent: 'indigo',
    skills: [
      { name: 'Node.js', tag: 'Runtime' },
      { name: 'Express.js', tag: 'Web Framework' },
      { name: 'REST APIs', tag: 'Architecture' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational and document data persistence',
    accent: 'blue',
    skills: [
      { name: 'MySQL', tag: 'Relational SQL' },
      { name: 'MongoDB', tag: 'Document NoSQL' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, environments, and experimentation',
    accent: 'cyan',
    skills: [
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'VS Code', tag: 'IDE' },
      { name: 'Linux', tag: 'CLI & OS' },
      { name: 'Google Colab', tag: 'ML Notebooks' },
    ],
  },
];
