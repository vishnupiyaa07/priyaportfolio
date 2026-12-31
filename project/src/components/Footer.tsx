import { Heart, ArrowUp } from 'lucide-react';
import { navLinks, profile } from '@/data/portfolioData';

export default function Footer({ onOpenResume }: { onOpenResume: () => void }) {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <footer className="relative border-t border-[var(--line)] py-12">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-grad text-sm font-bold text-white">VK</span>
            <div>
              <p className="text-sm font-bold" style={{ color: 'var(--text)' }}>{profile.name}</p>
              <p className="text-xs" style={{ color: 'var(--text-2)' }}>{profile.location}</p>
            </div>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button onClick={() => go(l.id)} className="text-xs transition-colors hover:text-[#3B82F6]" style={{ color: 'var(--text-2)' }}>
                    {l.label}
                  </button>
                </li>
              ))}
              <li>
                <button onClick={onOpenResume} className="text-xs transition-colors hover:text-[#3B82F6]" style={{ color: 'var(--text-2)' }}>
                  Resume
                </button>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="glass flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold" style={{ color: 'var(--text-2)' }}>
              GH
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="glass flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold" style={{ color: 'var(--text-2)' }}>
              IN
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="glass flex h-9 w-9 items-center justify-center rounded-lg" style={{ color: 'var(--text-2)' }}>
              @
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[var(--line)] pt-6 text-[11px] md:flex-row" style={{ color: 'var(--text-2)' }}>
          <p>© {new Date().getFullYear()} Vishnupriya K. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={11} className="text-[#8B5CF6]" fill="currentColor" /> using React
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1.5 transition-colors hover:text-[#3B82F6]"
          >
            Back to top <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  );
}
