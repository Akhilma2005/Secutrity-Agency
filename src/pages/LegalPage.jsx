import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PageBanner } from '../components/PageBanner';

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy',
    eyebrow: 'Legal Information',
    description: `How ${siteConfig.companyName} handles enquiry and contact details.`,
    sections: [
      {
        heading: 'Information We Collect',
        body: `When you submit an enquiry through this website, we collect the contact details you provide—such as your full name, phone number, email address, selected service, and message.`,
      },
      {
        heading: 'How We Use Your Information',
        body: `Your contact details are used exclusively to respond to your request, arrange site assessments, and prepare requested service proposals. We do not sell or share your information with third-party advertisers.`,
      },
      {
        heading: 'Contact Regarding Privacy',
        body: `To request updates or deletion of your submitted enquiry details, please contact us at ${siteConfig.contact.email}.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    eyebrow: 'Legal Information',
    description: `Terms governing use of the ${siteConfig.companyName} website.`,
    sections: [
      {
        heading: 'Use of Website',
        body: `This website provides general information about the security and facility management services offered by ${siteConfig.companyName} and a channel to request service proposals.`,
      },
      {
        heading: 'Service Agreements',
        body: `All staffing schedules, site scope, pricing, and operational responsibilities are governed strictly by signed commercial service agreements executed between the client and ${siteConfig.companyName}.`,
      },
      {
        heading: 'Intellectual Property',
        body: `All brand marks, text, and media displayed on this website remain the property of their respective owners and may not be copied or redistributed without prior written authorization.`,
      },
    ],
  },
};

export function LegalPage({ type = 'privacy' }) {
  const copy = LEGAL_COPY[type] || LEGAL_COPY.privacy;

  useEffect(() => {
    document.title = `${copy.title} | ${siteConfig.companyName}`;
  }, [copy.title]);

  return (
    <>
      <PageBanner
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        currentLabel={copy.title}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          {copy.sections.map((sec) => (
            <div key={sec.heading} className="border-b border-slate-200 pb-6 last:border-b-0">
              <h2 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#0B1F3A]">
                {sec.heading}
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-[#526071]">
                {sec.body}
              </p>
            </div>
          ))}

          <div className="pt-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#164B83] hover:text-[#0B1F3A]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
