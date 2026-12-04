import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';
import { PageBanner } from '../components/PageBanner';
import { Gallery } from '../components/Gallery';

export function GalleryPage() {
  useEffect(() => {
    document.title = `Gallery | ${siteConfig.companyName}`;
  }, []);

  return (
    <>
      <PageBanner
        eyebrow="Photo Gallery"
        title="Gallery"
        description="Browse photographs of our uniformed security personnel, surveillance control rooms, housekeeping, and facility operations."
        currentLabel="Gallery"
      />
      <Gallery />
    </>
  );
}
