import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, BookOpen, RefreshCw, ExternalLink } from 'lucide-react';
import { profile } from '@/data/portfolioData';
import { SectionHeading, Orb } from './ui';

interface Repo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
}

interface ProfileData {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  html_url: string;
  avatar_url: string;
}

type State = 'loading' | 'ready' | 'error';

export default function GitHubSection() {
  const [state, setState] = useState<State>('loading');
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState('loading');
    Promise.all([
      fetch(`https://api.github.com/users/${profile.githubUser}`),
      fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=6`),
    ])
      .then(async ([pRes, rRes]) => {
        if (!pRes.ok || !rRes.ok) throw new Error('GitHub API unavailable');
        const p = await pRes.json();
        const r = await rRes.json();
        if (cancelled) return;
        setProfileData(p);
        setRepos(Array.isArray(r) ? r : []);
        setState('ready');
      })
      .catch(() => {
        if (!cancelled) setState('error');
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return (
    <section id="github" className="relative py-24 md:py-32 overflow-hidden" style={{ background: 'var(--bg-2)' }}>
      <Orb className="h-[300px] w-[300px] top-10 left-1/4 opacity-15" color="#8B5CF6" />
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading kicker="GitHub" title="Open Source Activity" />

        {state === 'loading' && (
          <div className="flex flex-col items-center justify-center gap-4 py-16" role="status" aria-live="polite">
            <RefreshCw size={30} className="animate-spin text-[#3B82F6]" />
            <p className="text-sm" style={{ color: 'var(--text-2)' }}>Fetching GitHub data…</p>
          </div>
        )}

        {state === 'error' && (
          <div className="glass glow-card mx-auto max-w-lg rounded-2xl p-8 text-center" role="alert">
            <Github size={36} className="mx-auto mb-4 text-[var(--text-2)]" />
            <h3 className="text-base font-semibold" style={{ color: 'var(--text)' }}>GitHub data is unavailable right now</h3>
            <p className="mt-2 text-xs" style={{ color: 'var(--text-2)' }}>
              The GitHub API could not be reached. You can always view the profile directly.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-grad px-5 py-2.5 text-sm font-medium text-white"
              >
                <ExternalLink size={15} /> Visit GitHub profile
              </a>
              <button
                onClick={() => setAttempt((a) => a + 1)}
                className="glass rounded-xl px-5 py-2.5 text-sm font-medium"
                style={{ color: 'var(--text)' }}
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {state === 'ready' && profileData && (
          <div className="space-y-6">
            <motion.a
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              href={profileData.html_url}
              target="_blank"
              rel="noreferrer"
              className="glass glow-card flex flex-wrap items-center gap-5 rounded-2xl p-6"
            >
              <img
                src={profileData.avatar_url}
                alt={`${profileData.login} avatar`}
                loading="lazy"
                className="h-16 w-16 rounded-full border-2 border-[#3B82F6]/40"
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>{profileData.name || profileData.login}</h3>
                <p className="text-xs" style={{ color: 'var(--text-2)' }}>@{profileData.login}</p>
                {profileData.bio && <p className="mt-1.5 text-xs" style={{ color: 'var(--text-2)' }}>{profileData.bio}</p>}
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6]/15 to-[#8B5CF6]/15 px-4 py-2 text-sm font-semibold text-[#3B82F6]">
                <BookOpen size={15} /> {profileData.public_repos} public repositories
              </div>
            </motion.a>

            {repos.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {repos.map((repo, i) => (
                  <motion.a
                    key={repo.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: Math.min(i * 0.07, 0.4) }}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="glass glow-card flex flex-col rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="truncate text-sm font-bold text-[#3B82F6]">{repo.name}</h4>
                      <Github size={15} className="shrink-0" style={{ color: 'var(--text-2)' }} />
                    </div>
                    <p className="mt-2 flex-1 text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>
                      {repo.description || 'No description provided.'}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px]" style={{ color: 'var(--text-2)' }}>
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-grad" /> {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1"><Star size={12} /> {repo.stargazers_count}</span>
                      <span className="flex items-center gap-1"><GitFork size={12} /> {repo.forks_count}</span>
                    </div>
                  </motion.a>
                ))}
              </div>
            ) : (
              <div className="glass rounded-2xl p-8 text-center">
                <p className="text-sm" style={{ color: 'var(--text-2)' }}>
                  No public repositories to display yet. Repository links will appear here as projects are published.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
