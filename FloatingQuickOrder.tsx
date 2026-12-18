import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurantData';

export function FloatingQuickOrder() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open]);

  const whatsappHref = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    RESTAURANT_INFO.whatsappMessage,
  )}`;

  return (
    <div
      ref={containerRef}
      className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6"
    >
      {open && (
        <div
          id="quick-order-panel"
          role="dialog"
          aria-label="Quick order and contact options"
          className="w-64 rounded-xl border border-white/15 bg-[#1C1815] p-3.5 text-[#FAF7F2] shadow-xl"
        >
          <p className="text-xs font-semibold text-amber-400">
            Quick Pickup &amp; Reservations
          </p>
          <p className="mt-1 text-xs text-[#CFC4B8]">
            Reach {RESTAURANT_INFO.shortName} directly by phone or WhatsApp.
          </p>

          <div className="mt-3 flex flex-col gap-2">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-[#161311] transition-colors hover:bg-amber-400"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call {RESTAURANT_INFO.phoneDisplay}</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-white/10"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="quick-order-panel"
        aria-label={open ? 'Close quick order options' : 'Quick order via Call or WhatsApp'}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-amber-500 px-4 text-sm font-semibold text-[#161311] shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        )}
        <span className="whitespace-nowrap">Order / Call</span>
      </button>
    </div>
  );
}
