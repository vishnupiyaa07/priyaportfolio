import { motion } from 'framer-motion';
import { CheckCircle2, Loader, Circle } from 'lucide-react';
import { learningJourney } from '@/data/portfolioData';
import { SectionHeading, Orb } from './ui';

const statusMeta = {
  completed: { icon: CheckCircle2, label: 'Completed', color: '#34D399' },
  ongoing: { icon: Loader, label: 'Ongoing', color: '#3B82F6' },
  future: { icon: Circle, label: 'Future', color: '#94A3B8' },
};

export default function LearningJourney() {
  return (
    <section id="journey" className="relative py-24 md:py-32 overflow-hidden">
      <Orb className="h-[280px] w-[280px] top-1/3 -right-28 opacity-15" color="#22D3EE" />
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <SectionHeading kicker="Learning Journey" title="Always Growing" />

        <div className="relative pl-10 md:pl-14">
          <div className="absolute left-3 md:left-5 top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-[#3B82F6] via-[#8B5CF6] to-[var(--line)]" />
          {learningJourney.map((m, i) => {
            const meta = statusMeta[m.status];
            return (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.08, 0.4) }}
                className="relative pb-8 last:pb-0"
              >
                <span
                  className="absolute -left-[34px] md:-left-[38px] top-1 flex h-7 w-7 items-center justify-center rounded-full glass"
                  style={{ color: meta.color }}
                >
                  <meta.icon size={14} className={m.status === 'ongoing' ? 'animate-spin' : ''} style={{ animationDuration: '3s' }} />
                </span>
                <div className="glass glow-card rounded-2xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm md:text-base font-bold" style={{ color: 'var(--text)' }}>{m.title}</h3>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                      style={{ color: meta.color, background: `${meta.color}1a` }}
                    >
                      {meta.label}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>{m.detail}</p>
                  <p className="mt-2 font-mono text-[10px]" style={{ color: 'var(--text-2)' }}>{m.period}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
