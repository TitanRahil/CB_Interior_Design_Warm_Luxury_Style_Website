import { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { PORTFOLIO_FILTERS, PORTFOLIO_PROJECTS, ADDITIONAL_PORTFOLIO_NOTES } from '../data/studioData';
import { PROJECT_MEDIA } from '../data/media';
import ProjectModal from './ProjectModal';
import { EASE_EXPO, HairlineDraw, MaskedReveal, ParallaxCurtainImage } from './ScrollPrimitives';

const ASYMMETRIC_SPANS = [
  'md:col-span-7',
  'md:col-span-5 md:mt-16',
  'md:col-span-5',
  'md:col-span-7 md:mt-16',
  'md:col-span-6',
  'md:col-span-6 md:mt-14',
];

const ASYMMETRIC_ASPECTS = [
  'aspect-[16/10]',
  'aspect-[4/3]',
  'aspect-[4/3]',
  'aspect-[16/10]',
  'aspect-[4/3]',
  'aspect-[4/3]',
];

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState('All Work');
  const [selectedProject, setSelectedProject] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Work') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const isAllMode = activeFilter === 'All Work';

  return (
    <section id="portfolio" className="scroll-mt-[72px] bg-[#F3EFE8] py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        {/* Clean vertical editorial header */}
        <div className="max-w-2xl">
          <MaskedReveal>
            <h2 className="font-display text-[2.45rem] leading-[1.06] font-normal tracking-[-0.015em] text-[#1E1A17] sm:text-5xl lg:text-[3.4rem]">
              Spaces shaped for each client,{' '}
              <span className="italic text-[#5C2426] pb-1 leading-[1.15]">never</span> a single
              formula.
            </h2>
          </MaskedReveal>
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EASE_EXPO }}
            className="mt-5 max-w-[58ch] text-[15.5px] leading-[1.72] text-[#554C46]"
          >
            Across South Florida residences, oceanfront condominiums, and out-of-state commissions,
            every palette and material choice adapts to the architecture and the people who live
            there.
          </motion.p>
        </div>

        {/* Interactive Style Filter Bar (single-line scroll rail on mobile) */}
        <div
          role="tablist"
          aria-label="Filter portfolio by design scope"
          className="no-scrollbar -mx-6 mt-12 flex flex-nowrap items-center gap-2.5 overflow-x-auto border-b border-[#DDD5C8] px-6 pb-6 sm:mx-0 sm:mt-14 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-7"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative min-h-[42px] shrink-0 rounded-full px-5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#FAF9F6]'
                    : 'border border-[#D6CDC0] bg-[#FAF9F6] text-[#453D38] hover:border-[#5C2426] hover:text-[#5C2426]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#5C2426]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* Unboxed Asymmetric Gallery Plates */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 sm:mt-16 md:grid-cols-12 md:gap-y-24 lg:gap-x-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const media = PROJECT_MEDIA[project.id];
              const colSpan = isAllMode
                ? ASYMMETRIC_SPANS[index] || 'md:col-span-6'
                : 'md:col-span-6';
              const aspectClass = isAllMode
                ? ASYMMETRIC_ASPECTS[index] || 'aspect-[4/3]'
                : 'aspect-[4/3]';

              return (
                <motion.article
                  key={project.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`group flex flex-col ${colSpan}`}
                >
                  {/* Full-bleed architectural photograph with bottom-to-top curtain reveal + inner scroll parallax */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect project details for ${project.title}`}
                    className={`block w-full overflow-hidden border border-[#DDD4C7]/80 bg-[#EBE5DA] text-left focus-visible:outline-2 focus-visible:outline-[#5C2426] ${aspectClass}`}
                  >
                    <ParallaxCurtainImage
                      src={media.src}
                      alt={media.alt}
                      delay={isAllMode && index % 2 === 1 ? 0.14 : 0}
                      imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </button>

                  {/* Open editorial metadata directly beneath photograph */}
                  <div className="mt-6 flex flex-1 flex-col justify-between gap-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-[12px] font-semibold tracking-[0.04em] text-[#7C612F]">
                          {project.styleTag} · {project.photoCountLabel}
                        </p>

                        <div
                          className="flex items-center gap-1.5"
                          aria-label={`Material palette for ${project.title}`}
                        >
                          {project.palette.map((swatch) => (
                            <span
                              key={swatch.name}
                              title={swatch.name}
                              style={{ backgroundColor: swatch.hex }}
                              className="inline-block h-3.5 w-3.5 rounded-full border border-[#1E1A17]/20"
                            />
                          ))}
                        </div>
                      </div>

                      <h3 className="mt-2 font-display text-[1.85rem] leading-[1.15] font-normal text-[#1E1A17] sm:text-[2rem]">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-left transition-colors hover:text-[#5C2426]"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-3 max-w-[56ch] text-[14.5px] leading-[1.68] text-[#554C46]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="relative flex flex-wrap items-center justify-between gap-3 pt-4">
                      <HairlineDraw className="absolute inset-x-0 top-0 h-[1px] bg-[#DED5C8]" />
                      <span className="text-[12px] text-[#6B615A]">
                        {project.palette.map((item) => item.name).join(' · ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#5C2426] transition-colors hover:text-[#7C612F] whitespace-nowrap"
                      >
                        <span>Project Notes</span>
                        <ArrowUpRight
                          size={14}
                          weight="regular"
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Additional Houzz Portfolio Commissions: Soft Lighter Alabaster Cards */}
        <div className="relative mt-24 pt-16 md:mt-32">
          <HairlineDraw className="absolute inset-x-0 top-0 h-[1px] bg-[#D8CFC2]" />
          <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <MaskedReveal>
              <h3 className="font-display text-3xl font-normal text-[#1E1A17] sm:text-4xl">
                Additional Houzz Commissions
              </h3>
            </MaskedReveal>
            <p className="text-[13.5px] text-[#554C46]">
              Further documented residences and bath renovations from Celina’s Houzz profile.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {ADDITIONAL_PORTFOLIO_NOTES.map((entry, idx) => (
              <motion.a
                key={entry.title}
                href={entry.houzzUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.75, delay: idx * 0.09, ease: EASE_EXPO }}
                className="group flex flex-col justify-between border border-[#E2DAD0] bg-[#FAF9F6] p-7 transition-all duration-300 hover:border-[#7C612F]/45 hover:bg-[#FFFFFF] sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display font-lining text-xl text-[#7C612F]">
                      0{idx + 7}
                    </span>
                    <ArrowUpRight
                      size={16}
                      weight="regular"
                      className="text-[#7C612F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5C2426]"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-4 font-display text-2xl font-normal text-[#1E1A17] transition-colors group-hover:text-[#5C2426]">
                    {entry.title}
                  </h4>
                  <p className="mt-3 text-[14px] leading-[1.68] text-[#554C46]">{entry.scope}</p>
                </div>
                <span className="mt-7 inline-block border-t border-[#EAE2D6] pt-4 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#5C2426] transition-colors group-hover:text-[#7C612F]">
                  View on Houzz
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
