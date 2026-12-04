import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function PageBanner({ eyebrow, title, description, currentLabel }) {
  return (
    <section className="bg-[#0B1F3A] text-white border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 mb-4"
        >
          <Link to="/" className="hover:text-[#F5B82E] transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-[#F5B82E] font-medium">{currentLabel || title}</span>
        </nav>

        {eyebrow && (
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="h-0.5 w-6 bg-[#F5B82E]" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#F5B82E]">
              {eyebrow}
            </p>
          </div>
        )}

        <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          {title}
        </h1>

        {description && (
          <p className="mt-3 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
