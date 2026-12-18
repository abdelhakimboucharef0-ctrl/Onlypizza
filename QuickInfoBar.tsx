import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, MapPin, Phone, XCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurantData';
import { getRestaurantOpenStatus } from '../utils/restaurantHours';

export function QuickInfoBar() {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const status = getRestaurantOpenStatus(now);

  return (
    <section
      aria-label="Quick restaurant information"
      className="border-b border-[#E5DDD2] bg-[#F2ECE4] text-[#1A1715]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#DFD5C8] px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
        {/* Working Hours */}
        <div className="flex items-start gap-3.5 py-5 md:pr-6">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#6E6358]">
              Opening Hours
            </p>
            <p className="mt-1 text-sm font-semibold text-[#1A1715] tabular-nums">
              {RESTAURANT_INFO.hoursSummary}
            </p>
            <p className="mt-0.5 text-xs text-[#6E6358]">{RESTAURANT_INFO.sundaySummary}</p>
          </div>
        </div>

        {/* Clickable Phone & Address */}
        <div className="flex items-start gap-3.5 py-5 md:px-6">
          <Phone className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#6E6358]">
              Order & Inquiries
            </p>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="mt-1 inline-block text-sm font-semibold text-[#1A1715] tabular-nums underline decoration-amber-600/50 underline-offset-4 transition-colors hover:text-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-sm"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-[#6E6358]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#85786B]" aria-hidden="true" />
              <span>{RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.addressLine2}</span>
            </p>
          </div>
        </div>

        {/* Explicit Open/Closed Indicator (Icon + Text, no pulsing dot) */}
        <div className="flex items-start gap-3.5 py-5 md:pl-6">
          {status.isOpen ? (
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
          ) : (
            <XCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-[#8B3A2B]"
              aria-hidden="true"
            />
          )}
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#6E6358]">
              Current Status
            </p>
            <p
              data-testid="restaurant-open-status"
              className={`mt-1 text-sm font-semibold ${
                status.isOpen ? 'text-emerald-800' : 'text-[#8B3A2B]'
              }`}
            >
              {status.statusLabel}
            </p>
            <p className="mt-0.5 text-xs text-[#5D5247] tabular-nums">{status.detailText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
