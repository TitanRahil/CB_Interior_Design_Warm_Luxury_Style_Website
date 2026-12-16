import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform, useReducedMotion } from 'motion/react';

export const EASE_EXPO = [0.16, 1, 0.3, 1];
const IN_VIEW_OPTIONS = { once: true, amount: 0.01, margin: '120px 0px 120px 0px' };

/**
 * Slides editorial display copy cleanly out of an overflow-hidden baseline mask.
 * Observes the untransformed outer mask container so IntersectionObserver always fires reliably.
 */
export function MaskedReveal({ children, delay = 0, className = '' }) {
  const wrapperRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(wrapperRef, IN_VIEW_OPTIONS);

  if (shouldReduceMotion) {
    return (
      <div ref={wrapperRef} className={className}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0.01 }}
        animate={isInView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0.01 }}
        transition={{ duration: 0.85, delay, ease: EASE_EXPO }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Draws a horizontal architectural divider rule from left to right when its full-width anchor enters view.
 */
export function HairlineDraw({ delay = 0, className = '' }) {
  const anchorRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(anchorRef, IN_VIEW_OPTIONS);

  const tokens = className.split(/\s+/).filter(Boolean);
  const bgTokens = tokens.filter((t) => t.startsWith('bg-')).join(' ') || 'bg-[#DFD7CA]';
  const layoutTokens = tokens.filter((t) => !t.startsWith('bg-')).join(' ');

  return (
    <div ref={anchorRef} aria-hidden="true" className={`pointer-events-none ${layoutTokens}`}>
      <motion.div
        initial={shouldReduceMotion ? { scaleX: 1, opacity: 0 } : { scaleX: 0 }}
        animate={
          shouldReduceMotion
            ? { scaleX: 1, opacity: isInView ? 1 : 0 }
            : { scaleX: isInView ? 1 : 0 }
        }
        transition={{ duration: 0.9, delay, ease: EASE_EXPO }}
        style={{ transformOrigin: '0% 50%' }}
        className={`h-full w-full ${bgTokens}`}
      />
    </div>
  );
}

/**
 * Bottom-to-top clip-path reveal + scale settle + desktop scroll parallax.
 * Observes a stationary explicit-aspect wrapper so images never collapse or get stuck clipped.
 */
export function ParallaxCurtainImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  delay = 0,
  frameClassName = '',
  imgClassName = '',
}) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(containerRef, IN_VIEW_OPTIONS);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['-3.5%', '3.5%']
  );

  if (shouldReduceMotion) {
    return (
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden ${aspectClass} ${frameClassName}`}
      >
        <motion.img
          src={src}
          alt={alt}
          decoding="async"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.35 }}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden ${aspectClass} ${frameClassName}`}
    >
      <motion.div
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={isInView ? { clipPath: 'inset(0% 0% 0% 0%)' } : { clipPath: 'inset(100% 0% 0% 0%)' }}
        transition={{ duration: 1.15, delay, ease: EASE_EXPO }}
        className="absolute inset-0 h-full w-full overflow-hidden"
      >
        {/* Safe overscan ensures zero edge reveal during subtle desktop scroll scrub */}
        <div className="h-full w-full md:scale-[1.08]">
          <motion.div style={{ y: parallaxY }} className="h-full w-full will-change-transform">
            <motion.div
              initial={{ scale: 1.07 }}
              animate={isInView ? { scale: 1 } : { scale: 1.07 }}
              transition={{ duration: 1.15, delay, ease: EASE_EXPO }}
              className="h-full w-full"
            >
              <img
                src={src}
                alt={alt}
                decoding="async"
                className={`block h-full w-full object-cover ${imgClassName}`}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
