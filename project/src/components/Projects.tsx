import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Sparkles, Clock, ListChecks } from 'lucide-react';
import { projects, projectCategories, type Project } from '@/data/portfolioData';
import { SectionHeading, Orb, TiltCard } from './ui';

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.94, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 md:p-8"
        style={{ background: 'var(--bg-2)' }}
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 text-[var(--text-2)] hover:text-[#8B5CF6]"
        >
          <X size={20} />
        </button>

        <div className="h-28 w-full rounded-xl bg-grad opacity-90 mb-6" />
        <h3 className="text-xl md:text-2xl font-bold pr-8" style={{ color: 'var(--text)' }}>{project.title}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span key={t} className="rounded-full bg-gradient-to-r from-[#3B82F6]/15 to-[#8B5CF6]/15 px-3 py-1 text-xs font-medium text-[#3B82F6]">
              {t}
            </span>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>{project.description}</p>
        {project.features?.length ? (
          <div className="mt-6">
            <h4 className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--text)' }}>
              <ListChecks size={16} className="text-[#22D3EE]" /> Key capabilities
            </h4>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <div key={f} className="glass rounded-lg px-3.5 py-2.5 text-xs" style={{ color: 'var(--text-2)' }}>
                  {f}
                </div>
              ))}
            </div>
          </div>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          {project.githubUrl ? (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-grad px-5 py-2.5 text-sm font-medium text-white">
              <Github size={16} /> GitHub
            </a>
          ) : null}
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-grad px-5 py-2.5 text-sm font-medium text-white">
              <ExternalLink size={16} /> Live Demo
            </a>
          ) : null}
          {!project.githubUrl && !project.liveUrl && (
            <p className="inline-flex items-center gap-2 rounded-xl glass px-5 py-2.5 text-xs" style={{ color: 'var(--text-2)' }}>
              <Clock size={14} /> Repository and live demo links will be added once available.
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = projects.filter((p) => category === 'All' || p.category === category);

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <Orb className="h-[340px] w-[340px] top-10 -left-32 opacity-20" color="#8B5CF6" />
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading kicker="Projects" title="Things I'm Building" />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs md:text-sm font-medium transition-all duration-300 ${
                category === cat ? 'bg-grad text-white shadow-lg shadow-blue-500/25' : 'glass glow-card'
              }`}
              style={category !== cat ? { color: 'var(--text-2)' } : undefined}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45 }}
                className={project.featured ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <TiltCard className="group h-full overflow-hidden">
                  <div className="relative h-36 overflow-hidden">
                    <div className="absolute inset-0 bg-grad transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 grid-pattern opacity-40" />
                    {project.featured && (
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                        <Sparkles size={12} /> Featured
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base md:text-lg font-bold leading-snug" style={{ color: 'var(--text)' }}>
                        {project.title}
                      </h3>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                          project.status === 'In Progress'
                            ? 'bg-[#22D3EE]/10 text-[#22D3EE]'
                            : 'bg-[#3B82F6]/10 text-[#3B82F6]'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>{project.short}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((t) => (
                        <span key={t} className="rounded-md glass px-2.5 py-1 text-[10px] font-medium" style={{ color: 'var(--text-2)' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => setSelected(project)}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#3B82F6] transition-colors hover:text-[#8B5CF6]"
                    >
                      View details <ExternalLink size={14} />
                    </button>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
