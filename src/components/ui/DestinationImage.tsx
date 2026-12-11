import { useState } from 'react';
import { Compass } from 'lucide-react';

interface DestinationImageProps {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  className?: string;
  focusClass?: string;
  priority?: boolean;
}

export function DestinationImage({
  src,
  alt,
  title,
  subtitle,
  className = '',
  focusClass = 'object-center',
  priority = false,
}: DestinationImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1A362B] via-[#274638] to-[#C25E3A]/60 text-[#FAF7F2] p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 240 160"
          className="absolute inset-0 h-full w-full opacity-20"
          preserveAspectRatio="none"
        >
          <path
            d="M0 110 Q60 70 120 100 T240 85 L240 160 L0 160 Z"
            fill="currentColor"
          />
          <path
            d="M0 130 Q80 95 160 125 T240 115 L240 160 L0 160 Z"
            fill="currentColor"
            opacity="0.5"
          />
        </svg>
        <Compass className="relative z-10 h-7 w-7 opacity-80 mb-2" strokeWidth={1.5} />
        {title && (
          <p className="relative z-10 font-display text-lg font-medium text-center">
            {title}
          </p>
        )}
        {subtitle && (
          <p className="relative z-10 text-xs opacity-80 mt-0.5 text-center">{subtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${focusClass} ${className}`}
    />
  );
}
