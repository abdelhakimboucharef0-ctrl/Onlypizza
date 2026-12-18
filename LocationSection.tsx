import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO, WEEKLY_SCHEDULE } from '../config/restaurantData';

export function LocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="scroll-mt-16 bg-[#F2ECE4] py-16 text-[#1A1715] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-xl">
          <p className="text-sm font-semibold text-amber-700">Visit Us</p>
          <h2
            id="location-heading"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[#1A1715] [text-wrap:balance] sm:text-4xl"
          >
            Find us on Jones Road in Houston
          </h2>
          <p className="mt-3 text-base text-[#5C5248]">
            {RESTAURANT_INFO.neighborhoodNote}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Location & Hours Details Card */}
          <div className="flex flex-col justify-between rounded-xl border border-[#DFD5C8] bg-[#FAF7F2] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#6E6358]">
                  Address
                </p>
                <p className="mt-1.5 flex items-start gap-2.5 text-base font-semibold text-[#1A1715]">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-amber-700"
                    aria-hidden="true"
                  />
                  <span>
                    {RESTAURANT_INFO.addressLine1}
                    <br />
                    {RESTAURANT_INFO.addressLine2}
                  </span>
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-wide text-[#6E6358]">
                  Phone
                </p>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="mt-1.5 inline-flex items-center gap-2.5 text-base font-semibold text-[#1A1715] tabular-nums underline decoration-amber-600/50 underline-offset-4 transition-colors hover:text-amber-800"
                >
                  <Phone className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <span>{RESTAURANT_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="border-t border-[#E5DDD2] pt-5">
                <p className="mb-3 text-xs font-semibold tracking-wide text-[#6E6358]">
                  Weekly Hours
                </p>
                <dl className="space-y-2 text-sm">
                  {WEEKLY_SCHEDULE.map((day) => (
                    <div
                      key={day.dayIndex}
                      className="flex items-center justify-between gap-4"
                    >
                      <dt className="font-medium text-[#4F463D]">{day.dayName}</dt>
                      <dd
                        className={`tabular-nums ${
                          day.isOpen
                            ? 'font-medium text-[#1A1715]'
                            : 'font-semibold text-[#8B3A2B]'
                        }`}
                      >
                        {day.displayHours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="mt-8 pt-2">
              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#161311] px-5 py-3 text-sm font-semibold text-[#FAF7F2] whitespace-nowrap transition-colors duration-150 hover:bg-amber-600 hover:text-[#161311] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Embedded Google Map Preview */}
          <div className="min-h-[340px] overflow-hidden rounded-xl border border-[#DFD5C8] bg-[#E8E0D5] lg:col-span-7 lg:min-h-full">
            <iframe
              title={`Google Maps location for ${RESTAURANT_INFO.name}`}
              src={RESTAURANT_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[360px] w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
