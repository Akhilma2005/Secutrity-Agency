import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';
import { PageBanner } from '../components/PageBanner';
import { Gallery } from '../components/Gallery';
import { Testimonials } from '../components/Testimonials';

export function OurWorkPage() {
  useEffect(() => {
    document.title = `Our Work | ${siteConfig.companyName}`;
  }, []);

  return (
    <>
      <PageBanner
        eyebrow="Operations Gallery"
        title="Our Work"
        description="Explore our uniformed security teams, surveillance monitoring setups, and commercial housekeeping operations."
        currentLabel="Our Work"
      />
      <Gallery />
      <Testimonials />
    </>
  );
}
