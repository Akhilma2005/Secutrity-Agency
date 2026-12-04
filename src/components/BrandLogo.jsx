import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import atlazLogo from '../assets/atlaz-logo.png';

export function BrandLogo({ variant = 'light', showTagline = true }) {
  const isDarkBg = variant === 'dark';

  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E] rounded min-w-0"
      aria-label={`${siteConfig.companyName} - Home`}
    >
      <div
        className={`shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-[1.03] ${
          isDarkBg ? 'bg-white/95 rounded p-1 shadow-xs' : ''
        }`}
      >
        <img
          src={atlazLogo}
          alt={`${siteConfig.companyName} logo`}
          className="h-10 sm:h-12 w-auto object-contain"
        />
      </div>

      <div className="flex flex-col leading-tight min-w-0">
        <span
          className={`font-[family-name:var(--font-heading)] text-[14px] sm:text-base xl:text-[17px] font-extrabold tracking-tight ${
            isDarkBg ? 'text-white' : 'text-[#0B1F3A]'
          }`}
        >
          {siteConfig.companyName}
        </span>
        {showTagline && (
          <span
            className={`text-[11px] sm:text-xs font-medium tracking-wide ${
              isDarkBg ? 'text-slate-300' : 'text-[#526071]'
            }`}
          >
            {siteConfig.tagline}
          </span>
        )}
      </div>
    </Link>
  );
}
