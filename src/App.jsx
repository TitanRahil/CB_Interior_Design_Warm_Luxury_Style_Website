import { useEffect } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CredentialsStrip from './components/CredentialsStrip';
import PortfolioSection from './components/PortfolioSection';
import PracticeSection from './components/PracticeSection';
import ServicesAndProcessSection from './components/ServicesAndProcessSection';
import TestimonialsSection from './components/TestimonialsSection';
import ConsultationSection from './components/ConsultationSection';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      if (hash === '#top') {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.05 });
        return;
      }
      const target = document.querySelector(hash);
      if (target) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -72, duration: 1.05 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-[#FAF9F6] text-[#1E1A17]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#5C2426] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#FAF9F6]"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <CredentialsStrip />
          <PortfolioSection />
          <PracticeSection />
          <ServicesAndProcessSection />
          <TestimonialsSection />
          <ConsultationSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
