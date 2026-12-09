import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_CONFIG } from '../../data/portfolioConfig';
import { isValidEmail, isValidHttpUrl } from '../../utils/configHelpers';

export function Footer() {
  const { profile } = PORTFOLIO_CONFIG;
  const year = new Date().getFullYear();

  const hasGithub = isValidHttpUrl(profile.githubUrl);
  const hasLinkedin = isValidHttpUrl(profile.linkedinUrl);
  const hasEmail = isValidEmail(profile.email);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#04060c]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <p className="font-display text-lg font-semibold text-white">
              {profile.name}
            </p>
            <p className="text-xs font-mono text-slate-400">
              {profile.headline}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-slate-400 hover:text-cyan-300 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {hasGithub && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg glass-panel text-slate-300 hover:text-white"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {hasLinkedin && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg glass-panel text-slate-300 hover:text-white"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {hasEmail && (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="p-2 rounded-lg glass-panel text-slate-300 hover:text-white"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg glass-panel glass-panel-hover text-xs font-mono text-cyan-300 cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 font-mono">
          <p>&copy; {year} {profile.name}. All rights reserved.</p>
          <p>Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
