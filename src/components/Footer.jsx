import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';
import { SocialIcon } from './SocialIcons';

export function Footer({ onSelectService }) {
  return (
    <footer className="bg-[#0B1F3A] text-slate-300">
      {/* Pre-footer Callout Strip */}
      <div className="bg-[#112D52] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex h-11 w-11 items-center justify-center rounded border border-white/20 text-[#F5B82E]">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                Need Security or Facility Services?
              </p>
              <p className="text-sm text-slate-300">
                Speak with our team today for a tailored site assessment.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded bg-[#F5B82E] px-6 py-2.5 text-sm font-bold text-[#0B1F3A] transition-colors hover:bg-[#E0A319]"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Description */}
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" />
            <p className="mt-4 text-sm leading-relaxed text-slate-300 max-w-sm">
              Dedicated security guard services, premises protection, surveillance support, and commercial housekeeping tailored for workplaces, residential communities, and institutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#F5B82E] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#F5B82E] transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F5B82E] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/why-choose-us" className="hover:text-[#F5B82E] transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link to="/our-work" className="hover:text-[#F5B82E] transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#F5B82E] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F5B82E] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-2">
            <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/contact?service=Security%20%26%20Safety"
                  onClick={() => onSelectService && onSelectService('Security & Safety')}
                  className="hover:text-[#F5B82E] transition-colors"
                >
                  Security &amp; Safety
                </Link>
              </li>
              <li>
                <Link
                  to="/contact?service=House%20Keeping%20%26%20Cleaning"
                  onClick={() =>
                    onSelectService && onSelectService('House Keeping & Cleaning')
                  }
                  className="hover:text-[#F5B82E] transition-colors"
                >
                  House Keeping &amp; Cleaning
                </Link>
              </li>
              <li>
                <Link
                  to="/contact?service=Facility%20Maintenance"
                  onClick={() => onSelectService && onSelectService('Facility Maintenance')}
                  className="hover:text-[#F5B82E] transition-colors"
                >
                  Facility Maintenance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info + Social */}
          <div className="lg:col-span-4">
            <h3 className="font-[family-name:var(--font-heading)] text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#F5B82E] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#F5B82E] shrink-0" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#F5B82E] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[#F5B82E] shrink-0" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#F5B82E] shrink-0 mt-0.5" />
                <span>{siteConfig.contact.officeAddress}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              {siteConfig.social.map((item) => (
                <Link
                  key={item.key}
                  to={item.href}
                  aria-label={item.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded bg-white/10 text-white transition-colors hover:bg-[#F5B82E] hover:text-[#0B1F3A]"
                >
                  <SocialIcon name={item.key} className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#08172C]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.copyrightOwner}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <Link
              to="/terms"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
