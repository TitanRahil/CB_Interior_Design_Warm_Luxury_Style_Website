import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from '@phosphor-icons/react';
import { CLIENT_PERSPECTIVES, STUDIO_INFO } from '../data/studioData';
import { EASE_EXPO, HairlineDraw, MaskedReveal } from './ScrollPrimitives';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const leadReview = CLIENT_PERSPECTIVES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? CLIENT_PERSPECTIVES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === CLIENT_PERSPECTIVES.length - 1 ? 0 : prev + 1));
  };

  const handleLedgerKeyDown = (event, index) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (index + delta + CLIENT_PERSPECTIVES.length) % CLIENT_PERSPECTIVES.length;
    setActiveIndex(nextIdx);
    const siblings = event.currentTarget.parentElement?.querySelectorAll('[role="tab"]');
    siblings?.[nextIdx]?.focus();
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-[72px] border-t border-[#DFD7CA] bg-[#F4F0E8] py-14 text-[#1E1A17] md:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Editorial Header */}
        <div className="relative flex flex-col justify-between gap-5 pb-6 md:flex-row md:items-end">
          <HairlineDraw className="absolute inset-x-0 bottom-0 h-[1px] bg-[#D8CFC2]" />
          <div className="max-w-2xl">
            {/* Eyebrow 2 of 2 total across the entire page */}
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#5C2426]">
              Client Perspectives
            </p>
            <MaskedReveal delay={0.05} className="mt-2.5">
              <h2 className="font-display text-[2.1rem] leading-[1.08] font-normal tracking-[-0.015em] text-[#1E1A17] sm:text-4xl lg:text-[2.75rem]">
                Trusted for personal follow-through and budget clarity.
              </h2>
            </MaskedReveal>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 self-start md:self-end">
            <div className="flex items-baseline gap-3">
              <span className="font-display font-lining text-[2rem] leading-none font-normal text-[#5C2426]">
                5.0
              </span>
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#7C612F]"
                  aria-label="5 out of 5 stars on Houzz"
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star key={starIdx} size={12} weight="fill" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1 text-[12px] font-medium text-[#554C46]">
                  {STUDIO_INFO.reviewCount} Houzz Reviews · {STUDIO_INFO.award}
                </p>
              </div>
            </div>

            <span className="hidden h-7 w-[1px] bg-[#D4CBBF] sm:block" aria-hidden="true" />

            <a
              href={STUDIO_INFO.houzzUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#5C2426]/40 pb-1 text-[12.5px] font-semibold text-[#5C2426] transition-colors hover:border-[#7C612F] hover:text-[#7C612F] whitespace-nowrap"
            >
              <span>Inspect Houzz Reviews</span>
              <ArrowUpRight
                size={14}
                weight="regular"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Single Archival Monograph Plate (Balanced Middle Ground) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-8 border border-[#DDD4C7] bg-[#FAF9F6] shadow-[0_28px_64px_-38px_rgba(30,26,23,0.15)] md:mt-9"
        >
          {/* Subtle Inner Cotton-Paper Framing */}
          <div className="relative px-6 pt-10 pb-8 sm:px-12 sm:pt-12 sm:pb-10 lg:px-16 lg:pt-14 lg:pb-11">
            {/* Theme + Brass Ornamental Crest (Fixed Height via Grid Lock) */}
            <div className="mx-auto flex max-w-md items-center justify-center gap-4">
              <span className="h-[1px] flex-1 bg-[#E2D9CB]" aria-hidden="true" />
              <div className="grid shrink-0 place-items-center">
                {CLIENT_PERSPECTIVES.map((item) => (
                  <span
                    key={`theme-sizer-${item.id}`}
                    aria-hidden="true"
                    className="pointer-events-none invisible col-start-1 row-start-1 font-display text-base italic sm:text-lg"
                  >
                    {item.theme}
                  </span>
                ))}
                <span className="col-start-1 row-start-1 font-display text-base italic text-[#7C612F] sm:text-lg">
                  {leadReview.theme}
                </span>
              </div>
              <span className="h-[1px] flex-1 bg-[#E2D9CB]" aria-hidden="true" />
            </div>

            {/* Editorial Quote Stage (Pixel-Locked Across All Reviews & Breakpoints) */}
            <div className="relative mx-auto mt-6 flex max-w-[940px] items-center justify-between gap-6 sm:mt-7">
              {/* Desktop Left Flanking Arrow */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous client perspective"
                className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#5C2426]/20 bg-transparent text-[#5C2426] transition-all duration-300 hover:border-[#5C2426] hover:bg-[#5C2426] hover:text-[#FAF9F6] active:scale-[0.97] lg:inline-flex"
              >
                <ArrowLeft size={16} weight="regular" />
              </button>

              <div className="mx-auto grid w-full max-w-[46ch] items-center text-center">
                {CLIENT_PERSPECTIVES.map((item) => (
                  <span
                    key={`quote-sizer-${item.id}`}
                    aria-hidden="true"
                    className="pointer-events-none invisible col-start-1 row-start-1 select-none font-display text-[1.62rem] leading-[1.33] font-normal tracking-[-0.012em] sm:text-[2.05rem] lg:text-[2.3rem]"
                  >
                    {item.summary}
                  </span>
                ))}

                <div className="col-start-1 row-start-1">
                  <AnimatePresence mode="wait">
                    <motion.blockquote
                      key={leadReview.id}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="font-display text-[1.62rem] leading-[1.33] font-normal tracking-[-0.012em] text-[#1E1A17] sm:text-[2.05rem] lg:text-[2.3rem]">
                        {leadReview.summary}
                      </p>
                    </motion.blockquote>
                  </AnimatePresence>
                </div>
              </div>

              {/* Desktop Right Flanking Arrow */}
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next client perspective"
                className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#5C2426]/20 bg-transparent text-[#5C2426] transition-all duration-300 hover:border-[#5C2426] hover:bg-[#5C2426] hover:text-[#FAF9F6] active:scale-[0.97] lg:inline-flex"
              >
                <ArrowRight size={16} weight="regular" />
              </button>
            </div>

            {/* Client Attribution Signature (Fixed Height via Grid Lock) */}
            <div className="mt-6 text-center sm:mt-7">
              <div className="mx-auto mb-3 h-[1.5px] w-10 bg-[#5C2426]" aria-hidden="true" />
              <div className="grid place-items-center">
                {CLIENT_PERSPECTIVES.map((item) => (
                  <div
                    key={`author-sizer-${item.id}`}
                    aria-hidden="true"
                    className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                  >
                    <p className="font-display text-[1.55rem] leading-tight italic">
                      {item.author}
                    </p>
                    <p className="mt-0.5 text-[13px]">{item.context}</p>
                  </div>
                ))}

                <div className="col-start-1 row-start-1">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${leadReview.id}-author`}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <p className="font-display text-[1.55rem] leading-tight italic text-[#5C2426]">
                        {leadReview.author}
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#554C46]">{leadReview.context}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Mobile / Tablet Navigation Controls */}
              <div className="mt-5 flex items-center justify-center gap-4 lg:hidden">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous client perspective"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#5C2426]/25 text-[#5C2426] transition-colors hover:bg-[#5C2426] hover:text-[#FAF9F6]"
                >
                  <ArrowLeft size={16} weight="regular" />
                </button>
                <span className="font-display font-lining text-base text-[#665B54]">
                  0{activeIndex + 1} / 0{CLIENT_PERSPECTIVES.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next client perspective"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#5C2426]/25 text-[#5C2426] transition-colors hover:bg-[#5C2426] hover:text-[#FAF9F6]"
                >
                  <ArrowRight size={16} weight="regular" />
                </button>
              </div>
            </div>
          </div>

          {/* Lower Editorial Ledger Ribbon (5 Homeowner Signatures) */}
          <div
            role="tablist"
            aria-label="Select client perspective by name"
            className="no-scrollbar flex flex-nowrap overflow-x-auto border-t border-[#E6DFD3] bg-[#FBF9F5] lg:grid lg:grid-cols-5 lg:divide-x lg:divide-[#E6DFD3]"
          >
            {CLIENT_PERSPECTIVES.map((review, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={review.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => handleLedgerKeyDown(event, index)}
                  className={`group relative flex min-h-[60px] shrink-0 flex-col items-start justify-center border-r border-[#E6DFD3] px-5 py-3.5 text-left transition-colors lg:border-r-0 lg:px-7 ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#5C2426]'
                      : 'text-[#554C46] hover:bg-[#FFFFFF]/70 hover:text-[#1E1A17]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] transition-colors duration-300 ${
                      isActive ? 'bg-[#5C2426]' : 'bg-transparent group-hover:bg-[#C8B9A6]'
                    }`}
                  />
                  <span className="flex items-baseline gap-2 whitespace-nowrap">
                    <span
                      className={`font-display font-lining text-xs ${
                        isActive ? 'font-medium text-[#7C612F]' : 'text-[#665B54]'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`font-display text-[1.15rem] ${
                        isActive ? 'font-medium text-[#5C2426]' : 'font-normal'
                      }`}
                    >
                      {review.author}
                    </span>
                  </span>
                  <span className="mt-0.5 max-w-[200px] truncate text-[11.5px] text-[#665B54]">
                    {review.theme}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Quiet Full-Width 20-Year Trade Collaboration Note */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.75, ease: EASE_EXPO }}
          className="relative mt-8 grid grid-cols-1 items-baseline gap-4 pt-6 lg:grid-cols-12 lg:gap-12"
        >
          <HairlineDraw className="absolute inset-x-0 top-0 h-[1px] bg-[#D8CFC2]" />
          <div className="lg:col-span-4">
            <p className="text-[12px] font-semibold text-[#7C612F]">
              Twenty-Year Trade Endorsement
            </p>
            <p className="mt-1 font-display text-lg text-[#5C2426]">
              Puma Marble Company
            </p>
            <p className="text-[12px] text-[#554C46]">Stone &amp; Trade Supplier, Houzz</p>
          </div>

          <blockquote className="lg:col-span-8">
            <p className="font-display text-[1.3rem] leading-[1.38] font-normal italic text-[#2B2521] sm:text-[1.42rem]">
              “Around twenty years working alongside Celina, consistently seeing exacting attention
              to stone detail and seamless job-site coordination.”
            </p>
          </blockquote>
        </motion.div>

        {/* Quiet Editorial Disclosure */}
        <p className="mt-5 text-[12px] text-[#5E544D]">
          Review themes paraphrased from verified Houzz homeowner and supplier entries.
        </p>
      </div>
    </section>
  );
}
