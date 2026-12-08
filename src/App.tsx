import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Dashboard } from './components/Dashboard';
import { DashboardAuthModal } from './components/DashboardAuthModal';
import { BugSquasher } from './components/BugSquasher';
import { FloatingActions } from './components/FloatingActions';
import { QAMarquee } from './components/QAMarquee';
import { AmbientBackground } from './components/AmbientBackground';
import {
  isSessionAuthenticated,
  lockDashboardSession,
  markSessionActive,
} from './utils/auth';

gsap.registerPlugin(ScrollTrigger);

const AppShell: React.FC = () => {
  const { activeView, setActiveView } = usePortfolio();
  const [introDone, setIntroDone] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const openProtectedDashboard = useCallback(() => {
    if (isSessionAuthenticated()) {
      markSessionActive();
      setActiveView('dashboard');
      window.scrollTo({ top: 0 });
    } else {
      setAuthModalOpen(true);
    }
  }, [setActiveView]);

  // Secret URL (#admin or ?admin=1) + Keyboard Shortcut (Ctrl+Shift+D)
  useEffect(() => {
    const checkHashOrQuery = () => {
      const hash = window.location.hash.toLowerCase();
      const params = new URLSearchParams(window.location.search);
      if (hash === '#admin' || params.get('admin') === '1') {
        openProtectedDashboard();
        window.history.replaceState(null, '', window.location.pathname);
      }
    };

    checkHashOrQuery();
    window.addEventListener('hashchange', checkHashOrQuery);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'D' || e.key === 'd')) {
        e.preventDefault();
        openProtectedDashboard();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', checkHashOrQuery);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openProtectedDashboard]);

  // Guard Dashboard route & auto-lock on session expiry
  useEffect(() => {
    if (activeView !== 'dashboard') return;

    if (!isSessionAuthenticated()) {
      setActiveView('portfolio');
      setAuthModalOpen(true);
      return;
    }

    const refresh = () => markSessionActive();
    window.addEventListener('pointerdown', refresh);
    window.addEventListener('keydown', refresh);

    const interval = window.setInterval(() => {
      if (!isSessionAuthenticated()) {
        lockDashboardSession();
        setActiveView('portfolio');
        setAuthModalOpen(true);
      }
    }, 15_000);

    return () => {
      window.removeEventListener('pointerdown', refresh);
      window.removeEventListener('keydown', refresh);
      window.clearInterval(interval);
    };
  }, [activeView, setActiveView]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [activeView]);

  const scrollToTarget = (selector: string) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="editorial-grain relative min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <AmbientBackground />
      {activeView === 'portfolio' && (
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="fixed top-0 right-0 left-0 z-[70] h-[2px] bg-[var(--accent)]"
        />
      )}
      <CustomCursor />
      <Preloader onComplete={() => setIntroDone(true)} />
      <Navbar onNavigate={scrollToTarget} />

      <DashboardAuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={() => {
          setAuthModalOpen(false);
          setActiveView('dashboard');
          window.scrollTo({ top: 0 });
        }}
      />

      <AnimatePresence mode="wait">
        {activeView === 'portfolio' ? (
          <motion.main
            key="portfolio-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Hero ready={introDone} onExploreWork={() => scrollToTarget('#work')} />
            <QAMarquee />
            <AboutSection />
            <ProjectsSection />
            <SkillsSection />
            <ExperienceSection />
            <ContactSection />
            <Footer onSecretTrigger={openProtectedDashboard} />
            <BugSquasher />
            <FloatingActions onScrollToTop={scrollToTop} />
          </motion.main>
        ) : (
          <motion.main
            key="dashboard-view"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="pt-20"
          >
            <Dashboard />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
};

export function App() {
  return (
    <PortfolioProvider>
      <AppShell />
    </PortfolioProvider>
  );
}

export default App;
