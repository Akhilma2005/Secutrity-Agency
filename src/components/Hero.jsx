import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import heroPhoto from '../assets/security-team-exterior.jpg';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const containerMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  const imageMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 1.03 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="home"
      className="relative bg-[#0B1F3A] text-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[520px] lg:min-h-[580px]">
          {/* Left Content Column */}
          <motion.div
            {...containerMotion}
            className="lg:col-span-6 relative z-10 flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-0.5 w-7 bg-[#F5B82E]" aria-hidden="true" />
              <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#F5B82E]">
                PROFESSIONAL SECURITY &amp; FACILITY SERVICES
              </p>
            </div>

            <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-white leading-[1.14]">
              Your Safety, Our Priority.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Reliable security and facility management solutions designed to protect your property, people and workplace.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded bg-[#F5B82E] px-6 py-3.5 text-sm sm:text-[15px] font-bold text-[#0B1F3A] transition-colors hover:bg-[#E0A319] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded border border-white/35 bg-white/5 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Realistic Photography Column */}
          <motion.div
            {...imageMotion}
            className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] lg:min-h-full"
          >
            <img
              src={heroPhoto}
              alt="Uniformed security officers stationed outside a modern commercial office building"
              className="h-full w-full object-cover object-[center_20%]"
            />
            {/* Directional dark overlay for smooth transition and legibility */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A]/35 to-transparent"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
