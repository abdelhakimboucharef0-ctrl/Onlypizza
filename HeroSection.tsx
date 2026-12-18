import { ArrowRight, MapPin, Star } from 'lucide-react';
import { HERO_IMAGE, RESTAURANT_INFO } from '../config/restaurantData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[#161311] text-[#FAF7F2]"
    >
      {/* Background photography with measured contrast scrim */}
      <div className="absolute inset-0 -z-10">
        <ResilientImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          className="h-full w-full object-cover object-center"
          fallbackLabel={RESTAURANT_INFO.name}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#14110F]/95 via-[#14110F]/80 to-[#14110F]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#14110F]/90 via-transparent to-[#14110F]/40"
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-2xl">
          {/* Unboxed clean metadata rating line */}
          <div className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#E8DFD3]">
            <span className="inline-flex items-center gap-1.5 text-amber-400 font-semibold tabular-nums">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>{RESTAURANT_INFO.rating.toFixed(1)}</span>
            </span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span>{RESTAURANT_INFO.reviewCountLabel}</span>
            <span aria-hidden="true" className="hidden text-white/35 sm:inline">
              ·
            </span>
            <span className="basis-full text-[#CFC4B8] sm:basis-auto sm:text-[#E8DFD3]">
              {RESTAURANT_INFO.addressLine2}
            </span>
          </div>

          <h1
            className="font-display font-bold tracking-tight text-[#FAF7F2] [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.35rem, 4.5vw, 3.85rem)', lineHeight: 1.08 }}
          >
            {RESTAURANT_INFO.name}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E3D9CD] sm:text-lg">
            {RESTAURANT_INFO.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-[#161311] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <span>View Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={RESTAURANT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#161311]/70 px-6 py-3 text-sm font-semibold text-[#FAF7F2] whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:border-amber-400/70 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
