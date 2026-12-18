import { useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  RESTAURANT_INFO,
  type MenuCategoryId,
} from '../config/restaurantData';
import { filterMenuItems, formatPrice } from '../utils/restaurantHours';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('mains');
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategoryMeta = MENU_CATEGORIES.find((cat) => cat.id === activeCategory);
  const visibleItems = filterMenuItems(activeCategory, searchQuery);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="scroll-mt-16 bg-[#FAF7F2] py-16 text-[#1A1715] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Search */}
        <div className="flex flex-col gap-6 border-b border-[#E5DDD2] pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-amber-700">Our Menu</p>
            <h2
              id="menu-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[#1A1715] [text-wrap:balance] sm:text-4xl"
            >
              Crafted fresh to order every day
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C5248]">
              {activeCategoryMeta?.subtitle}
            </p>
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="menu-search" className="sr-only">
              Search dishes in {activeCategoryMeta?.label ?? 'menu'}
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7A6E63]"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Filter ${activeCategoryMeta?.label.toLowerCase() ?? 'dishes'}...`}
                className="w-full rounded-lg border border-[#D8CFC3] bg-white py-2.5 pr-9 pl-10 text-sm text-[#1A1715] placeholder:text-[#8A7D70] transition-colors focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-600/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear dish filter"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#7A6E63] hover:text-[#1A1715] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div className="mt-8 overflow-x-auto pb-2">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex min-w-full sm:min-w-0 items-center gap-1.5 rounded-xl bg-[#EDE6DC] p-1.5"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  id={`tab-${category.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${category.id}`}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[42px] flex-1 sm:flex-initial rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                    isSelected
                      ? 'bg-[#161311] text-[#FAF7F2] shadow-sm'
                      : 'text-[#4F463D] hover:bg-white/60 hover:text-[#1A1715]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Panel */}
        <div
          id={`panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="mt-10"
        >
          {visibleItems.length === 0 ? (
            <div className="rounded-xl border border-[#E2D9CE] bg-[#F5F0E8] px-6 py-12 text-center">
              <p className="text-base font-semibold text-[#1A1715]">
                No dishes matched &ldquo;{searchQuery}&rdquo; in {activeCategoryMeta?.label}.
              </p>
              <p className="mt-1 text-sm text-[#61564B]">
                Try clearing your filter or switching to another category tab.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#161311] px-5 py-2 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#2B2521] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
              >
                Reset filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
              {visibleItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between border-b border-[#E5DDD2] py-5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-base font-semibold text-[#1A1715] sm:text-lg">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-base font-semibold text-amber-800 tabular-nums sm:text-lg">
                      {formatPrice(item.price)}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#5A5046]">
                    {item.description}
                  </p>

                  {item.note && (
                    <p className="mt-2 text-xs font-medium text-amber-800">
                      {item.note}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Order Note */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E5DDD2] pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-[#5C5248]">
            Whole pies available in 12&Prime; Small, 14&Prime; Medium, and 16&Prime; Large. Call for daily slice &amp; lunch specials.
          </p>
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#1A1715] px-5 py-2 text-sm font-semibold text-[#1A1715] whitespace-nowrap shrink-0 transition-colors hover:bg-[#1A1715] hover:text-[#FAF7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
          >
            Call {RESTAURANT_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
