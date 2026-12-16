import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight } from '@phosphor-icons/react';
import { STUDIO_MEDIA } from '../data/media';
import { EASE_EXPO, HairlineDraw, MaskedReveal, ParallaxCurtainImage } from './ScrollPrimitives';

export default function PracticeSection() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], [18, shouldReduceMotion ? 18 : -18]);

  return (
    <section
      id="practice"
      ref={sectionRef}
      className="scroll-mt-[72px] border-t border-[#DFD7CA] bg-[#EBE5DA] py-24 md:py-36"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 px-6 md:px-12 lg:grid-cols-12 lg:gap-20">
        {/* Left Studio Narrative */}
        <div className="lg:col-span-6">
          {/* Eyebrow 1 of 2 total across the entire page */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.02 }}
            transition={{ duration: 0.65, ease: EASE_EXPO }}
            className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5C2426]"
          >
            The Practice
          </motion.p>

          <MaskedReveal delay={0.05} className="mt-4">
            <h2 className="font-display text-[2.45rem] leading-[1.1] font-normal tracking-[-0.015em] text-[#1E1A17] sm:text-5xl lg:text-[3.35rem]">
              Every residence reflects the person who{' '}
              <span className="italic text-[#5C2426] pb-1 leading-[1.15]">lives</span> inside it.
            </h2>
          </MaskedReveal>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.02 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE_EXPO }}
            className="mt-7 max-w-[54ch] text-[15.5px] leading-[1.75] text-[#3A332F]"
          >
            Led by principal designer Celina Basagoitia in Miami, CB Interior Design works across
            both residential homes and select commercial interiors. Drawing on three decades of
            design experience, as noted by Celina in May 2024, the studio prioritizes attentive
            listening over imposing a single house style.
          </motion.p>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.02 }}
            transition={{ duration: 0.8, delay: 0.18, ease: EASE_EXPO }}
            className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.75] text-[#554C46]"
          >
            Whether blending treasured family furnishings into a refreshed living room, optimizing a
            Brickell condominium floor plan, or overseeing full-home specifications from drawings
            through delivery day, every decision balances craft, function, and your agreed budget.
          </motion.p>

          {/* Unboxed Hairline Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE_EXPO }}
              className="relative pt-5"
            >
              <HairlineDraw
                delay={0.18}
                className="absolute inset-x-0 top-0 h-[1px] bg-[#CFC5B6]"
              />
              <h3 className="font-display text-2xl font-normal text-[#5C2426]">
                Direct Principal Involvement
              </h3>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#554C46]">
                Repeated site visits, hands-on material curation, and personal supervision on
                installation days.
              </p>
            </motion.div>
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02 }}
              transition={{ duration: 0.75, delay: 0.28, ease: EASE_EXPO }}
              className="relative pt-5"
            >
              <HairlineDraw
                delay={0.26}
                className="absolute inset-x-0 top-0 h-[1px] bg-[#CFC5B6]"
              />
              <h3 className="font-display text-2xl font-normal text-[#5C2426]">
                Budget-Aware Coordination
              </h3>
              <p className="mt-2 text-[14px] leading-[1.68] text-[#554C46]">
                Selective refreshing when existing pieces work, paired with dependable contractor
                and showroom alignment.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.02 }}
            transition={{ duration: 0.75, delay: 0.3, ease: EASE_EXPO }}
            className="mt-10"
          >
            <a
              href="#consultation"
              className="btn-bronze-pill inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full bg-[#5C2426] px-8 py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FAF9F6] shadow-[0_12px_28px_-10px_rgba(92,36,38,0.4)] transition-colors hover:bg-[#7C612F] hover:text-white active:scale-[0.98] sm:w-auto whitespace-nowrap"
            >
              Schedule Consultation
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Right Tactile Material Studio Photograph */}
        <div className="lg:col-span-6">
          <motion.div
            style={{ y: frameY }}
            className="relative mx-auto max-w-xl will-change-transform lg:ml-auto lg:mr-0"
          >
            <ParallaxCurtainImage
              src={STUDIO_MEDIA.src}
              alt={STUDIO_MEDIA.alt}
              aspectClass="aspect-[3/4]"
              frameClassName="border border-[#DAD1C4] bg-[#EFE9DF]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
