import {motion} from 'motion/react';
import {ArrowRight, PhoneCall} from 'lucide-react';
import {RESTAURANT_IMAGES, RESTAURANT_INFO} from '../data/restaurantData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-[#0B0A09]"
    >
      {/* Background Restaurant Photography */}
      <div className="absolute inset-0">
        <img
          src={RESTAURANT_IMAGES.heroInterior}
          alt="Warmly lit dining room inside Malhotri Suupra restaurant in Lucknow"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/95 via-[#0B0A09]/78 to-[#0B0A09]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-[#0B0A09]/50"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <motion.div
          initial={{opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-[0.22em] text-[#D4A853] uppercase sm:text-sm">
            {RESTAURANT_INFO.address}
          </p>

          <h1 className="mt-4 font-display text-5xl font-semibold tracking-[0.06em] text-[#F5EFE6] text-balance sm:text-6xl lg:text-7xl">
            {RESTAURANT_INFO.upperName}
          </h1>

          <p className="mt-4 font-display text-2xl font-medium italic text-[#E8C57B] text-balance sm:text-3xl lg:text-4xl">
            {RESTAURANT_INFO.tagline}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#D8D0C3] sm:text-lg">
            Welcome to Malhotri Suupra—where heritage Indian specialities, smoky charcoal starters,
            and vibrant Chinese cuisine come together in an intimate, golden-lit dining room designed
            for memorable evenings.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#D4A853] px-7 py-3.5 text-sm font-semibold tracking-wider text-[#0B0A09] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E5BD6F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853] whitespace-nowrap shrink-0"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#D4A853]/50 bg-[#0B0A09]/65 px-7 py-3.5 text-sm font-semibold tracking-wider text-[#F5EFE6] uppercase backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4A853] hover:text-[#D4A853] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853] whitespace-nowrap shrink-0"
            >
              <PhoneCall className="h-4 w-4 text-[#D4A853]" aria-hidden="true" />
              <span>Contact Us</span>
            </a>
          </div>
        </motion.div>

        {/* Quiet 3-item dining strip below hero */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#D4A853]/20 pt-8 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#D4A853] uppercase">
              Culinary Craft
            </p>
            <p className="mt-1.5 text-sm text-[#D8D0C3]">
              Indian Specialities, Charcoal Tandoor &amp; High-Flame Chinese Wok
            </p>
          </div>
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#D4A853] uppercase">
              Hospitality
            </p>
            <p className="mt-1.5 text-sm text-[#D8D0C3]">
              Hosted by Proprietor {RESTAURANT_INFO.owner}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#D4A853] uppercase">
              Reservations &amp; Inquiries
            </p>
            <p className="mt-1.5 text-sm text-[#D8D0C3] tabular-nums">
              Call {RESTAURANT_INFO.phone} · {RESTAURANT_INFO.email}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
