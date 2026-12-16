import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle, CaretDown, EnvelopeSimple, MapPin, Phone } from '@phosphor-icons/react';
import { STUDIO_INFO } from '../data/studioData';
import { EASE_EXPO, HairlineDraw, MaskedReveal } from './ScrollPrimitives';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  location: 'Miami / Coral Gables',
  scope: 'Full Residence Design',
  budget: '$25,000 to $50,000',
  notes: '',
};

export default function ConsultationSection() {
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [focusedField, setFocusedField] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const validate = () => {
    const nextErrors = {};
    if (!formState.fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }
    if (!formState.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!formState.notes.trim() || formState.notes.trim().length < 12) {
      nextErrors.notes = 'Please share a brief note about your home or room scope.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    const errorKeys = Object.keys(validationErrors);
    if (errorKeys.length > 0) {
      setErrors(validationErrors);
      document.getElementById(errorKeys[0])?.focus();
      return;
    }
    setSubmitted(true);
  };

  const inputBase =
    'min-h-[46px] w-full rounded-none border-0 border-b border-[#CFC5B7] bg-transparent py-3 text-[16px] text-[#1E1A17] placeholder:text-[#786E66] focus:outline-none md:text-[15px]';

  const focusUnderline = (fieldName) => (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-[1.5px] w-full bg-[#5C2426] origin-left transition-transform duration-300 ease-out -mt-[1px] ${
        focusedField === fieldName ? 'scale-x-100' : 'scale-x-0'
      }`}
    />
  );

  return (
    <section
      id="consultation"
      aria-label="Private Consultation Inquiry"
      className="scroll-mt-[72px] border-t border-[#DFD7CA] bg-[#FAF9F6] text-[#1E1A17]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT WING: Warm Espresso-Wine Studio Invitation (One Shade Lighter) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between bg-[#3E282A] px-6 py-20 text-[#FAF9F6] sm:px-10 md:py-32 lg:col-span-5 lg:px-14 xl:px-16"
        >
          <div className="max-w-md space-y-6">
            <img
              src="/images/cb-interior-design-mark.png"
              alt="CB Interior Design emblem"
              width={44}
              height={44}
              loading="lazy"
              className="h-11 w-11 object-contain"
            />

            <MaskedReveal>
              <h2 className="font-display text-[2.35rem] leading-[1.08] font-normal tracking-[-0.01em] text-[#FAF9F6] sm:text-5xl">
                Begin a thoughtful conversation about your space.
              </h2>
            </MaskedReveal>

            <p className="text-[15px] leading-[1.78] text-[#DFD5CE]">
              We welcome inquiries for full-home residential design, renovations, and curated
              interiors across Greater Miami and select destinations. Share your timeline and
              priorities to arrange an introductory consultation with Celina Basagoitia.
            </p>
          </div>

          <div className="relative mt-12 space-y-5 pt-10">
            <HairlineDraw
              delay={0.12}
              className="absolute inset-x-0 top-0 h-[1px] bg-[#FAF9F6]/15"
            />
            <div className="flex items-start gap-3">
              <MapPin
                size={17}
                weight="regular"
                className="mt-0.5 shrink-0 text-[#DFC184]"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#CBB8B2]">
                  Studio Base
                </p>
                <p className="mt-1 text-[14.5px] text-[#FAF9F6]">{STUDIO_INFO.addressDisplay}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone
                size={17}
                weight="regular"
                className="mt-0.5 shrink-0 text-[#DFC184]"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#CBB8B2]">
                  Studio Telephone
                </p>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="mt-1 inline-block text-[14.5px] text-[#FAF9F6] transition-colors hover:text-[#DFC184]"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <EnvelopeSimple
                size={17}
                weight="regular"
                className="mt-0.5 shrink-0 text-[#DFC184]"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#CBB8B2]">
                  Direct Email
                </p>
                <a
                  href={STUDIO_INFO.emailHref}
                  className="mt-1 inline-block break-all text-[14.5px] text-[#FAF9F6] transition-colors hover:text-[#DFC184]"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={STUDIO_INFO.houzzUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold text-[#DFC184] transition-colors hover:text-[#FFFFFF]"
              >
                <span>Explore Official Houzz Profile</span>
                <ArrowUpRight
                  size={15}
                  weight="regular"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </motion.div>

        {/* RIGHT OPEN WORKSPACE: Unboxed Alabaster Consultation Form */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE_EXPO }}
          className="flex items-center bg-[#FAF9F6] px-6 py-20 sm:px-10 md:py-32 lg:col-span-7 lg:px-16 xl:px-20"
        >
          <div className="w-full max-w-2xl">
            {submitted ? (
              <div role="status" aria-live="polite" className="py-8 text-left">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#5C2426] text-[#DFC184]">
                  <CheckCircle size={26} weight="regular" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-3xl font-normal text-[#1E1A17] sm:text-4xl">
                  Consultation inquiry prepared for {formState.fullName}.
                </h3>
                <p className="mt-4 max-w-[52ch] text-[15.5px] leading-[1.7] text-[#554C46]">
                  This homepage concept demonstrates interactive project intake. In production, this
                  brief routes straight to {STUDIO_INFO.email} for follow-up by Celina Basagoitia.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={`${STUDIO_INFO.emailHref}?subject=${encodeURIComponent(
                      `Design Consultation Inquiry from ${formState.fullName}`
                    )}&body=${encodeURIComponent(
                      `Location: ${formState.location}\nScope: ${formState.scope}\nInvestment Range: ${formState.budget}\n\n${formState.notes}`
                    )}`}
                    className="btn-bronze-pill inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-br from-[#8B6D36] via-[#7C612F] to-[#654E22] px-7 py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-white transition-all hover:brightness-105 whitespace-nowrap"
                  >
                    Open Email Draft
                    <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setFormState(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                    className="inline-flex min-h-[48px] items-center rounded-full border border-[#5C2426]/30 bg-[#FFFFFF] px-6 py-3.5 text-[12px] font-semibold text-[#1E1A17] transition-colors hover:border-[#5C2426] whitespace-nowrap"
                  >
                    Submit Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-9">
                <div className="border-b border-[#E2DAD0] pb-6">
                  <h3 className="font-display text-3xl font-normal text-[#1E1A17] sm:text-[2.25rem]">
                    Private Design Consultation
                  </h3>
                  <p className="mt-2 text-[14px] text-[#554C46]">
                    Typical residential engagements range from {STUDIO_INFO.typicalJobCost},
                    tailored around scope and preferences.
                  </p>
                </div>

                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[12px] font-semibold tracking-[0.06em] text-[#554C46]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formState.fullName}
                      onFocus={() => setFocusedField('fullName')}
                      onBlur={() => setFocusedField(null)}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className={inputBase}
                    />
                    {focusUnderline('fullName')}
                    {errors.fullName && (
                      <p id="fullName-error" className="mt-2 text-[12.5px] font-medium text-[#9F2F2D]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[12px] font-semibold tracking-[0.06em] text-[#554C46]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={inputBase}
                    />
                    {focusUnderline('email')}
                    {errors.email && (
                      <p id="email-error" className="mt-2 text-[12.5px] font-medium text-[#9F2F2D]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Location, Scope, Investment */}
                <div className="grid grid-cols-1 gap-9 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="location"
                      className="block text-[12px] font-semibold tracking-[0.06em] text-[#554C46]"
                    >
                      Property Location
                    </label>
                    <div className="relative">
                      <select
                        id="location"
                        name="location"
                        value={formState.location}
                        onFocus={() => setFocusedField('location')}
                        onBlur={() => setFocusedField(null)}
                        onChange={handleChange}
                        className={`${inputBase} appearance-none pr-7 cursor-pointer`}
                      >
                        <option>Miami / Coral Gables</option>
                        <option>Miami Beach / South Beach</option>
                        <option>Coconut Grove / Pinecrest</option>
                        <option>Key Biscayne / Brickell</option>
                        <option>Fisher Island / South Miami</option>
                        <option>Remote / Out of State</option>
                      </select>
                      <CaretDown
                        size={14}
                        weight="regular"
                        className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#7C612F]"
                        aria-hidden="true"
                      />
                    </div>
                    {focusUnderline('location')}
                  </div>

                  <div>
                    <label
                      htmlFor="scope"
                      className="block text-[12px] font-semibold tracking-[0.06em] text-[#554C46]"
                    >
                      Project Scope
                    </label>
                    <div className="relative">
                      <select
                        id="scope"
                        name="scope"
                        value={formState.scope}
                        onFocus={() => setFocusedField('scope')}
                        onBlur={() => setFocusedField(null)}
                        onChange={handleChange}
                        className={`${inputBase} appearance-none pr-7 cursor-pointer`}
                      >
                        <option>Full Residence Design</option>
                        <option>Condominium Furnishing</option>
                        <option>Kitchen or Bath Remodel</option>
                        <option>Room Refresh &amp; Upholstery</option>
                        <option>Commercial Interior</option>
                      </select>
                      <CaretDown
                        size={14}
                        weight="regular"
                        className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#7C612F]"
                        aria-hidden="true"
                      />
                    </div>
                    {focusUnderline('scope')}
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-[12px] font-semibold tracking-[0.06em] text-[#554C46]"
                    >
                      Anticipated Investment
                    </label>
                    <div className="relative">
                      <select
                        id="budget"
                        name="budget"
                        value={formState.budget}
                        onFocus={() => setFocusedField('budget')}
                        onBlur={() => setFocusedField(null)}
                        onChange={handleChange}
                        className={`${inputBase} appearance-none pr-7 cursor-pointer`}
                      >
                        <option>$10,000 to $25,000</option>
                        <option>$25,000 to $50,000</option>
                        <option>$50,000 to $100,000</option>
                        <option>$100,000+</option>
                      </select>
                      <CaretDown
                        size={14}
                        weight="regular"
                        className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[#7C612F]"
                        aria-hidden="true"
                      />
                    </div>
                    {focusUnderline('budget')}
                  </div>
                </div>

                {/* Row 3: Project Details */}
                <div>
                  <label
                    htmlFor="notes"
                    className="block text-[12px] font-semibold tracking-[0.06em] text-[#554C46]"
                  >
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    required
                    value={formState.notes}
                    onFocus={() => setFocusedField('notes')}
                    onBlur={() => setFocusedField(null)}
                    onChange={handleChange}
                    placeholder="Share the rooms involved, architectural character, treasured existing pieces, or target timeline..."
                    aria-invalid={Boolean(errors.notes)}
                    aria-describedby={errors.notes ? 'notes-error' : 'notes-helper'}
                    className={`${inputBase} min-h-[110px] resize-y`}
                  />
                  {focusUnderline('notes')}
                  <p id="notes-helper" className="pt-2 text-[12px] text-[#6B615A]">
                    Every engagement begins around your lifestyle and budget comfort.
                  </p>
                  {errors.notes && (
                    <p id="notes-error" className="mt-2 text-[12.5px] font-medium text-[#9F2F2D]">
                      {errors.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="btn-bronze-pill inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-gradient-to-br from-[#8B6D36] via-[#7C612F] to-[#654E22] px-9 py-4 text-[12px] font-semibold tracking-[0.16em] uppercase text-white shadow-[0_14px_34px_-10px_rgba(30,26,23,0.32)] transition-all hover:brightness-105 active:scale-[0.98] sm:w-auto whitespace-nowrap"
                  >
                    Schedule Consultation
                  </button>
                  <span className="text-[12.5px] text-[#6B615A]">
                    Direct reply from {STUDIO_INFO.principal}.
                  </span>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
