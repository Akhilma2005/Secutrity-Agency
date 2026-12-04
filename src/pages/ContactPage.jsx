import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';
import { PageBanner } from '../components/PageBanner';
import { Contact } from '../components/Contact';

export function ContactPage({ selectedService, onServiceChange }) {
  useEffect(() => {
    document.title = `Contact Us | ${siteConfig.companyName}`;
  }, []);

  return (
    <>
      <PageBanner
        eyebrow="Get In Touch"
        title="Contact Us"
        description="Discuss your security guard, cleaning & housekeeping, or facility maintenance requirements with our team."
        currentLabel="Contact"
      />
      <Contact
        selectedService={selectedService}
        onServiceChange={onServiceChange}
      />
    </>
  );
}
