import type { TimelineItem } from '../types/portfolio';

/**
 * Editable Experience & Learning Journey Timeline.
 * Add or update entries with your verified academic milestones, hackathons, and projects.
 */
export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 'cs-education',
    period: '2024 – 2028',
    title: 'B.Tech in Computer Science & Engineering (AI & ML)',
    organization: 'SRM University AP',
    type: 'education',
    description:
      'Building a strong foundation in algorithms, data structures, computer architecture, operating systems, and database management systems.',
    tags: ['Computer Science', 'DSA', 'OS & Architecture', 'Databases'],
  },
  {
    id: 'drone-communications-internship',
    period: '2 Months',
    title: 'Research Intern — Drone Communications',
    organization: '[Organization / Research Lab Name]',
    type: 'internship',
    description:
      'Completed a 2-month research internship focused on drone communications.',
    tags: ['Research Internship', 'Drone Communications'],
    isPlaceholder: true,
  },
  {
    id: 'aiml-specialization',
    period: 'Specialization Track',
    title: 'Artificial Intelligence & Machine Learning',
    organization: 'Academic Focus & Applied Research',
    type: 'specialization',
    description:
      'Focusing on supervised and unsupervised learning, data preprocessing, feature engineering, and model evaluation using Python, NumPy, Pandas, and Scikit-learn.',
    tags: ['Machine Learning', 'Random Forest', 'Python', 'Scikit-learn'],
  },
  {
    id: 'hackathon-reddit',
    period: 'Hackathon Milestone',
    title: 'SIGNAL LOST — Reddit Hackathon Build',
    organization: 'Hackathon Participation',
    type: 'hackathon',
    description:
      'Designed and built an interactive daily cryptographic decoding game with progression, achievements, and leaderboards under hackathon deadlines.',
    tags: ['React', 'TypeScript', 'Cryptography', 'Full-Stack'],
  },
  {
    id: 'systems-projects',
    period: 'Engineering Milestones',
    title: 'Systems, Architecture & ML Projects',
    organization: 'Independent Software Development',
    type: 'project',
    description:
      'Developed the CPU Pipeline & Hazard Visualizer (5-stage MIPS), Aging Quantum Affinity Scheduler (multi-CPU OS simulator), and Orbit: AI Travel Companion (Gemini AI assistant).',
    tags: ['MIPS Pipeline', 'OS Scheduling', 'Random Forest', 'TypeScript'],
  },
  {
    id: 'continuous-learning',
    period: 'Ongoing',
    title: 'Full-Stack & Applied AI Mastery',
    organization: 'Continuous Technical Growth',
    type: 'milestone',
    description:
      'Deepening expertise in modern React/TypeScript architectures, Node.js REST APIs, relational/NoSQL databases, and production machine learning workflows.',
    tags: ['React', 'Node.js', 'Express.js', 'MySQL & MongoDB'],
  },
];
