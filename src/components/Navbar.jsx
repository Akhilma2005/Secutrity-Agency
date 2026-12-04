import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';
import { SocialIcon } from './SocialIcons';

const NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Our Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar({ onQuoteClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Section 1: Slim Navy Top Information Bar */}
      <div className="bg-[#0B1F3A] text-slate-200 border-b border-white/10 text-xs sm:text-[13px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#F5B82E] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#F5B82E] shrink-0" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>

            <span className="hidden sm:inline text-white/25" aria-hidden="true">
              |
            </span>

            <a
              href={siteConfig.contact.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[#F5B82E] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#F5B82E] shrink-0" />
              <span>{siteConfig.contact.email}</span>
            </a>

            <span className="hidden md:inline text-white/25" aria-hidden="true">
              |
            </span>

            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#F5B82E] shrink-0" />
              <span>{siteConfig.contact.locationShort}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            {siteConfig.social.map((item) => (
              <Link
                key={item.key}
                to={item.href}
                aria-label={item.name}
                className="text-slate-300 hover:text-[#F5B82E] transition-colors p-0.5"
              >
                <SocialIcon name={item.key} className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Section 2: Sticky White Navigation Header */}
      <header
        className={`sticky top-0 z-40 bg-white transition-shadow duration-200 border-b border-slate-200/80 ${
          scrolled ? 'shadow-md' : 'shadow-none'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[74px] items-center justify-between gap-4">
            <BrandLogo variant="light" />

            {/* Desktop Navigation */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-3.5 xl:gap-5"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `whitespace-nowrap text-[13px] xl:text-[14.5px] font-semibold transition-colors relative py-1 after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-[#F5B82E] after:transition-all ${
                      isActive
                        ? 'text-[#164B83] after:w-full'
                        : 'text-[#202A36] hover:text-[#164B83] after:w-0 hover:after:w-full'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Quote CTA + Mobile Menu Toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/contact"
                onClick={onQuoteClick}
                className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded bg-[#F5B82E] px-4 xl:px-5 py-2.5 text-sm font-bold text-[#0B1F3A] shadow-xs transition-colors hover:bg-[#E0A319] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A]"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex lg:hidden items-center justify-center rounded border border-slate-200 p-2 text-[#0B1F3A] hover:bg-slate-50"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white">
            <nav
              aria-label="Mobile navigation"
              className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={handleLinkClick}
                  className={({ isActive }) =>
                    `rounded px-3 py-2.5 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#F3F6FA] text-[#164B83] border-l-2 border-[#F5B82E]'
                        : 'text-[#202A36] hover:bg-[#F3F6FA] hover:text-[#0B1F3A]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => {
                  handleLinkClick();
                  if (onQuoteClick) onQuoteClick();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded bg-[#F5B82E] px-5 py-3 text-sm font-bold text-[#0B1F3A] hover:bg-[#E0A319]"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
