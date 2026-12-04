import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Reveal } from './Reveal';

/**
 * Editable sample testimonials.
 * Replace these placeholder entries with verified feedback from your clients.
 */
const SAMPLE_TESTIMONIALS = [
  {
    id: 1,
    quote:
      '[Sample Review Placeholder] The security personnel assigned to our corporate office are punctual, courteous with visitors, and consistent in maintaining lobby access procedures.',
    clientName: '[Client Name Placeholder 1]',
    companyName: '[Company / Facility Name]',
    rating: 5,
  },
  {
    id: 2,
    quote:
      '[Sample Review Placeholder] Their housekeeping team keeps our workspaces, washrooms, and common corridors clean and well-maintained throughout business hours without disrupting staff.',
    clientName: '[Client Name Placeholder 2]',
    companyName: '[Commercial Complex Name]',
    rating: 5,
  },
  {
    id: 3,
    quote:
      '[Sample Review Placeholder] Clear communication from supervisors and dependable shift coverage make them a reliable partner for our daily facility operations.',
    clientName: '[Client Name Placeholder 3]',
    companyName: '[Business Park / Institution Name]',
    rating: 5,
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? SAMPLE_TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === SAMPLE_TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = SAMPLE_TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="bg-[#F3F6FA] py-16 sm:py-20 border-t border-slate-200/70">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#164B83]">
              <span className="h-px w-8 bg-[#164B83]/40" aria-hidden="true" />
              <span>Client Feedback</span>
              <span className="h-px w-8 bg-[#164B83]/40" aria-hidden="true" />
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
              What Our Clients Say
            </h2>
            <p className="mt-2 text-xs font-medium text-[#526071]">
              Editable sample layout — replace placeholders below with verified client reviews.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex items-center justify-center gap-3 sm:gap-6">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-white transition-colors hover:bg-[#164B83] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="w-full max-w-3xl rounded-md bg-white border border-slate-200 px-6 py-8 sm:px-10 sm:py-10 text-center shadow-2xs">
              <div className="flex items-center justify-center gap-1 mb-4" aria-label={`${current.rating} out of 5 stars`}>
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[#F5B82E] text-[#F5B82E]"
                  />
                ))}
              </div>

              <div className="relative">
                <Quote className="h-6 w-6 text-[#164B83]/25 mx-auto mb-2" aria-hidden="true" />
                <p className="text-base sm:text-lg italic leading-relaxed text-[#202A36]">
                  {current.quote}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <p className="font-[family-name:var(--font-heading)] text-sm font-bold text-[#0B1F3A]">
                  {current.clientName}
                </p>
                <p className="text-xs font-medium text-[#526071] mt-0.5">
                  {current.companyName}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B1F3A] text-white transition-colors hover:bg-[#164B83] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile arrows + indicator dots */}
          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="inline-flex sm:hidden h-8 w-8 items-center justify-center rounded-full bg-[#0B1F3A] text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {SAMPLE_TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === activeIndex
                      ? 'w-6 bg-[#164B83]'
                      : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="inline-flex sm:hidden h-8 w-8 items-center justify-center rounded-full bg-[#0B1F3A] text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
