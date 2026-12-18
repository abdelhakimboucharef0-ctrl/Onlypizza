import { ABOUT_STORY, GALLERY_PHOTOS } from '../config/restaurantData';
import { ResilientImage } from './ResilientImage';

export function AboutGallerySection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 bg-[#161311] py-16 text-[#FAF7F2] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Story & Craft Highlights */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-amber-400">
              {ABOUT_STORY.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[#FAF7F2] [text-wrap:balance] sm:text-4xl"
            >
              {ABOUT_STORY.headline}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#D8CEC3]">
              {ABOUT_STORY.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 border-t border-white/15 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            {ABOUT_STORY.highlights.map((item) => (
              <div key={item.label}>
                <p className="font-display text-xl font-bold text-amber-400 tabular-nums sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-[#C9BEB2]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Atmosphere & Food Gallery */}
        <div id="gallery" className="mt-14 scroll-mt-20 border-t border-white/10 pt-12">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-amber-400">From Our Kitchen</p>
              <h3 className="font-display mt-1 text-2xl font-bold text-[#FAF7F2] sm:text-3xl">
                Real food &amp; storefront on Jones Road
              </h3>
            </div>
            <p className="text-sm text-[#BFB3A6]">
              Authentic slices, pepperoni rolls, pasta, and Sicilian pan pies.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                className="group relative overflow-hidden rounded-xl bg-[#211C18]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackLabel={photo.caption}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-[#FAF7F2]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
