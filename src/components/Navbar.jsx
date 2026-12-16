import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { List, X, ArrowUpRight, ArrowRight } from '@phosphor-icons/react';

const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Practice', href: '#practice' },
  { label: 'Services', href: '#services' },
  { label: 'Reviews', href: '#reviews' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const shouldReduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const isNowScrolled = latest > 36;
    if (isNowScrolled !== scrolled) {
      setScrolled(isNowScrolled);
    }
    if (latest < 240 && activeSection !== '') {
      setActiveSection('');
    }
  });

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-[72px] transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#DFD7CA] bg-[#FAF9F6]/94 backdrop-blur-md shadow-[0_6px_28px_-14px_rgba(30,26,23,0.1)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-6 md:px-12">
        {/* Brand Wordmark with Official CB Interior Design Emblem */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-[#1E1A17] focus-visible:rounded-sm sm:gap-3"
          aria-label="CB Interior Design Home"
        >
          <img
            src="/images/cb-interior-design-mark.png"
            alt=""
            aria-hidden="true"
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-[16px] tracking-[0.1em] uppercase sm:text-[21px] sm:tracking-[0.15em]">
            CB Interior Design
          </span>
        </a>

        {/* Single-line Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-[13px] font-medium tracking-[0.04em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#5C2426] after:transition-all after:duration-300 whitespace-nowrap ${
                  isActive
                    ? 'text-[#5C2426] after:w-full'
                    : 'text-[#1E1A17]/85 hover:text-[#5C2426] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href="#consultation"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#5C2426] px-5 py-2.5 text-[11.5px] font-semibold tracking-[0.1em] uppercase text-[#FAF9F6] shadow-[0_6px_20px_-8px_rgba(92,36,38,0.45)] transition-all hover:bg-[#7C612F] hover:text-white active:scale-[0.98] whitespace-nowrap"
          >
            Schedule Consultation
            <ArrowUpRight weight="regular" size={14} aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#5C2426]/25 bg-[#FAF9F6]/90 text-[#5C2426] transition-colors hover:border-[#7C612F] md:hidden"
        >
          {mobileOpen ? <X size={18} weight="regular" /> : <List size={18} weight="regular" />}
        </button>
      </div>

      {/* Subtle Scroll Reading Progress Hairline */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#5C2426]"
        />
      )}

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="border-b border-[#DFD7CA] bg-[#FAF9F6] px-6 pb-8 pt-4 shadow-lg md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#E7E0D5]">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[50px] items-center justify-between py-3.5 font-display text-2xl text-[#1E1A17] transition-colors hover:text-[#5C2426]"
                >
                  <span>{item.label}</span>
                  <ArrowRight size={16} weight="regular" className="text-[#7C612F]" aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="mt-6">
              <a
                href="#consultation"
                onClick={handleLinkClick}
                className="btn-bronze-pill flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#5C2426] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF9F6] transition-colors hover:bg-[#7C612F] active:scale-[0.98]"
              >
                Schedule Consultation
                <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
