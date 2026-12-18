import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#24201C] via-[#1B1815] to-[#12100E] p-6 text-center text-[#E8DFD3] ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="h-8 w-8 text-amber-500/80" aria-hidden="true" />
        <p className="max-w-xs text-sm font-medium text-[#D6CBBF]">
          {fallbackLabel || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
