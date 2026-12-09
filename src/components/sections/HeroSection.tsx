import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolioConfig';
import { isValidEmail, isValidHttpUrl } from '../../utils/configHelpers';
import { ResumeModal } from '../resume/ResumeModal';

export function HeroSection() {
  const { profile } = PORTFOLIO_CONFIG;
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || profile.rotatingRoles.length <= 1) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [shouldReduceMotion, profile.rotatingRoles.length]);

  const hasGithub = isValidHttpUrl(profile.githubUrl);
  const hasLinkedin = isValidHttpUrl(profile.linkedinUrl);
  const hasEmail = isValidEmail(profile.email);
  const hasResume = isValidHttpUrl(profile.resumeUrl);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="relative min-h-screen flex items-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
        {/* Left Column: Copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Status badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel border border-blue-400/20 text-xs font-mono text-slate-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <span>{profile.availabilityStatus}</span>
          </div>

          {/* Headline */}
          <p className="text-sm sm:text-base font-mono text-blue-300/90 tracking-wide">
            {profile.headline}
          </p>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-gradient-primary">
            {profile.heroHeading}
          </h1>

          {/* Rotating Role */}
          <div className="flex items-center gap-3 text-lg sm:text-xl font-medium text-slate-200 h-8">
            <span className="text-slate-400 font-mono text-sm">role://</span>
            <div className="relative overflow-hidden h-7 flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={profile.rotatingRoles[roleIndex]}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="text-cyan-300 font-display font-semibold"
                >
                  {profile.rotatingRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
            {profile.heroDescription}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-600/20 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            {hasResume ? (
              <a
                href={profile.resumeUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base text-slate-200 glass-panel glass-panel-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base text-slate-200 glass-panel glass-panel-hover cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="w-4 h-4 text-cyan-300" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            )}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 pt-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 mr-1">
              Connect
            </span>

            {hasGithub ? (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl glass-panel glass-panel-hover text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Github className="w-5 h-5" />
              </a>
            ) : (
              <span
                title="Configure profile.githubUrl in portfolioConfig.ts"
                aria-label="GitHub URL not configured"
                className="p-2.5 rounded-xl glass-panel text-slate-600 cursor-not-allowed"
              >
                <Github className="w-5 h-5" />
              </span>
            )}

            {hasLinkedin ? (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl glass-panel glass-panel-hover text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            ) : (
              <span
                title="Configure profile.linkedinUrl in portfolioConfig.ts"
                aria-label="LinkedIn URL not configured"
                className="p-2.5 rounded-xl glass-panel text-slate-600 cursor-not-allowed"
              >
                <Linkedin className="w-5 h-5" />
              </span>
            )}

            {hasEmail ? (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-xl glass-panel glass-panel-hover text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Mail className="w-5 h-5" />
              </a>
            ) : (
              <span
                title="Configure profile.email in portfolioConfig.ts"
                aria-label="Email not configured"
                className="p-2.5 rounded-xl glass-panel text-slate-600 cursor-not-allowed"
              >
                <Mail className="w-5 h-5" />
              </span>
            )}
          </div>
        </motion.div>

        {/* Right Column: Developer Identity Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative">
            {/* Subtle backdrop glow */}
            <div
              className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-500/20 via-purple-500/20 to-cyan-400/20 blur-xl opacity-70"
              aria-hidden="true"
            />
            <div className="relative glass-panel rounded-2xl p-6 border border-blue-400/20 space-y-5">
              {/* Top window chrome */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400">
                    identity.profile.ts
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-400/20 font-mono text-[11px] text-cyan-300">
                  AI/ML · CS
                </span>
              </div>

              {/* Monogram & Core Spec */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600/30 via-purple-600/30 to-cyan-500/20 border border-blue-400/30 flex items-center justify-center shrink-0">
                  <span className="font-display text-xl font-bold text-white tracking-wider">
                    {profile.initials}
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">
                    {profile.name}
                  </h2>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">
                    {profile.location}
                  </p>
                </div>
              </div>

              {/* Architecture Matrix */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-900/70 border border-slate-800/90 p-3.5">
                  <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono mb-1.5">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Intelligence</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Random Forest, Scikit-learn, Pandas, NumPy
                  </p>
                </div>

                <div className="rounded-xl bg-slate-900/70 border border-slate-800/90 p-3.5">
                  <div className="flex items-center gap-2 text-blue-300 text-xs font-mono mb-1.5">
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Full-Stack</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    React, TypeScript, Node.js, Express, REST
                  </p>
                </div>

                <div className="rounded-xl bg-slate-900/70 border border-slate-800/90 p-3.5 col-span-2">
                  <div className="flex items-center justify-between text-purple-300 text-xs font-mono mb-1.5">
                    <span className="flex items-center gap-2">
                      <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Systems &amp; Architecture</span>
                    </span>
                    <span className="text-[11px] text-slate-500">4 Featured Builds</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    MIPS 5-Stage Pipeline Visualizer · Multi-CPU AQAS Scheduler · Cryptography Game
                  </p>
                </div>
              </div>

              {/* Code snippet footer */}
              <div className="rounded-xl bg-[#04060c] border border-slate-800/80 p-3.5 font-mono text-xs text-slate-400 space-y-1">
                <div>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-cyan-300">focus</span> = [
                  <span className="text-emerald-300">&apos;AI/ML&apos;</span>,{' '}
                  <span className="text-emerald-300">&apos;Full-Stack&apos;</span>,{' '}
                  <span className="text-emerald-300">&apos;Systems&apos;</span>];
                </div>
                <div>
                  <span className="text-purple-400">export default</span>{' '}
                  <span className="text-blue-300">solveWithPrecision</span>(focus);
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
