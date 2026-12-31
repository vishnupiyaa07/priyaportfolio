import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Education from '@/components/Education';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Achievements from '@/components/Achievements';
import Terminal from '@/components/Terminal';
import GitHubSection from '@/components/GitHubSection';
import LearningJourney from '@/components/LearningJourney';
import ResumeViewer from '@/components/ResumeViewer';
import Contact from '@/components/Contact';
import LoadingScreen from '@/components/LoadingScreen';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import PortfolioChatbot from '@/components/PortfolioChatbot';
import CustomCursor from '@/components/CustomCursor';
import NotFound from '@/components/NotFound';
import { useReducedMotion } from '@/hooks/usePortfolio';

function HomePage() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reduced);
  }, [reduced]);

  useEffect(() => {
    let clicks: number[] = [];
    let banner: HTMLDivElement | null = null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'v' || e.key === 'V' || e.key === 'k' || e.key === 'K') {
        const now = Date.now();
        clicks = [...clicks, now].filter((t) => now - t < 1600);
        if (clicks.length === 5) {
          clicks = [];
          if (!banner) {
            banner = document.createElement('div');
            banner.textContent = 'vishnupriya@portfolio: ~ stay curious, keep building. (Easter egg: VK)';
            banner.style.cssText =
              'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:300;background:linear-gradient(100deg,#3B82F6,#8B5CF6);color:#fff;padding:12px 22px;border-radius:14px;font:600 13px "Space Grotesk",sans-serif;box-shadow:0 8px 30px rgba(59,130,246,.35);transition:opacity .5s;';
            document.body.appendChild(banner);
            setTimeout(() => {
              if (banner) {
                banner.style.opacity = '0';
                setTimeout(() => banner?.remove(), 600);
                banner = null;
              }
            }, 3500);
          }
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="relative">
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Terminal />
        <GitHubSection />
        <LearningJourney />
        <Contact />
      </main>
      <Footer onOpenResume={() => setResumeOpen(true)} />
      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <BackToTop />
      <PortfolioChatbot />
      <CustomCursor />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
