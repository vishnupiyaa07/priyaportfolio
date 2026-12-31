import { motion } from 'framer-motion';
import { education } from '@/data/portfolioData';
import { SectionHeading, Orb } from './ui';

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32 overflow-hidden" style={{ background: 'var(--bg-2)' }}>
      <Orb className="h-[300px] w-[300px] -top-20 left-1/4 opacity-20" color="#8B5CF6" />
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <SectionHeading kicker="Education" title="Academic Journey" />

        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="absolute left-[22px] md:left-1/2 top-0 h-full w-px origin-top bg-gradient-to-b from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE] md:-translate-x-1/2"
          />

          <div className="space-y-10">
            {education.map((edu, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={edu.title}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`relative flex ${left ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="absolute left-[22px] md:left-1/2 top-8 -translate-x-1/2">
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.25 }}
                      className="relative flex h-11 w-11 items-center justify-center rounded-full bg-grad text-white shadow-lg shadow-blue-500/30"
                    >
                      <edu.icon size={18} />
                      {edu.current && (
                        <span className="pulse-ring absolute inset-0 rounded-full" aria-hidden />
                      )}
                    </motion.span>
                  </div>

                  <div className={`ml-14 md:ml-0 md:w-1/2 ${left ? 'md:pr-14' : 'md:pl-14'}`}>
                    <div className="glass glow-card rounded-2xl p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-bold" style={{ color: 'var(--text)' }}>{edu.title}</h3>
                        <span className="shrink-0 rounded-full bg-gradient-to-r from-[#3B82F6]/20 to-[#8B5CF6]/20 px-3 py-1 text-xs font-semibold text-[#3B82F6]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-medium" style={{ color: 'var(--text)' }}>{edu.institution}</p>
                      {edu.board && (
                        <p className="text-xs mt-1" style={{ color: 'var(--text-2)' }}>{edu.board}</p>
                      )}
                      <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#22D3EE]/10 px-3 py-1.5 text-xs font-bold text-[#22D3EE]">
                        {edu.score}
                      </div>
                      {edu.detail && (
                        <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>{edu.detail}</p>
                      )}
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
