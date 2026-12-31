import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { navLinks } from '@/data/portfolioData';
import { useActiveSection, useTheme, useScrollProgress } from '@/hooks/usePortfolio';

const ids = navLinks.map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);
  const { theme, toggle } = useTheme();
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent">
        <div
          className="h-full bg-grad transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass shadow-lg shadow-black/10' : 'bg-transparent border-b border-transparent'
        }`}
        style={scrolled ? { background: 'var(--glass-strong)', backdropFilter: 'blur(18px)' } : undefined}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 md:px-8 py-3.5">
          <button onClick={() => go('home')} className="flex items-center gap-2 shrink-0" aria-label="Go to home">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-grad text-sm font-bold text-white">VK</span>
            <span className="hidden sm:block text-sm font-semibold tracking-wide" style={{ color: 'var(--text)' }}>Vishnupriya K</span>
          </button>

          <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <li key={link.id} className="relative">
                <button
                  onClick={() => go(link.id)}
                  className={`px-3 py-2 text-[13px] xl:text-sm font-medium transition-colors duration-200 ${
                    active === link.id ? 'text-[#3B82F6]' : 'hover:text-[#8B5CF6]'
                  }`}
                  style={active !== link.id ? { color: 'var(--text-2)' } : undefined}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-grad"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="glass flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:text-[#8B5CF6]"
              style={{ color: 'var(--text)' }}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              className="lg:hidden glass flex h-9 w-9 items-center justify-center rounded-lg"
              style={{ color: 'var(--text)' }}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden glass"
              style={{ background: 'var(--glass-strong)' }}
            >
              <ul className="flex flex-col px-6 py-4 gap-1">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => go(link.id)}
                      className={`w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium ${
                        active === link.id ? 'text-[#3B82F6]' : ''
                      }`}
                      style={active !== link.id ? { color: 'var(--text-2)' } : undefined}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
