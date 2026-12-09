import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  BookMarked,
  ExternalLink,
  GitFork,
  Github,
  Loader2,
  Star,
  Users,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolioConfig';
import { isConfiguredValue, isValidHttpUrl } from '../../utils/configHelpers';

type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
};

type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
};

type LanguageStat = {
  language: string;
  count: number;
  percentage: number;
};

export function GitHubSection() {
  const { githubUsername, githubUrl } = PORTFOLIO_CONFIG.profile;
  const isUsernameConfigured = isConfiguredValue(githubUsername);
  const profileLink = isValidHttpUrl(githubUrl)
    ? githubUrl
    : isUsernameConfigured
      ? `https://github.com/${githubUsername}`
      : '';

  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [languages, setLanguages] = useState<LanguageStat[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isUsernameConfigured) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const fetchGitHubData = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(githubUsername)}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(githubUsername)}/repos?sort=updated&per_page=12`,
            { signal: controller.signal },
          ),
        ]);

        if (!userRes.ok) {
          throw new Error(`GitHub API returned ${userRes.status} for user "${githubUsername}".`);
        }

        const userData = (await userRes.json()) as GitHubUser;
        setUser(userData);

        if (reposRes.ok) {
          const repoData = (await reposRes.json()) as GitHubRepo[];
          const ownRepos = repoData.filter((r) => !r.fork);
          setRepos(ownRepos.slice(0, 6));

          const counts = new Map<string, number>();
          ownRepos.forEach((repo) => {
            if (repo.language) {
              counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
            }
          });

          const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
          if (total > 0) {
            const stats = Array.from(counts.entries())
              .map(([language, count]) => ({
                language,
                count,
                percentage: Math.round((count / total) * 100),
              }))
              .sort((a, b) => b.count - a.count)
              .slice(0, 6);
            setLanguages(stats);
          }
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError((err as Error).message || 'Unable to fetch GitHub profile data.');
        }
      } finally {
        setLoading(false);
      }
    };

    void fetchGitHubData();
    return () => controller.abort();
  }, [githubUsername, isUsernameConfigured]);

  return (
    <section
      aria-labelledby="github-showcase-heading"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="mb-10 flex flex-wrap items-end justify-between gap-4"
      >
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-xs font-mono uppercase tracking-widest text-cyan-300 mb-4">
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Open Source &amp; Code</span>
          </div>
          <h2
            id="github-showcase-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50"
          >
            GitHub Activity &amp; Repositories
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Live public repository and language breakdown fetched directly from GitHub when configured.
          </p>
        </div>

        {profileLink && (
          <a
            href={profileLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-panel glass-panel-hover text-sm font-medium text-slate-100"
          >
            <Github className="w-4 h-4 text-cyan-300" aria-hidden="true" />
            <span>View GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          </a>
        )}
      </motion.div>

      {!isUsernameConfigured ? (
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-blue-400/20">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-300">
                <AlertCircle className="w-4 h-4" aria-hidden="true" />
                <span>GitHub Username Not Configured</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-white">
                Connect Your Live GitHub Profile
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Set <code className="text-cyan-300">profile.githubUsername</code> and{' '}
                <code className="text-cyan-300">profile.githubUrl</code> in{' '}
                <code className="text-slate-200">src/data/portfolioConfig.ts</code> to automatically display your real public repositories, follower stats, and language distribution without fabricating data.
              </p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs text-slate-300 shrink-0">
              githubUsername: &quot;your-handle&quot;
            </div>
          </div>
        </div>
      ) : loading ? (
        <div className="glass-panel rounded-2xl p-10 flex items-center justify-center gap-3 text-slate-300">
          <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
          <span className="text-sm font-mono">Fetching public GitHub data for @{githubUsername}...</span>
        </div>
      ) : error ? (
        <div className="glass-panel rounded-2xl p-6 border border-red-400/25 flex items-start gap-3 text-red-200">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div className="text-sm space-y-1">
            <p className="font-medium">Could not load GitHub data</p>
            <p className="text-slate-400">{error}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Profile Summary & Language Distribution */}
          {user && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 glass-panel rounded-2xl p-6 flex items-center gap-4">
                <img
                  src={user.avatar_url}
                  alt={`${user.login} avatar`}
                  loading="lazy"
                  className="w-16 h-16 rounded-2xl border border-blue-400/30 object-cover"
                />
                <div className="space-y-1.5 min-w-0">
                  <h3 className="font-display text-lg font-semibold text-white truncate">
                    {user.name || user.login}
                  </h3>
                  <p className="text-xs font-mono text-cyan-300">@{user.login}</p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <BookMarked className="w-3.5 h-3.5 text-blue-400" />
                      {user.public_repos} repos
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-purple-400" />
                      {user.followers} followers
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 glass-panel rounded-2xl p-6 space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Language Distribution (Recent Public Repositories)
                </h4>
                {languages.length > 0 ? (
                  <div className="space-y-2.5">
                    <div className="flex h-2.5 w-full rounded-full overflow-hidden bg-slate-900">
                      {languages.map((lang, idx) => {
                        const colors = [
                          'bg-blue-500',
                          'bg-cyan-400',
                          'bg-purple-500',
                          'bg-indigo-400',
                          'bg-emerald-400',
                          'bg-slate-400',
                        ];
                        return (
                          <div
                            key={lang.language}
                            style={{ width: `${lang.percentage}%` }}
                            className={colors[idx % colors.length]}
                            title={`${lang.language}: ${lang.percentage}%`}
                          />
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-300 font-mono">
                      {languages.map((lang) => (
                        <span key={lang.language}>
                          {lang.language} <span className="text-slate-500">{lang.percentage}%</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-slate-400">No language metadata available yet.</p>
                )}
              </div>
            </div>
          )}

          {/* Repository Grid */}
          {repos.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display font-semibold text-white truncate">
                        {repo.name}
                      </h4>
                      <ExternalLink className="w-4 h-4 text-slate-500 shrink-0" />
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400 line-clamp-2">
                      {repo.description || 'No description provided.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/80">
                    <span>{repo.language || 'Code'}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-300" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="w-3.5 h-3.5 text-blue-300" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
