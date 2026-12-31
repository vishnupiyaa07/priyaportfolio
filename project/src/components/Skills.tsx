import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, FolderGit2 } from 'lucide-react';
import { skills, skillCategories, projects, type SkillCategory } from '@/data/portfolioData';
import { SectionHeading, Orb, TiltCard } from './ui';

export default function Skills() {
  const [category, setCategory] = useState<SkillCategory>('All');
  const [selected, setSelected] = useState<string | null>(null);

  const visible = skills.filter((s) => category === 'All' || s.category === category);
  const selectedSkill = skills.find((s) => s.name === selected);
  const relatedProjects = selectedSkill?.relatedProjects
    ?.map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);

  const goToProject = () => {
    setSelected(null);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      <Orb className="h-[340px] w-[340px] bottom-0 -left-32 opacity-20" color="#22D3EE" />
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading kicker="Skills" title="Technology Toolkit" />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs md:text-sm font-medium transition-all duration-300 ${
                category === cat.id ? 'bg-grad text-white shadow-lg shadow-blue-500/25' : 'glass glow-card'
              }`}
              style={category !== cat.id ? { color: 'var(--text-2)' } : undefined}
            >
              <cat.icon size={14} />
              {cat.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((skill) => {
              const hasProjects = !!skill.relatedProjects?.length;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <TiltCard
                    className={`p-5 ${hasProjects ? 'cursor-pointer' : ''}`}
                    onClick={hasProjects ? () => setSelected(skill.name) : undefined}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{skill.name}</span>
                      {hasProjects && <ArrowRight size={14} className="shrink-0 text-[#22D3EE]" />}
                    </div>
                    <span className="mt-2 inline-block rounded-md bg-gradient-to-r from-[#3B82F6]/15 to-[#8B5CF6]/15 px-2 py-0.5 text-[10px] font-medium text-[#3B82F6]">
                      {skill.category}
                    </span>
                    {hasProjects && (
                      <p className="mt-2 text-[10px]" style={{ color: 'var(--text-2)' }}>
                        Click to see related projects
                      </p>
                    )}
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
              onClick={() => setSelected(null)}
            >
              <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
              <motion.div
                initial={{ scale: 0.92, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.92, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="glass relative w-full max-w-md rounded-2xl p-6"
                style={{ background: 'var(--bg-2)' }}
              >
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="absolute right-4 top-4 text-[var(--text-2)] hover:text-[#8B5CF6]"
                >
                  <X size={20} />
                </button>
                <h3 className="text-lg font-bold" style={{ color: 'var(--text)' }}>{selectedSkill.name}</h3>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-2)' }}>
                  Connected projects using this technology:
                </p>
                <div className="mt-4 space-y-3">
                  {relatedProjects?.map((p) => p && (
                    <button
                      key={p.id}
                      onClick={goToProject}
                      className="glass glow-card flex w-full items-center gap-3 rounded-xl p-4 text-left"
                    >
                      <FolderGit2 size={18} className="shrink-0 text-[#3B82F6]" />
                      <div>
                        <p className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{p.title}</p>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--text-2)' }}>
                          {p.technologies.join(' · ')} — {p.status}
                        </p>
                      </div>
                    </button>
                  ))}
                  {relatedProjects?.length === 0 && (
                    <p className="text-sm" style={{ color: 'var(--text-2)' }}>No linked projects yet.</p>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
