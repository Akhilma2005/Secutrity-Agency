import { useEffect } from 'react';
import { ClipboardList, UserCheck, Eye } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PageBanner } from '../components/PageBanner';
import { Services } from '../components/Services';
import { Reveal } from '../components/Reveal';

const DEPLOYMENT_STEPS = [
  {
    step: '01',
    icon: ClipboardList,
    title: 'Site Assessment & Scope',
    description:
      'We evaluate entry points, shift hours, building footprint, and specific security or cleaning priorities before deployment.',
  },
  {
    step: '02',
    icon: UserCheck,
    title: 'Personnel Assignment',
    description:
      'Trained security guards and housekeeping staff are briefed on site rules, visitor protocols, and daily facility checklists.',
  },
  {
    step: '03',
    icon: Eye,
    title: 'Ongoing Supervision',
    description:
      'Regular check-ins, attendance verification, and supervisor reviews keep site operations consistent and responsive.',
  },
];

export function ServicesPage({ onSelectService }) {
  useEffect(() => {
    document.title = `Our Services | ${siteConfig.companyName}`;
  }, []);

  return (
    <>
      <PageBanner
        eyebrow="Professional Solutions"
        title="Our Services"
        description="Structured security guard services, comprehensive cleaning & housekeeping, and proactive facility maintenance tailored to your premises."
        currentLabel="Our Services"
      />

      <Services onEnquire={onSelectService} mode="detailed" />

      <section className="bg-[#F3F6FA] py-16 sm:py-20 border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#164B83]">
                How We Work
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
                Structured Service Deployment
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEPLOYMENT_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={idx * 0.06}>
                  <div className="h-full rounded-md bg-white border border-slate-200 p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded bg-[#0B1F3A] text-[#F5B82E]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-[family-name:var(--font-heading)] text-sm font-extrabold text-slate-300">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-[family-name:var(--font-heading)] text-lg font-bold text-[#0B1F3A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#526071]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
