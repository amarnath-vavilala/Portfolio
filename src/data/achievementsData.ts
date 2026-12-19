import type { AchievementItem } from '../types/portfolio';

/**
 * Editable Achievements & Certifications.
 * Add dates or credential URLs in credentialUrl whenever available.
 */
export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'reddit-hackathon',
    title: 'Reddit Hackathon — SIGNAL LOST',
    issuer: 'Reddit Developer Platform Hackathon',
    date: 'Hackathon Build',
    category: 'Hackathon',
    description:
      'Built and shipped SIGNAL LOST, an interactive daily cryptography and decoding game featuring progression, achievements, and leaderboards.',
    credentialUrl: '',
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
    id: 'coursera-advanced-java',
    title: 'Advanced Java Programming',
    issuer: 'Coursera',
    date: 'Certified',
    category: 'Certification',
    description:
      'Completed Coursera certification covering advanced Java programming concepts and object-oriented software development.',
    credentialUrl: '',
  },
  {
    id: 'mongodb-certificate',
    title: 'MongoDB Certification',
    issuer: 'MongoDB',
    date: 'Certified',
    category: 'Certification',
    description:
      'Earned certification in MongoDB NoSQL database fundamentals, document modeling, and querying.',
    credentialUrl: '',
  },
  {
    id: 'html-css-bootcamp',
    title: 'HTML & CSS Bootcamp',
    issuer: 'Web Development Bootcamp',
    date: 'Certified',
    category: 'Coursework',
    description:
      'Completed an intensive HTML and CSS bootcamp focused on semantic markup, responsive layouts, and modern web styling.',
    credentialUrl: '',
  },
];
