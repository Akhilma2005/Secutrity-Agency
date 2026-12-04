import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PageBanner } from '../components/PageBanner';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Testimonials } from '../components/Testimonials';
import { Reveal } from '../components/Reveal';

const QUALITY_POINTS = [
  'Clear post orders and site-specific standard operating procedures.',
  'Consistent uniform standards and professional conduct with staff and visitors.',
  'Daily housekeeping and sanitation checklists for high-traffic areas.',
  'Direct coordinator contact for schedule adjustments and rapid support.',
];

export function WhyChooseUsPage() {
  useEffect(() => {
    document.title = `Why Choose Us | ${siteConfig.companyName}`;
  }, []);

  return (
    <>
      <PageBanner
        eyebrow="Our Commitment"
        title="Why Choose Us"
        description="Dependable people, clear accountability, and consistent service standards across every site we manage."
        currentLabel="Why Choose Us"
      />

      <WhyChooseUs />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-md border border-slate-200 bg-[#F3F6FA] p-7 sm:p-10">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-extrabold text-[#0B1F3A]">
                Operational Accountability on Every Site
              </h2>
              <p className="mt-3 text-base text-[#526071] leading-relaxed">
                Whether managing lobby access control or maintaining daily workplace hygiene, our focus stays on consistency, safety, and transparent communication with facility managers.
              </p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {QUALITY_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-[#202A36]">
                    <CheckCircle2 className="h-5 w-5 text-[#164B83] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded bg-[#F5B82E] px-6 py-3 text-sm font-bold text-[#0B1F3A] transition-colors hover:bg-[#E0A319]"
                >
                  <span>Request a Site Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
