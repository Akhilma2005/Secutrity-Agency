import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-4 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#164B83]">
          Page Not Found
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-heading)] text-4xl font-extrabold text-[#0B1F3A]">
          404
        </h1>
        <p className="mt-3 text-base text-[#526071]">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-7">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded bg-[#0B1F3A] px-6 py-3 text-sm font-bold text-white hover:bg-[#164B83] transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-[#F5B82E]" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
