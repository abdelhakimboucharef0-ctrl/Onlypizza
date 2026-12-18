import { RESTAURANT_INFO } from '../config/restaurantData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#14110F] py-12 text-[#D6CBBF]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-[#FAF7F2]">
            {RESTAURANT_INFO.name}
          </p>
          <p className="mt-1.5 text-sm text-[#AFA396]">
            {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.addressLine2} ·{' '}
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="tabular-nums underline decoration-white/25 underline-offset-4 hover:text-amber-400"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm">
          <a href="#menu" className="hover:text-amber-400 transition-colors">
            Menu
          </a>
          <a href="#about" className="hover:text-amber-400 transition-colors">
            About
          </a>
          <a href="#gallery" className="hover:text-amber-400 transition-colors">
            Gallery
          </a>
          <a
            href={RESTAURANT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 transition-colors"
          >
            Google Maps
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs text-[#8E8276] sm:px-6 lg:px-8">
        &copy; {currentYear} {RESTAURANT_INFO.name}. All rights reserved.
      </div>
    </footer>
  );
}
