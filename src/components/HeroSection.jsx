import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight } from '@phosphor-icons/react';
import { HERO_MEDIA } from '../data/media';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function HeroSection() {
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', shouldReduceMotion ? '0%' : '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, shouldReduceMotion ? 1 : 1.04]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100dvh] w-full items-start overflow-hidden bg-[#FAF9F6] pt-24 md:items-center md:pt-24"
    >
      {/* Responsive Art-Directed Architectural Photography (9:16 mobile portrait / 16:9 desktop landscape) */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <picture className="block h-full w-full">
          <source media="(max-width: 767px)" srcSet={HERO_MEDIA.mobileSrc} />
          <img
            src={HERO_MEDIA.src}
            alt={HERO_MEDIA.alt}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-bottom md:object-center"
          />
        </picture>

        {/* Mobile: gentle top plaster gradient preserving sofa & table cleanly below; Desktop: left wall gradient */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#FAF9F6]/90 via-[#FAF9F6]/50 via-44% to-transparent md:bg-gradient-to-r md:from-[#FAF9F6]/88 md:via-[#FAF9F6]/40 md:via-45% md:to-transparent"
        />

        {/* Subtle top wash behind single-line nav */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FAF9F6]/65 to-transparent"
        />
      </motion.div>

      {/* Editorial Stack: sits cleanly over upper plaster wall on mobile and left plaster wall on desktop */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-16 pt-4 md:px-12 md:pb-28 md:pt-8">
        <div className="max-w-[22rem] sm:max-w-xl md:max-w-2xl">
          <motion.div
            initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: '0% 50%' }}
            aria-hidden="true"
            className="mb-4 h-[1.5px] w-12 bg-[#5C2426] sm:mb-5 sm:w-14"
          />

          <motion.h1
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
            className="font-display text-[2.15rem] leading-[1.06] font-normal tracking-[0.01em] uppercase text-[#1E1A17] sm:text-[clamp(2.3rem,3.6vw,3.65rem)] sm:leading-[1.08]"
          >
            <span className="block sm:whitespace-nowrap">Thoughtful Interiors</span>
            <span className="block sm:whitespace-nowrap">Personal by Design</span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE_EDITORIAL }}
            className="mt-3.5 max-w-[34ch] text-[14.5px] leading-[1.58] text-[#3E3733] sm:mt-5 sm:max-w-[42ch] sm:text-[17px] sm:leading-[1.65]"
          >
            Miami residential and commercial interiors shaped around your life, through considered
            selections and hands-on coordination.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: EASE_EDITORIAL }}
            className="mt-6 sm:mt-8"
          >
            <a
              href="#portfolio"
              className="btn-bronze-pill inline-flex min-h-[46px] items-center gap-3 rounded-full bg-gradient-to-br from-[#8B6D36] via-[#7C612F] to-[#654E22] px-7 py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase text-white shadow-[0_14px_34px_-10px_rgba(30,26,23,0.35)] transition-all hover:brightness-105 active:scale-[0.98] whitespace-nowrap"
            >
              Explore Portfolio
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
