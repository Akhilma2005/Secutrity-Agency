import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Testimonials } from '../components/Testimonials';

export function HomePage({ onSelectService }) {
  useEffect(() => {
    document.title = `${siteConfig.companyName} | ${siteConfig.tagline}`;
  }, []);

  return (
    <>
      <Hero />
      <Services onEnquire={onSelectService} mode="summary" />
      <About learnMoreTo="/about" learnMoreLabel="More About Us" />
      <WhyChooseUs />

      {/* Concise bridge to Gallery page */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#164B83]">
              Our Work
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-extrabold text-[#0B1F3A]">
              Explore Our Security &amp; Facility Operations Gallery
            </h2>
          </div>
          <Link
            to="/our-work"
            className="inline-flex items-center gap-2 rounded border border-[#0B1F3A] px-5 py-2.5 text-sm font-bold text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white shrink-0"
          >
            <span>View Our Work</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
