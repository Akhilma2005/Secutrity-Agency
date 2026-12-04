import { Link } from 'react-router-dom';
import { Shield, Building2, Wrench, Check, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { SERVICE_CATEGORIES } from '../data/servicesData';

const ICON_MAP = {
  shield: Shield,
  building: Building2,
  wrench: Wrench,
};

export function Services({ onEnquire, mode = 'summary' }) {
  const isDetailed = mode === 'detailed';

  return (
    <section id="services" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#164B83]">
              <span className="h-px w-8 bg-[#164B83]/40" aria-hidden="true" />
              <span>Our Services</span>
              <span className="h-px w-8 bg-[#164B83]/40" aria-hidden="true" />
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#0B1F3A]">
              Our Professional Services
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#526071] leading-relaxed">
              Comprehensive security, housekeeping, and facility maintenance solutions to keep your premises safe, clean, and fully operational.
            </p>
          </div>
        </Reveal>

        {isDetailed ? (
          <div className="mt-12 space-y-10">
            {SERVICE_CATEGORIES.map((service, idx) => {
              const Icon = ICON_MAP[service.iconName] || Shield;
              return (
                <Reveal key={service.id} delay={idx * 0.06}>
                  <article className="group rounded-md border border-slate-200 bg-white overflow-hidden transition-shadow duration-200 hover:shadow-md">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      {/* Left Visual & Overview */}
                      <div className="lg:col-span-4 flex flex-col bg-[#F3F6FA] border-b lg:border-b-0 lg:border-r border-slate-200">
                        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-200">
                          <img
                            src={service.image}
                            alt={service.imageAlt}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="p-6 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-3">
                              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#0B1F3A] text-[#F5B82E]">
                                <Icon className="h-5 w-5" />
                              </div>
                              <div>
                                <p className="text-[11px] font-bold uppercase tracking-wider text-[#164B83]">
                                  0{idx + 1} &bull; {service.subtitle}
                                </p>
                                <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#0B1F3A]">
                                  {service.title}
                                </h3>
                              </div>
                            </div>
                            <p className="mt-3.5 text-sm leading-relaxed text-[#526071]">
                              {service.description}
                            </p>
                          </div>

                          <div className="mt-6">
                            <Link
                              to={`/contact?service=${encodeURIComponent(service.selectValue)}`}
                              onClick={() => onEnquire && onEnquire(service.selectValue)}
                              className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#0B1F3A] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#164B83] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
                            >
                              <span>Enquire Now</span>
                              <ArrowRight className="h-4 w-4 text-[#F5B82E]" />
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Right Complete Service Checklist */}
                      <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
                        <h4 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-wider text-[#0B1F3A] pb-3 border-b border-slate-200">
                          Included {service.title} Solutions ({service.allFeatures.length})
                        </h4>
                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-3">
                          {service.allFeatures.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm font-medium text-[#202A36]"
                            >
                              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#164B83]/10 text-[#164B83] mt-0.5">
                                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                              </span>
                              <span className="leading-snug">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <>
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7">
              {SERVICE_CATEGORIES.map((service, idx) => {
                const Icon = ICON_MAP[service.iconName] || Shield;
                return (
                  <Reveal key={service.id} delay={idx * 0.08}>
                    <article className="group flex flex-col h-full rounded-md border border-slate-200 bg-[#F3F6FA] overflow-hidden transition-all duration-200 hover:border-[#164B83]/40 hover:shadow-md">
                      {/* Card Image */}
                      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-200">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col p-6 sm:p-7 bg-white">
                        <div className="flex items-center gap-3">
                          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#0B1F3A] text-[#F5B82E]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#0B1F3A]">
                              {service.title}
                            </h3>
                          </div>
                        </div>

                        <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-[#526071]">
                          {service.description}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 flex-1">
                          {service.summaryFeatures.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm font-medium text-[#202A36]"
                            >
                              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#164B83]/10 text-[#164B83] mt-0.5">
                                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 pt-2 flex flex-wrap items-center gap-3">
                          <Link
                            to={`/contact?service=${encodeURIComponent(service.selectValue)}`}
                            onClick={() => onEnquire && onEnquire(service.selectValue)}
                            className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded bg-[#0B1F3A] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#164B83] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
                          >
                            <span>Enquire Now</span>
                            <ArrowRight className="h-4 w-4 text-[#F5B82E]" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded border border-[#0B1F3A] px-6 py-3 text-sm font-bold text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A] hover:text-white"
              >
                <span>View Complete Service Directory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
