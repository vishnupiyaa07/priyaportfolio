import { motion } from 'framer-motion';
import { achievements, languages } from '@/data/portfolioData';
import { SectionHeading, Orb, TiltCard } from './ui';

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 md:py-32 overflow-hidden" style={{ background: 'var(--bg-2)' }}>
      <Orb className="h-[320px] w-[320px] bottom-0 right-1/4 opacity-20" color="#F59E0B" />
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <SectionHeading kicker="Achievements" title="Recognition" />

        <div className="grid gap-6 md:grid-cols-2 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <TiltCard className="relative overflow-hidden p-8">
              <div
                aria-hidden
                className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-25 blur-3xl"
                style={{ background: 'linear-gradient(135deg, #F59E0B, #8B5CF6)' }}
              />
              <div className="relative">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400/25 to-violet-500/25 text-amber-400">
                  {(() => { const Icon = achievements[0].icon; return <Icon size={30} />; })()}
                </div>
                <h3 className="text-lg font-bold" style={{ color: 'var(--text)' }}>{achievements[0].title}</h3>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                  {achievements[0].description}
                </p>
                <div className="mt-5 flex gap-2">
                  <span className="rounded-full bg-gradient-to-r from-amber-400/20 to-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-400">Year 1</span>
                  <span className="rounded-full bg-gradient-to-r from-amber-400/20 to-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-400">Year 2</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <TiltCard className="p-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--text-2)' }}>Languages</h3>
              <div className="mt-5 space-y-3">
                {languages.map((lang) => (
                  <div key={lang.name} className="glass glow-card flex items-center gap-4 rounded-xl px-5 py-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-grad text-white">
                      <lang.icon size={16} />
                    </span>
                    <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>{lang.name}</span>
                  </div>
                ))}
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
