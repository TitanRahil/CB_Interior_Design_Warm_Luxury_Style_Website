import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { STUDIO_CREDENTIALS, STUDIO_INFO } from '../data/studioData';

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
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between border-t border-[#E6DFD4] pt-5"
            >
              <p className="font-display font-lining text-[2rem] leading-none font-normal tracking-[-0.015em] text-[#5C2426] sm:text-[2.5rem]">
                {item.value}
              </p>
              <div className="mt-4">
                <p className="text-[13.5px] font-semibold text-[#1E1A17]">{item.label}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#554C46]">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE3DA] pt-6 text-[12.5px] text-[#554C46]">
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
