import { motion } from 'framer-motion';
import { aboutText, aboutCards } from '@/data/portfolioData';
import { SectionHeading, Orb, TiltCard } from './ui';
import { useIsMobile } from '@/hooks/usePortfolio';

export default function About() {
  const isMobile = useIsMobile();
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <Orb className="h-[300px] w-[300px] top-10 -right-32 opacity-20" color="#3B82F6" />
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading kicker="About Me" title="Who I Am" />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
          <div className="space-y-5">
            {aboutText.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: isMobile ? 0 : -24, y: isMobile ? 20 : 0 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="text-sm md:text-base leading-relaxed"
                style={{ color: 'var(--text-2)' }}
              >
                {para}
              </motion.p>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {aboutCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
              >
                <TiltCard className="h-full p-6">
                  <card.icon className="mb-4 h-8 w-8 text-[#3B82F6]" strokeWidth={1.7} />
                  <h3 className="mb-2 text-sm font-semibold" style={{ color: 'var(--text)' }}>{card.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>{card.text}</p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
