import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

export const EASE_EXPO = [0.16, 1, 0.3, 1];
export const VIEWPORT_ONCE = { once: true, amount: 0.15 };

/**
 * Slides editorial display copy smoothly out of an overflow-hidden baseline mask.
 */
export function MaskedReveal({ children, delay = 0, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.35 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.85, delay, ease: EASE_EXPO }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Architectural horizontal rule drawing cleanly from left to right on scroll entry.
 */
export function HairlineDraw({ delay = 0, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={shouldReduceMotion ? { scaleX: 1, opacity: 0 } : { scaleX: 0 }}
      whileInView={shouldReduceMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: EASE_EXPO }}
      style={{ transformOrigin: '0% 50%' }}
      className={className}
    />
  );
}

/**
 * Architectural bottom-to-top clip-path curtain wipe with scale settle and subtle desktop scroll parallax.
 */
export function ParallaxCurtainImage({
  src,
  alt,
  delay = 0,
  frameClassName = '',
  imgClassName = '',
  loading = 'lazy',
}) {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['-4%', '4%']
  );

  if (shouldReduceMotion) {
    return (
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.35 }}
        className={`relative h-full w-full overflow-hidden ${frameClassName}`}
      >
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={containerRef}
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.25, delay, ease: EASE_EXPO }}
      className={`relative h-full w-full overflow-hidden ${frameClassName}`}
    >
      {/* Safe desktop overscan prevents edge gaps during vertical scroll scrub */}
      <div className="h-full w-full md:scale-[1.09]">
        <motion.div style={{ y: parallaxY }} className="h-full w-full will-change-transform">
          <motion.div
            initial={{ scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.25, delay, ease: EASE_EXPO }}
            className="h-full w-full"
          >
            <img
              src={src}
              alt={alt}
              loading={loading}
              decoding="async"
              className={`h-full w-full object-cover ${imgClassName}`}
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
