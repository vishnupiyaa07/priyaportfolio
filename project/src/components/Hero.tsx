import { motion } from 'framer-motion';
import { ArrowDown, FolderGit2, Mail, Download, Github, Linkedin } from 'lucide-react';
import TechSphere from './TechSphere';
import { MagneticButton, Orb } from './ui';
import { profile } from '@/data/portfolioData';
import { useIsMobile, useReducedMotion } from '@/hooks/usePortfolio';

const floatIcons = [
  { label: 'Python', top: '12%', left: '8%', delay: 0 },
  { label: 'C++', top: '22%', right: '10%', delay: 0.6 },
  { label: 'Java', bottom: '20%', left: '12%', delay: 1.2 },
  { label: 'React', bottom: '14%', right: '8%', delay: 0.3 },
  { label: 'Flask', top: '48%', left: '3%', delay: 0.9 },
  { label: 'SQL', top: '40%', right: '3%', delay: 1.5 },
];

export default function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const show3D = !isMobile && !reduced;

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden grid-pattern">
      <Orb className="h-[420px] w-[420px] -top-24 -left-24 opacity-30" color="#3B82F6" />
      <Orb className="h-[360px] w-[360px] top-1/3 -right-24 opacity-25" color="#8B5CF6" />
      <Orb className="h-[260px] w-[260px] bottom-0 left-1/3 opacity-20" color="#22D3EE" />

      {show3D && (
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block" aria-hidden>
          <div className="h-full w-full opacity-80">
            <TechSphere />
          </div>
        </div>
      )}

      {!reduced &&
        floatIcons.map((f) => (
          <div
            key={f.label}
            aria-hidden
            className="animate-floaty glass absolute z-[1] hidden rounded-xl px-3.5 py-2 text-xs font-semibold md:block"
            style={{ ...f, top: f.top, left: f.left, right: f.right, bottom: f.bottom, animationDelay: `${f.delay}s`, color: 'var(--text-2)' }}
          >
            {f.label}
          </div>
        ))}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-8 pt-28 pb-20 lg:pt-20">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-5xl md:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.05]"
          >
            <span className="text-grad">Vishnupriya K</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 text-base md:text-xl font-medium tracking-wide"
            style={{ color: 'var(--text-2)' }}
          >
            {profile.subtitle}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 text-xl md:text-3xl font-semibold"
            style={{ color: 'var(--text)' }}
          >
            {profile.headline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-4 max-w-xl text-sm md:text-base leading-relaxed"
            style={{ color: 'var(--text-2)' }}
          >
            {profile.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <MagneticButton onClick={() => go('projects')}>
              Explore My Work <ArrowDown size={17} />
            </MagneticButton>
            <MagneticButton variant="outline" onClick={() => go('contact')}>
              Get In Touch <Mail size={17} />
            </MagneticButton>
            <MagneticButton variant="outline" onClick={onOpenResume}>
              Download Resume <Download size={17} />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 flex items-center gap-4"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="glass glow-card flex h-11 w-11 items-center justify-center rounded-xl"
              style={{ color: 'var(--text-2)' }}
            >
              <Github size={19} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="glass glow-card flex h-11 w-11 items-center justify-center rounded-xl"
              style={{ color: 'var(--text-2)' }}
            >
              <Linkedin size={19} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              className="glass glow-card flex h-11 w-11 items-center justify-center rounded-xl"
              style={{ color: 'var(--text-2)' }}
            >
              <Mail size={19} />
            </a>
            <span className="ml-2 hidden items-center gap-2 text-xs sm:flex" style={{ color: 'var(--text-2)' }}>
              <FolderGit2 size={14} className="text-[#22D3EE]" /> Open to opportunities in tech
            </span>
          </motion.div>
        </div>
      </div>

      <div
        aria-hidden
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[var(--text-2)] opacity-60 animate-bounce"
      >
        <ArrowDown size={22} />
      </div>
    </section>
  );
}
