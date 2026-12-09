import { MotionConfig } from 'framer-motion';
import { CustomCursor } from './components/fx/CustomCursor';
import { LoadingScreen } from './components/fx/LoadingScreen';
import { ParticleBackground } from './components/fx/ParticleBackground';
import { ScrollProgress } from './components/fx/ScrollProgress';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ContactSection } from './components/sections/ContactSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { GitHubSection } from './components/sections/GitHubSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100 overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-sm"
        >
          Skip to main content
        </a>

        <LoadingScreen />
        <ScrollProgress />
        <CustomCursor />
        <ParticleBackground />
        <Navbar />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <AchievementsSection />
          <GitHubSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
