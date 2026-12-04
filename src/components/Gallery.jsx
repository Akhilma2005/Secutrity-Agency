import { useState, useEffect } from 'react';
import { Expand, X } from 'lucide-react';
import { Reveal } from './Reveal';
import teamExterior from '../assets/security-team-exterior.jpg';
import lobbyAccess from '../assets/gallery-lobby-access.jpg';
import cctvExterior from '../assets/service-security-cctv.jpg';
import controlRoom from '../assets/gallery-control-room.jpg';
import housekeepingGlass from '../assets/service-housekeeping.jpg';
import surveillanceOps from '../assets/gallery-surveillance-ops.jpg';

const GALLERY_ITEMS = [
  {
    id: 'personnel',
    category: 'Security',
    title: 'Uniformed Security Personnel',
    subtitle: 'Corporate Tower Entrance',
    image: teamExterior,
    alt: 'Uniformed corporate security officers stationed at a commercial building entrance',
  },
  {
    id: 'lobby',
    category: 'Security',
    title: 'Commercial Building Access Control',
    subtitle: 'Reception & Turnstile Monitoring',
    image: lobbyAccess,
    alt: 'Security officer overseeing electronic access turnstiles in a commercial lobby',
  },
  {
    id: 'cctv',
    category: 'Surveillance',
    title: 'CCTV Surveillance Coverage',
    subtitle: 'Perimeter Camera Systems',
    image: cctvExterior,
    alt: 'Commercial bullet and dome CCTV surveillance cameras on an office exterior',
  },
  {
    id: 'control-room',
    category: 'Surveillance',
    title: '24/7 Control Room Monitoring',
    subtitle: 'Central Security Operations',
    image: controlRoom,
    alt: 'Security operator monitoring live multi-screen perimeter and lobby feeds',
  },
  {
    id: 'housekeeping',
    category: 'Housekeeping',
    title: 'Commercial Housekeeping Staff',
    subtitle: 'Lobby Glass & Entrance Care',
    image: housekeepingGlass,
    alt: 'Housekeeping specialist cleaning glass entrance doors inside a modern office lobby',
  },
  {
    id: 'facility-ops',
    category: 'Housekeeping',
    title: 'Integrated Facility Oversight',
    subtitle: 'Site Inspection & Coordination',
    image: surveillanceOps,
    alt: 'Facility and security coordinator reviewing floor plans and site camera feeds',
  },
];

const FILTERS = ['All', 'Security', 'Surveillance', 'Housekeeping'];

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <section id="gallery" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#164B83]">
                <span className="h-0.5 w-6 bg-[#164B83]" aria-hidden="true" />
                <span>Our Work</span>
              </div>
              <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#0B1F3A]">
                Operations Across Security &amp; Facility Care
              </h2>
              <p className="mt-2.5 text-base text-[#526071] leading-relaxed">
                A look at our daily site deployments across corporate access control, surveillance support, and commercial housekeeping.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery items">
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-[#0B1F3A] text-white'
                        : 'bg-[#F3F6FA] text-[#202A36] hover:bg-slate-200/80'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative block w-full overflow-hidden rounded-md border border-slate-200 bg-[#F3F6FA] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent opacity-80 transition-opacity group-hover:opacity-95"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded bg-white/90 text-[#0B1F3A] opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#F5B82E]">
                      {item.category}
                    </span>
                    <h3 className="mt-0.5 font-[family-name:var(--font-heading)] text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-200">{item.subtitle}</p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-md overflow-hidden bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded bg-[#0B1F3A]/85 text-white hover:bg-[#0B1F3A]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.alt}
              className="w-full max-h-[75vh] object-cover"
            />
            <div className="p-4 sm:p-5 bg-white flex items-center justify-between gap-4 border-t border-slate-200">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#164B83]">
                  {lightboxItem.category}
                </p>
                <h3 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#0B1F3A]">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[#526071]">{lightboxItem.subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
