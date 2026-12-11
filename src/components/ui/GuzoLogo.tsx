import { Link } from 'react-router-dom';

interface GuzoLogoProps {
  compact?: boolean;
  inverted?: boolean;
}

export function GuzoLogo({ compact = false, inverted = false }: GuzoLogoProps) {
  return (
    <Link
      to="/"
      aria-label="GUZO (ጉዞ) Home"
      className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E3A] rounded-lg px-1"
    >
      {/* Travel-inspired compass & Ethiopian highland ridge symbol */}
      <svg
        aria-hidden="true"
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        className="shrink-0"
      >
        <circle
          cx="16"
          cy="16"
          r="14"
          stroke={inverted ? '#FAF7F2' : 'currentColor'}
          strokeWidth="1.6"
          className={inverted ? 'text-[#FAF7F2]/35' : 'text-[#1A362B]/25 dark:text-[#FAF7F2]/25'}
        />
        <path
          d="M5.5 21.5L12.2 13.8L16.4 17.6L21.5 11L26.5 21.5"
          stroke={inverted ? '#FAF7F2' : 'currentColor'}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={inverted ? 'text-[#FAF7F2]' : 'text-[#1A362B] dark:text-[#FAF7F2]'}
        />
        <circle cx="21.5" cy="8.5" r="2.2" fill="#C25E3A" />
      </svg>

      <span className="inline-flex items-baseline gap-1.5">
        <span
          className={`font-display text-xl font-semibold tracking-tight ${
            inverted ? 'text-[#FAF7F2]' : 'text-[#1A362B] dark:text-[#FAF7F2]'
          }`}
        >
          GUZO
        </span>
        {!compact && (
          <span
            className={`text-sm font-medium ${
              inverted ? 'text-[#F4C4A8]' : 'text-[#C25E3A] dark:text-[#E59272]'
            }`}
          >
            ጉዞ
          </span>
        )}
      </span>
    </Link>
  );
}
