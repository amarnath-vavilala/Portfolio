import type { NavItem, PortfolioConfig } from '../types/portfolio';

/**
 * ============================================================================
 * CENTRAL PORTFOLIO CONFIGURATION
 * ============================================================================
 * Update this file with your personal details, links, and project URLs.
 * Empty strings ('') indicate unconfigured links — the UI will cleanly
 * indicate that the link is not yet configured rather than faking a destination.
 */
export const PORTFOLIO_CONFIG: PortfolioConfig = {
  profile: {
    name: 'Shanmukha Gowri Amarnath Vavilala',
    initials: 'AV',
    headline: 'AI/ML Engineer | Full-Stack Developer | Problem Solver',
    heroHeading: 'Building Intelligent Solutions Through Code.',
    rotatingRoles: [
      'AI/ML Engineer',
      'Full-Stack Developer',
      'Systems Builder',
      'Problem Solver',
    ],
    heroDescription:
      'Computer Science student specializing in Artificial Intelligence and Machine Learning. I design and build practical software systems—from predictive ML pipelines and interactive web apps to low-level architecture visualizers.',
    location: 'Mangalagiri, Guntur District, Andhra Pradesh, India',
    availabilityStatus: 'Open to Internships & Collaborations',
    email: 'amarnathvavilala71@gmail.com',
    githubUsername: 'amarnath-vavilala',
    githubUrl: 'https://github.com/amarnath-vavilala',
    linkedinUrl: 'https://www.linkedin.com/in/shanmukha-gowri-amarnath-vavilala-47700533b/',
    // Path or URL to your PDF resume (e.g., '/resume.pdf' placed in public/resume.pdf)
    resumeUrl: '',
  },
  about: {
    title: 'Engineering with Logic, Curiosity & Purpose',
    lead: 'I am a Computer Science student specializing in Artificial Intelligence and Machine Learning, focused on turning complex algorithmic ideas into reliable, human-centered software.',
    paragraphs: [
      'My work sits at the intersection of machine learning, systems thinking, and full-stack web engineering. Whether I am training classification models with Scikit-learn, visualizing five-stage CPU pipelines, or building interactive cryptographic challenges for hackathons, I care deeply about clarity, correctness, and thoughtful user experience.',
      'I enjoy breaking down ambiguous problems into structured, testable components. Through hackathons and collaborative engineering projects, I continuously refine my craft—learning new architectures, writing maintainable TypeScript and Python, and bridging theoretical computer science with practical software.',
    ],
    education: {
      degree: 'B.Tech in Computer Science & Engineering',
      specialization: 'Specialization in Artificial Intelligence & Machine Learning',
      institution: 'SRM University AP',
      period: '2024 – 2028',
      focusAreas: [
        'Machine Learning & Data Modeling',
        'Data Structures & Algorithms',
        'Computer Architecture & Operating Systems',
        'Full-Stack Web Engineering',
      ],
    },
    pillars: [
      {
        title: 'AI & Machine Learning',
        description:
          'Exploring supervised learning, feature engineering, and data-driven decision systems with Python, NumPy, Pandas, and Scikit-learn.',
      },
      {
        title: 'Full-Stack Engineering',
        description:
          'Building responsive, type-safe applications with React, TypeScript, Tailwind CSS, Node.js, Express, and REST APIs.',
      },
      {
        title: 'Hackathons & Collaboration',
        description:
          'Shipping focused prototypes under real-world constraints, collaborating with peers, and iterating rapidly on user feedback.',
      },
      {
        title: 'Continuous Learning',
        description:
          'Strengthening fundamentals across operating systems, computer architecture, databases, and modern software design.',
      },
    ],
  },
  contact: {
    heading: "Let's Build Something Meaningful",
    description:
      'Have a project idea, hackathon collaboration, or engineering opportunity in mind? Reach out via the configured contact channels below.',
    // Provide a real endpoint (e.g. 'https://formspree.io/f/your-id') to enable form submissions.
    formEndpoint: '',
  },
};

/**
 * Configurable Project Links
 * Replace empty strings with your real repository and deployment URLs.
 */
export const PROJECT_LINKS: Record<
  string,
  {
    githubUrl: string;
    liveDemoUrl: string;
  }
> = {
  'signal-lost': {
    githubUrl: 'https://github.com/amarnath-vavilala/Signal-Lost-Game',
    liveDemoUrl: '',
  },
  'cpu-pipeline-visualizer': {
    githubUrl: 'https://github.com/amarnath-vavilala/CPU-Pipeline-and-Hazard-Visualizer',
    liveDemoUrl: '',
  },
  'orbit-ai-travel-companion': {
    githubUrl: 'https://github.com/amarnath-vavilala/Orbit-AI-Travel-Companion',
    liveDemoUrl: '',
  },
  'aging-quantum-affinity-scheduler': {
    githubUrl: 'https://github.com/amarnath-vavilala/Aging-Quantum-Affinity-Scheduler-AQAS-V2-',
    liveDemoUrl: '',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
