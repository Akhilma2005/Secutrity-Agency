import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, ClipboardCheck, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';
import aboutPhoto from '../assets/gallery-lobby-access.jpg';

const COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: 'Safety & Vigilance',
    text: 'Consistent perimeter monitoring and disciplined access control.',
  },
  {
    icon: CheckCircle2,
    title: 'Reliable Execution',
    text: 'Dependable shift coverage and responsive site supervision.',
  },
  {
    icon: ClipboardCheck,
    title: 'Quality Management',
    text: 'Structured operating checklists and attentive client care.',
  },
];

export function About({ learnMoreTo = '/about', learnMoreLabel = 'Learn More' }) {
  return (
    <section id="about" className="bg-white py-16 sm:py-24 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Realistic Image Column */}
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-md border border-slate-200 bg-[#F3F6FA]">
              <img
                src={aboutPhoto}
                alt="Security officer managing access control turnstiles inside a modern commercial building lobby"
                className="w-full h-[320px] sm:h-[420px] object-cover"
              />
            </div>
          </Reveal>

          {/* Right Description & Commitments Column */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#164B83]">
              <span className="h-0.5 w-6 bg-[#164B83]" aria-hidden="true" />
              <span>About {siteConfig.companyName}</span>
            </div>

            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#0B1F3A] leading-snug">
              A Trusted Partner for Security &amp; Facility Management
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#526071]">
              {siteConfig.companyName} delivers dedicated security and housekeeping services built around safety, professional conduct, and consistent quality management. We work closely with corporate offices, commercial properties, and residential communities to keep daily operations secure, clean, and well organised.
            </p>

            <p className="mt-3 text-base leading-relaxed text-[#526071]">
              Every assignment is guided by clear operational procedures, reliable personnel deployment, and a strong focus on customer satisfaction—ensuring peace of mind for facility managers, staff, and visitors alike.
            </p>

            {/* Key Highlights */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 border-y border-slate-200 py-6">
              {COMMITMENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex flex-col gap-1.5">
                    <div className="inline-flex items-center gap-2 text-[#0B1F3A]">
                      <Icon className="h-5 w-5 text-[#164B83] shrink-0" />
                      <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold text-[#0B1F3A]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[#526071]">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7">
              <Link
                to={learnMoreTo}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded bg-[#F5B82E] px-6 py-3 text-sm font-bold text-[#0B1F3A] transition-colors hover:bg-[#E0A319] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
              >
                <span>{learnMoreLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
