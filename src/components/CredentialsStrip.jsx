import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { STUDIO_CREDENTIALS, STUDIO_INFO } from '../data/studioData';
import { EASE_EXPO, HairlineDraw, MaskedReveal } from './ScrollPrimitives';

export default function CredentialsStrip() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Verified Studio Credentials"
      className="border-y border-[#E2DAD0] bg-[#FFFFFF] py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4 lg:gap-12">
          {STUDIO_CREDENTIALS.map((item, idx) => (
            <div key={item.id} className="relative flex flex-col justify-between pt-5">
              <HairlineDraw
                delay={idx * 0.07}
                className="absolute inset-x-0 top-0 h-[1px] bg-[#E2DAD0]"
              />
              <MaskedReveal delay={idx * 0.07}>
                <p className="font-display font-lining text-[2rem] leading-none font-normal tracking-[-0.015em] text-[#5C2426] sm:text-[2.5rem]">
                  {item.value}
                </p>
              </MaskedReveal>
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02 }}
                transition={{ duration: 0.7, delay: idx * 0.07 + 0.08, ease: EASE_EXPO }}
                className="mt-4"
              >
                <p className="text-[13.5px] font-semibold text-[#1E1A17]">{item.label}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#554C46]">
                  {item.detail}
                </p>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="relative mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 text-[12.5px] text-[#554C46]">
          <HairlineDraw
            delay={0.2}
            className="absolute inset-x-0 top-0 h-[1px] bg-[#EAE3DA]"
          />
          <span>Miami, Florida · Residential &amp; Commercial Interiors</span>
          <a
            href={STUDIO_INFO.houzzUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-semibold text-[#5C2426] transition-colors hover:text-[#7C612F]"
          >
            <span>Inspect Verified Houzz Profile</span>
            <ArrowUpRight
              size={14}
              weight="regular"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
