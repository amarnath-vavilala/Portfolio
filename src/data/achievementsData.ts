import type { AchievementItem } from '../types/portfolio';

/**
 * Editable Achievements & Certifications.
 * Update placeholder entries with your verified certificates, dates, and credential URLs.
 */
export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'reddit-hackathon',
    title: 'Reddit Hackathon — SIGNAL LOST',
    issuer: 'Reddit Developer Platform Hackathon',
    date: '[Month Year]',
    category: 'Hackathon',
    description:
      'Built and shipped SIGNAL LOST, an interactive daily cryptography and decoding game featuring progression, achievements, and leaderboards.',
    credentialUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'systems-engineering-portfolio',
    title: 'Systems & Architecture Simulation Suite',
    issuer: 'Independent Engineering Projects',
    date: 'Verified Project Work',
    category: 'Project',
    description:
      'Engineered a five-stage MIPS CPU Pipeline & Hazard Visualizer and a multi-CPU Aging Quantum Affinity Scheduler (AQAS) with Gantt analytics.',
    credentialUrl: '',
  },
  {
    id: 'ml-certification-placeholder',
    title: '[Machine Learning / AI Certification Title]',
    issuer: '[Issuing Organization — e.g., Coursera / Stanford / Google]',
    date: '[Month Year]',
    category: 'Certification',
    description:
      'Placeholder for your verified AI/ML certification. Update title, issuer, date, and credential link in src/data/achievementsData.ts.',
    credentialUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'fullstack-coursework-placeholder',
    title: '[Full-Stack Development / Data Structures Course]',
    issuer: '[University or Platform Name]',
    date: '[Month Year]',
    category: 'Coursework',
    description:
      'Placeholder for verified coursework or specialization. Update with your completed course details and certificate URL.',
    credentialUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'academic-achievement-placeholder',
    title: '[Academic Honor / Dean’s List / Competition Rank]',
    issuer: '[Your University / Competition Name]',
    date: '[Year]',
    category: 'Academic',
    description:
      'Placeholder for verified academic recognition, coding contest rank, or scholarship. Replace or remove if not applicable.',
    credentialUrl: '',
    isPlaceholder: true,
  },
];
