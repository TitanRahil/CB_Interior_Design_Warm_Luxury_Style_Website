import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { STUDIO_INFO } from '../data/studioData';
import { EASE_EXPO } from './ScrollPrimitives';

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.footer
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.75, ease: EASE_EXPO }}
      className="border-t border-[#FAF9F6]/10 bg-[#1F1415] py-16 text-[#FAF9F6] md:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-[#FAF9F6]/15 pb-12 md:grid-cols-12">
          <div className="flex items-center gap-5 md:col-span-5">
            <a
              href="#top"
              aria-label="CB Interior Design home"
              className="shrink-0 transition-opacity hover:opacity-90"
            >
              <img
                src="/images/cb-interior-design-logo.png"
                alt="CB Interior Design logo"
                width={96}
                height={96}
                loading="lazy"
                className="h-20 w-20 object-contain sm:h-24 sm:w-24"
              />
            </a>
            <div className="space-y-2">
              <p className="font-display text-xl tracking-[0.14em] uppercase text-[#FAF9F6] sm:text-2xl">
                {STUDIO_INFO.brandName}
              </p>
              <p className="text-[12px] tracking-[0.16em] uppercase text-[#CBB8B2]">
                {STUDIO_INFO.principal} · {STUDIO_INFO.locationShort}
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="md:col-span-3">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#DFC184]">
              Explore
            </p>
            <ul className="mt-4 space-y-1 text-[13.5px] text-[#DFD5CE]">
              <li>
                <a
                  href="#portfolio"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#DFC184]"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#practice"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#DFC184]"
                >
                  Practice
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#DFC184]"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="inline-flex min-h-[38px] items-center transition-colors hover:text-[#DFC184]"
                >
                  Reviews
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#DFC184]">
              Studio Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#DFD5CE]">
              <li>{STUDIO_INFO.addressDisplay}</li>
              <li>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="transition-colors hover:text-[#DFC184]"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.emailHref}
                  className="break-all transition-colors hover:text-[#DFC184]"
                >
                  {STUDIO_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.houzzUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#DFC184] transition-colors hover:text-[#FFFFFF]"
                >
                  <span>Verified Houzz Profile</span>
                  <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-8 text-[12px] text-[#B9A7A1] md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} CB Interior Design. Miami, Florida.</p>
          <p>
            Bespoke homepage concept prepared for Celina Basagoitia. Portfolio visuals illustrated
            for concept demonstration pending final project photography licensing.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
