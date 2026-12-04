import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';
import { PageBanner } from '../components/PageBanner';
import { About } from '../components/About';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Testimonials } from '../components/Testimonials';

export function AboutPage() {
  useEffect(() => {
    document.title = `About Us | ${siteConfig.companyName}`;
  }, []);

  return (
    <>
      <PageBanner
        eyebrow="Who We Are"
        title="About Us"
        description="Committed to safety, dependable personnel, and consistent facility management standards."
        currentLabel="About Us"
      />
      <About learnMoreTo="/why-choose-us" learnMoreLabel="Why Clients Choose Us" />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
