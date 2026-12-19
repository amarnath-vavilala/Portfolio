export type NavSectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'achievements'
  | 'contact';

export type NavItem = {
  id: NavSectionId;
  label: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  subtitle: string;
  accent: 'blue' | 'purple' | 'cyan' | 'indigo';
  skills: {
    name: string;
    tag: string;
  }[];
};

export type ProjectVisualTheme = 'signal' | 'pipeline' | 'orbit' | 'scheduler';

export type ProjectItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  features: string[];
  technologies: string[];
  category: 'Full-Stack' | 'Systems & Architecture' | 'AI / ML' | 'Operating Systems';
  visualTheme: ProjectVisualTheme;
  githubUrl: string;
  liveDemoUrl: string;
  highlights: string[];
};

export type TimelineItem = {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: 'education' | 'internship' | 'specialization' | 'project' | 'hackathon' | 'milestone';
  description: string;
  tags: string[];
  isPlaceholder?: boolean;
};

export type AchievementItem = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Hackathon' | 'Project' | 'Certification' | 'Coursework' | 'Academic';
  description: string;
  credentialUrl: string;
  isPlaceholder?: boolean;
};

export type PortfolioConfig = {
  profile: {
    name: string;
    initials: string;
    headline: string;
    heroHeading: string;
    rotatingRoles: string[];
    heroDescription: string;
    location: string;
    availabilityStatus: string;
    email: string;
    githubUsername: string;
    githubUrl: string;
    linkedinUrl: string;
    resumeUrl: string;
  };
  about: {
    title: string;
    lead: string;
    paragraphs: string[];
    education: {
      degree: string;
      specialization: string;
      institution: string;
      period: string;
      focusAreas: string[];
    };
    pillars: {
      title: string;
      description: string;
    }[];
  };
  contact: {
    heading: string;
    description: string;
    /**
     * Configure a real form endpoint (e.g., Formspree, Web3Forms, or your own backend API)
     * before enabling live form submission. Leave empty ('') until configured.
     */
    formEndpoint: string;
  };
};
