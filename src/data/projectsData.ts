import type { ProjectItem } from '../types/portfolio';
import { PROJECT_LINKS } from './portfolioConfig';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'signal-lost',
    title: 'SIGNAL LOST',
    subtitle: 'Reddit Hackathon Cryptographic Game',
    description:
      'An interactive cryptography and daily decoding game developed for a Reddit hackathon, blending cipher mechanics with persistent player progression.',
    longDescription:
      'Built for the Reddit Devvit Hackathon, SIGNAL LOST challenges players to intercept and decode daily encrypted transmissions. It combines multi-layered cryptographic puzzles with streak tracking, achievements, and competitive leaderboards.',
    features: [
      'Daily decoding challenges with fresh cryptographic transmissions',
      'Interactive cryptographic puzzle mechanics and clue inspection',
      'Persistent user progression and streak tracking',
      'Unlockable achievement system for solving milestones',
      'Competitive community leaderboards',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Devvit'],
    category: 'Full-Stack',
    visualTheme: 'signal',
    githubUrl: PROJECT_LINKS['signal-lost'].githubUrl,
    liveDemoUrl: PROJECT_LINKS['signal-lost'].liveDemoUrl,
    highlights: ['Hackathon Project', 'Daily Cipher Engine', 'Leaderboards'],
  },
  {
    id: 'cpu-pipeline-visualizer',
    title: 'CPU PIPELINE & HAZARD VISUALIZER',
    subtitle: 'Five-Stage MIPS Architecture Simulator',
    description:
      'A five-stage MIPS pipeline simulator that visualizes instruction execution, hazard detection, forwarding paths, and cycle-by-cycle performance.',
    longDescription:
      'An educational computer architecture tool that steps through MIPS assembly instructions across Fetch, Decode, Execute, Memory, and Write-Back stages, exposing data/control hazards, forwarding logic, and stall insertion in real time.',
    features: [
      'Complete IF, ID, EX, MEM, and WB pipeline stage simulation',
      'Automated data and control hazard detection',
      'Interactive forwarding and pipeline stalling visualization',
      'Cycle-by-cycle pipeline execution diagram',
      'CPI (Cycles Per Instruction) and throughput performance analysis',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'MIPS', 'Architecture'],
    category: 'Systems & Architecture',
    visualTheme: 'pipeline',
    githubUrl: PROJECT_LINKS['cpu-pipeline-visualizer'].githubUrl,
    liveDemoUrl: PROJECT_LINKS['cpu-pipeline-visualizer'].liveDemoUrl,
    highlights: ['5-Stage MIPS', 'Hazard Detection', 'CPI Metrics'],
  },
  {
    id: 'orbit-ai-travel-companion',
    title: 'ORBIT: AI TRAVEL COMPANION',
    subtitle: 'Gemini AI Travel & Itinerary Assistant',
    description:
      'An AI-powered travel assistant built with TypeScript and the Gemini AI SDK that generates personalized itineraries, daily cost breakdowns, local safety insights, and translations.',
    longDescription:
      'Orbit leverages the @google/genai SDK to support travel planning for any city or town worldwide—combining budget-aware Global Orbit Scans, an AI travel consultant, local laws/emergency info, and a built-in voice and regional language translator.',
    features: [
      'Global Orbit Scan generating daily cost breakdowns in INR for any destination',
      'Orbit Agent AI consultant for deep research and real-time itinerary planning',
      'Local laws, customs, emergency contacts, and healthy food recommendations',
      'Built-in voice and regional language translator',
      'Multi-modal travel cost calculation (Walk, Bike, Car, Flight)',
    ],
    technologies: ['TypeScript', 'React', 'Gemini AI', '@google/genai', 'Tailwind CSS'],
    category: 'AI / ML',
    visualTheme: 'orbit',
    githubUrl: PROJECT_LINKS['orbit-ai-travel-companion'].githubUrl,
    liveDemoUrl: PROJECT_LINKS['orbit-ai-travel-companion'].liveDemoUrl,
    highlights: ['Gemini AI', 'Global Orbit Scan', 'Voice Translator'],
  },
  {
    id: 'aging-quantum-affinity-scheduler',
    title: 'AGING QUANTUM AFFINITY SCHEDULER',
    subtitle: 'Multi-CPU OS Scheduling Simulator',
    description:
      'A multi-CPU operating system scheduling simulator featuring classic algorithms alongside a custom Aging Quantum Affinity Scheduling (AQAS) algorithm.',
    longDescription:
      'Designed to benchmark CPU scheduling strategies across multiple cores, this simulator compares classic algorithms with a custom AQAS policy that balances starvation prevention, dynamic time quanta, and core affinity.',
    features: [
      'Supports FCFS, SJF, SRTF, Round Robin, and Priority scheduling',
      'Custom AQAS algorithm balancing aging, quantum, and CPU affinity',
      'Interactive multi-CPU Gantt chart visualization',
      'Detailed turnaround, waiting, and response time metrics',
      'CSV workload import and simulation result export',
    ],
    technologies: ['C++', 'TypeScript', 'React', 'OS Scheduling', 'CSV'],
    category: 'Operating Systems',
    visualTheme: 'scheduler',
    githubUrl: PROJECT_LINKS['aging-quantum-affinity-scheduler'].githubUrl,
    liveDemoUrl: PROJECT_LINKS['aging-quantum-affinity-scheduler'].liveDemoUrl,
    highlights: ['Custom AQAS', 'Multi-CPU Gantt', 'CSV Import/Export'],
  },
];
