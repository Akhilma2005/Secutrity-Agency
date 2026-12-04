import { ShieldCheck, Clock, Users, Award } from 'lucide-react';
import { Reveal } from './Reveal';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Trained Professionals',
    description:
      'Disciplined security personnel and facility staff prepared to uphold strict workplace protocols and courteous conduct.',
  },
  {
    icon: Clock,
    title: 'Reliable Services',
    description:
      'Consistent shift coverage, punctual deployment, and dependable daily supervision for uninterrupted site operations.',
  },
  {
    icon: Users,
    title: 'Customer-Focused Approach',
    description:
      'Tailored security and housekeeping plans structured around your building layout, operating hours, and visitor flow.',
  },
  {
    icon: Award,
    title: 'Quality Service Standards',
    description:
      'Structured checklists, regular site inspections, and clear reporting lines to maintain consistent facility quality.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-[#F3F6FA] py-16 sm:py-20 border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#164B83]">
              <span className="h-px w-8 bg-[#164B83]/40" aria-hidden="true" />
              <span>Our Core Strengths</span>
              <span className="h-px w-8 bg-[#164B83]/40" aria-hidden="true" />
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1F3A]">
              Why Clients Choose Us
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-y-10 lg:divide-x divide-slate-300/70">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.06} className="px-4 sm:px-6 py-6 sm:py-2 text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-md bg-white border border-slate-200 text-[#0B1F3A] shadow-2xs">
                  <Icon className="h-6 w-6 text-[#164B83]" strokeWidth={1.85} />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-heading)] text-lg font-bold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526071]">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
