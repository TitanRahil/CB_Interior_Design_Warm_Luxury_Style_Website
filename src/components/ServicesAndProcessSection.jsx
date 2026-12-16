import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { ArrowRight, Check, MapPin } from '@phosphor-icons/react';
import { DESIGN_DISCIPLINES, PROCESS_STAGES, SERVICE_AREAS } from '../data/studioData';
import { EASE_EXPO, HairlineDraw, MaskedReveal } from './ScrollPrimitives';

export default function ServicesAndProcessSection() {
  const [activeDisciplineId, setActiveDisciplineId] = useState(DESIGN_DISCIPLINES[0].id);
  const [scrollStageIdx, setScrollStageIdx] = useState(0);
  const [hoveredStageIdx, setHoveredStageIdx] = useState(null);
  const processGridRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const activeDiscipline =
    DESIGN_DISCIPLINES.find((item) => item.id === activeDisciplineId) || DESIGN_DISCIPLINES[0];

  const activeStageIdx = hoveredStageIdx !== null ? hoveredStageIdx : scrollStageIdx;

  const { scrollYProgress: processProgress } = useScroll({
    target: processGridRef,
    offset: ['start 76%', 'end 58%'],
  });

  useMotionValueEvent(processProgress, 'change', (latest) => {
    if (shouldReduceMotion) return;
    const reached = latest >= 0.82 ? 3 : latest >= 0.54 ? 2 : latest >= 0.25 ? 1 : 0;
    if (reached !== scrollStageIdx) {
      setScrollStageIdx(reached);
    }
  });

  const handleDisciplineKeyDown = (event, idx) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
      return;
    }
    event.preventDefault();
    const delta = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (idx + delta + DESIGN_DISCIPLINES.length) % DESIGN_DISCIPLINES.length;
    setActiveDisciplineId(DESIGN_DISCIPLINES[nextIdx].id);
    const siblings = event.currentTarget.parentElement?.querySelectorAll('[role="tab"]');
    siblings?.[nextIdx]?.focus();
  };

  return (
    <section
      id="services"
      className="scroll-mt-[72px] border-t border-[#DFD7CA] bg-[#FFFFFF] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Open Asymmetric Discipline Index + Specification Column (No Heavy Nested Box) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Editorial Intro + Interactive Discipline List */}
          <div className="lg:col-span-5">
            <MaskedReveal>
              <h2 className="font-display text-[2.15rem] leading-[1.08] font-normal tracking-[-0.015em] text-[#1E1A17] sm:text-[2.65rem] lg:text-[2.85rem]">
                From spatial drafting to final upholstery placement.
              </h2>
            </MaskedReveal>
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE_EXPO }}
              className="mt-4 max-w-[44ch] text-[15px] leading-[1.68] text-[#554C46]"
            >
              Scope adapts to each residence, condominium, or commercial brief, guided by clear
              drawings, sample approvals, and trade oversight.
            </motion.p>

            <div
              role="tablist"
              aria-label="Design disciplines"
              className="no-scrollbar -mx-6 mt-7 flex flex-nowrap gap-2 overflow-x-auto border-b border-[#E4DDD2] px-6 pb-4 lg:mx-0 lg:mt-7 lg:block lg:divide-y lg:divide-[#E4DDD2] lg:overflow-visible lg:border-y lg:px-0 lg:pb-0"
            >
              {DESIGN_DISCIPLINES.map((discipline, idx) => {
                const isSelected = discipline.id === activeDisciplineId;
                return (
                  <button
                    key={discipline.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveDisciplineId(discipline.id)}
                    onKeyDown={(event) => handleDisciplineKeyDown(event, idx)}
                    className={`group flex min-h-[44px] shrink-0 items-center justify-between rounded-full px-4 py-2 text-left transition-colors whitespace-nowrap lg:w-full lg:rounded-none lg:px-0 lg:py-3 ${
                      isSelected
                        ? 'bg-[#5C2426] text-[#FAF9F6] lg:bg-transparent lg:text-[#5C2426]'
                        : 'border border-[#DDD4C7] bg-[#FAF9F6] text-[#4C443F] hover:text-[#1E1A17] lg:border-transparent lg:bg-transparent'
                    }`}
                  >
                    <span className="flex items-baseline gap-2.5 lg:gap-4">
                      <span
                        className={`font-display font-lining text-sm lg:text-lg transition-colors ${
                          isSelected
                            ? 'font-semibold text-[#DFC184] lg:text-[#7C612F]'
                            : 'text-[#6E635A]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-lg lg:text-[1.38rem] xl:text-[1.45rem] leading-tight transition-colors ${
                          isSelected
                            ? 'font-medium text-[#FAF9F6] lg:text-[#5C2426]'
                            : 'font-normal'
                        }`}
                      >
                        {discipline.label}
                      </span>
                    </span>

                    <ArrowRight
                      size={16}
                      weight="regular"
                      className={`hidden shrink-0 transition-transform duration-300 lg:block ${
                        isSelected
                          ? 'translate-x-0 text-[#5C2426]'
                          : '-translate-x-1 text-[#A4988D] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Spacious Unboxed Specification Spread */}
          <div className="lg:col-span-7 lg:border-l lg:border-[#E4DDD2] lg:pl-14 xl:pl-16">
            <div className="flex h-full flex-col justify-between py-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDiscipline.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="mb-4 h-[1.5px] w-12 bg-[#5C2426]" aria-hidden="true" />
                    <h3 className="font-display text-3xl leading-[1.15] font-normal text-[#1E1A17] sm:text-[2.15rem] lg:text-[2.25rem]">
                      {activeDiscipline.headline}
                    </h3>
                    <p className="mt-3.5 max-w-[54ch] text-[15px] leading-[1.68] text-[#554C46]">
                      {activeDiscipline.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#E4DDD2] pt-6">
                    <p className="mb-4 text-[13px] font-semibold text-[#7C612F]">
                      Included Capabilities
                    </p>
                    <div className="grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
                      {activeDiscipline.services.map((service) => (
                        <div
                          key={service}
                          className="flex items-start gap-3 border-b border-[#EAE2D6] pb-3 text-[14.5px] font-medium text-[#1E1A17]"
                        >
                          <Check
                            size={15}
                            weight="bold"
                            className="mt-0.5 shrink-0 text-[#5C2426]"
                            aria-hidden="true"
                          />
                          <span>{service}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Open Architectural 4-Bay Process Grid with Scroll-Lit Progress Line */}
        <div className="relative mt-16 pt-14 md:mt-20">
          <HairlineDraw className="absolute inset-x-0 top-0 h-[1px] bg-[#DFD7CA]" />
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <MaskedReveal>
              <h3 className="font-display text-3xl font-normal text-[#1E1A17] sm:text-[2.25rem]">
                How Projects Typically{' '}
                <span className="italic text-[#5C2426]">Unfold</span>
              </h3>
            </MaskedReveal>
            <p className="text-[13.5px] text-[#554C46]">
              Tailored to the scope, timeline, and investment level of each commission.
            </p>
          </div>

          <div
            ref={processGridRef}
            className="relative mt-10 grid grid-cols-1 divide-y divide-[#E4DDD2] border-y border-[#DFD7CA] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-[#E4DDD2]"
          >
            {/* Scroll-driven top drafting progress bar (desktop lg+) */}
            <motion.div
              aria-hidden="true"
              style={{
                scaleX: shouldReduceMotion ? 1 : processProgress,
                transformOrigin: '0% 50%',
              }}
              className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-[2px] bg-[#5C2426] lg:block will-change-transform"
            />

            {PROCESS_STAGES.map((stage, idx) => {
              const isLit = shouldReduceMotion ? true : idx <= activeStageIdx;
              const isFocused = idx === activeStageIdx;
              return (
                <motion.div
                  key={stage.step}
                  onMouseEnter={() => setHoveredStageIdx(idx)}
                  onMouseLeave={() => setHoveredStageIdx(null)}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: idx * 0.08, ease: EASE_EXPO }}
                  className={`group flex flex-col justify-between px-5 py-8 transition-colors duration-300 hover:bg-[#FAF8F4] sm:px-7 sm:py-9 ${
                    isFocused ? 'bg-[#FAF8F4]/70' : 'bg-[#FFFFFF]'
                  } ${idx < 2 ? 'sm:border-b sm:border-[#E4DDD2] lg:border-b-0' : ''} ${
                    idx % 2 === 0 ? 'sm:border-r sm:border-[#E4DDD2] lg:border-r-0' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-display font-lining text-[3rem] leading-none font-light transition-colors duration-300 ${
                        isLit
                          ? 'text-[#5C2426]'
                          : 'text-[#8B7144]/75 group-hover:text-[#5C2426]'
                      }`}
                    >
                      {stage.step}
                    </span>
                    {idx < PROCESS_STAGES.length - 1 ? (
                      <ArrowRight
                        size={16}
                        weight="light"
                        className={`hidden transition-all duration-300 lg:block ${
                          isLit
                            ? 'translate-x-0.5 text-[#7C612F]'
                            : 'text-[#CBBFAE] group-hover:translate-x-1 group-hover:text-[#7C612F]'
                        }`}
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className={`hidden h-2 w-2 rounded-full transition-colors duration-300 lg:block ${
                          isLit ? 'bg-[#5C2426]' : 'bg-[#5C2426]/30'
                        }`}
                      />
                    )}
                  </div>

                  <div className="mt-8">
                    <div
                      aria-hidden="true"
                      className={`mb-3.5 h-[1.5px] transition-all duration-500 ${
                        isLit
                          ? 'w-11 bg-[#5C2426]'
                          : 'w-7 bg-[#5C2426]/35 group-hover:w-11 group-hover:bg-[#5C2426]'
                      }`}
                    />
                    <h4 className="font-display text-[1.45rem] font-medium text-[#5C2426]">
                      {stage.title}
                    </h4>
                    <p className="mt-2.5 text-[14px] leading-[1.68] text-[#554C46]">
                      {stage.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Understated South Florida Service Footprint */}
        <div className="mt-10 flex flex-col gap-3 pt-2 lg:flex-row lg:items-baseline lg:justify-between">
          <div className="inline-flex shrink-0 items-center gap-2 text-[13px] font-semibold text-[#5C2426]">
            <MapPin size={15} weight="regular" className="text-[#7C612F]" aria-hidden="true" />
            <span>South Florida Service Footprint</span>
          </div>
          <p className="text-[13.5px] leading-relaxed text-[#554C46]">
            {SERVICE_AREAS.join('  ·  ')}
          </p>
        </div>
      </div>
    </section>
  );
}
