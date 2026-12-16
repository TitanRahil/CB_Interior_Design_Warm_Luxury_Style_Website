import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, ArrowUpRight, Check } from '@phosphor-icons/react';
import { PROJECT_MEDIA } from '../data/media';

export default function ProjectModal({ project, onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    previousFocusRef.current = document.activeElement;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [project, onClose]);

  const media = project ? PROJECT_MEDIA[project.id] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#1E1A17]/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto border border-[#DFD7CA] bg-[#FFFFFF] shadow-2xl"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project dossier"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFC184]/50 bg-[#5C2426] text-[#FAF9F6] transition-colors hover:bg-[#7C612F] hover:text-white"
            >
              <X size={18} weight="regular" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {media && (
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EBE5DA] lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
                  <img
                    src={media.src}
                    alt={media.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="flex flex-col justify-between bg-[#FAF9F6] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="text-[12px] font-semibold text-[#7C612F]">
                    {project.styleTag} · {project.photoCountLabel}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-3xl leading-[1.12] font-normal text-[#1E1A17]"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-4 text-[14.5px] leading-[1.65] text-[#554C46]">
                    {project.summary}
                  </p>

                  {/* Material Palette Swatches */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.palette.map((swatch) => (
                      <div
                        key={swatch.name}
                        className="inline-flex items-center gap-2 border border-[#DFD7CA] bg-[#FFFFFF] px-3 py-1.5 text-[12px] font-medium text-[#1E1A17]"
                      >
                        <span
                          style={{ backgroundColor: swatch.hex }}
                          className="h-3 w-3 rounded-full border border-[#1E1A17]/20"
                          aria-hidden="true"
                        />
                        <span>{swatch.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 border-t border-[#DFD7CA] pt-5">
                    <p className="text-[12px] font-semibold text-[#5C2426]">Documented Scope</p>
                    <ul className="mt-3 space-y-2.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#554C46]"
                        >
                          <Check
                            size={15}
                            weight="bold"
                            className="mt-0.5 shrink-0 text-[#7C612F]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-[#DFD7CA] pt-6">
                  <a
                    href="#consultation"
                    onClick={onClose}
                    className="btn-bronze-pill inline-flex items-center justify-center gap-2 rounded-full bg-[#5C2426] px-6 py-3 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FAF9F6] transition-colors hover:bg-[#7C612F] hover:text-white active:scale-[0.98] whitespace-nowrap"
                  >
                    Schedule Consultation
                  </a>
                  <a
                    href={project.houzzUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D4CBBF] bg-[#FFFFFF] px-5 py-2.5 text-[12px] font-medium text-[#1E1A17] transition-colors hover:border-[#5C2426] hover:text-[#5C2426] whitespace-nowrap"
                  >
                    View Original Listing on Houzz
                    <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
