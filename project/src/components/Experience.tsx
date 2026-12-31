import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import { experience } from '@/data/portfolioData';
import { SectionHeading, Orb } from './ui';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden" style={{ background: 'var(--bg-2)' }}>
      <Orb className="h-[300px] w-[300px] top-1/4 -right-32 opacity-20" color="#3B82F6" />
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <SectionHeading kicker="Experience" title="Professional Journey" />

        <div className="relative pl-10 md:pl-14">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1 }}
            className="absolute left-3 md:left-5 top-2 h-[calc(100%-16px)] w-px origin-top bg-gradient-to-b from-[#3B82F6] via-[#8B5CF6] to-transparent"
          />
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.2 }}
            className="absolute -left-0.5 md:left-0 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-grad text-white"
          >
            <experience.icon size={13} />
          </motion.span>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="glass glow-card rounded-2xl p-6 md:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg md:text-xl font-bold" style={{ color: 'var(--text)' }}>{experience.role}</h3>
                <p className="mt-1 text-sm font-medium text-[#3B82F6]">{experience.company}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22D3EE]/10 px-3 py-1 text-xs font-semibold text-[#22D3EE]">
                <BadgeCheck size={13} /> {experience.status}
              </span>
            </div>
            <ul className="mt-6 space-y-3">
              {experience.responsibilities.map((r, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.15 + i * 0.1 }}
                  className="flex items-start gap-3 text-sm leading-relaxed"
                  style={{ color: 'var(--text-2)' }}
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-grad" />
                  {r}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
