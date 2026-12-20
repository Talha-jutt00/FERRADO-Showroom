import React, { useId } from 'react';

export interface FerradoLogoProps {
  variant?: 'dark' | 'light' | 'champagne';
  layout?: 'horizontal' | 'stacked' | 'monogram';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  decorative?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { emblem: 28, wordmark: 'text-base tracking-[0.28em]', tagline: 'text-[9px] tracking-[0.26em]' },
  md: { emblem: 36, wordmark: 'text-lg tracking-[0.32em]', tagline: 'text-[10px] tracking-[0.28em]' },
  lg: { emblem: 52, wordmark: 'text-2xl tracking-[0.36em]', tagline: 'text-[11px] tracking-[0.32em]' },
  xl: { emblem: 84, wordmark: 'text-4xl sm:text-5xl tracking-[0.42em]', tagline: 'text-xs sm:text-sm tracking-[0.35em]' },
};

/**
 * Original FERRADO metallic F monogram and wordmark.
 * Inspired by sculpted aerodynamic automotive geometry with distinct light/dark metallic finishes.
 */
export const FerradoLogo: React.FC<FerradoLogoProps> = ({
  variant = 'dark',
  layout = 'horizontal',
  size = 'md',
  showTagline = false,
  decorative = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradPrimary = `ferrado-metal-a-${uid}`;
  const gradSecondary = `ferrado-metal-b-${uid}`;
  const gradHighlight = `ferrado-shine-${uid}`;
  const sizing = SIZE_MAP[size];

  const textColor =
    variant === 'light'
      ? 'text-[#101010]'
      : variant === 'champagne'
        ? 'text-[#D8C8AA]'
        : 'text-[#F5F3EE]';

  const taglineColor =
    variant === 'light' ? 'text-[#5A5A5A]' : 'text-[#D8C8AA]/80';

  // Sculpted two-part slanted aerodynamic F monogram SVG matching the bespoke brand emblem
  const emblemSvg = (
    <svg
      width={sizing.emblem}
      height={sizing.emblem}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={decorative || layout !== 'monogram' ? undefined : 'img'}
      aria-hidden={decorative || layout !== 'monogram' ? true : undefined}
      aria-label={decorative || layout !== 'monogram' ? undefined : 'FERRADO Emblem'}
      className="shrink-0 select-none"
    >
      {!decorative && layout === 'monogram' && <title>FERRADO</title>}
      <defs>
        {variant === 'light' ? (
          <>
            <linearGradient id={gradPrimary} x1="18" y1="18" x2="104" y2="102" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#101010" />
              <stop offset="48%" stopColor="#3B3B3B" />
              <stop offset="100%" stopColor="#181818" />
            </linearGradient>
            <linearGradient id={gradSecondary} x1="28" y1="42" x2="90" y2="105" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#262626" />
              <stop offset="55%" stopColor="#525252" />
              <stop offset="100%" stopColor="#121212" />
            </linearGradient>
            <linearGradient id={gradHighlight} x1="20" y1="18" x2="96" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D8C8AA" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
            </linearGradient>
          </>
        ) : variant === 'champagne' ? (
          <>
            <linearGradient id={gradPrimary} x1="18" y1="18" x2="104" y2="102" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F3E8D2" />
              <stop offset="45%" stopColor="#D8C8AA" />
              <stop offset="100%" stopColor="#9A8664" />
            </linearGradient>
            <linearGradient id={gradSecondary} x1="28" y1="42" x2="90" y2="105" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E5D6BA" />
              <stop offset="60%" stopColor="#C2AF8C" />
              <stop offset="100%" stopColor="#8C7856" />
            </linearGradient>
            <linearGradient id={gradHighlight} x1="20" y1="18" x2="96" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </>
        ) : (
          <>
            {/* Brushed metallic silver appearance for dark backgrounds */}
            <linearGradient id={gradPrimary} x1="16" y1="16" x2="104" y2="102" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="32%" stopColor="#E1E3E6" />
              <stop offset="68%" stopColor="#A9AEB5" />
              <stop offset="100%" stopColor="#CFD3D8" />
            </linearGradient>
            <linearGradient id={gradSecondary} x1="30" y1="44" x2="88" y2="106" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DFE2E6" />
              <stop offset="45%" stopColor="#B8BDC4" />
              <stop offset="100%" stopColor="#ECEEF1" />
            </linearGradient>
            <linearGradient id={gradHighlight} x1="18" y1="18" x2="102" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </>
        )}
      </defs>

      {/* Outer upper sweeping F-wing */}
      <path
        d="M16 91L28.5 54C34.2 37.2 44.6 25 65.5 25H104C102.2 35.8 94.8 43.5 82.6 43.5H61.5C53.2 43.5 48.8 47.4 45.8 56.2L37.4 81C33.8 90.4 27.6 93.2 16 93.2V91Z"
        fill={`url(#${gradPrimary})`}
      />
      {/* Subtle aerodynamic specular edge highlight */}
      <path
        d="M29.6 54.4C35.1 38.4 45.1 26.8 65.2 26.8H101.6C100.8 28.4 99.6 30 98 31.3H65.5C46.5 31.3 37.4 41.2 32 56.2L23.5 81.2L20.5 81.2L29.6 54.4Z"
        fill={`url(#${gradHighlight})`}
      />
      {/* Inner sculpted lower stem & mid-bar */}
      <path
        d="M52.5 48.5H93.2C91.2 58.6 84 65.8 72.2 65.8H66.5L56.2 95.8C53.2 103.8 47 107 37.5 107L46.4 80.5C47.8 76.2 48.2 72.4 47 68.5H45.2L52.5 48.5Z"
        fill={`url(#${gradSecondary})`}
      />
      {/* Crisp precision diagonal cut separating mid-bar and lower blade */}
      <path
        d="M46.5 64.5H66.5L65 68.5H45.2L46.5 64.5Z"
        fill={variant === 'light' ? '#F5F3EE' : '#101010'}
        fillOpacity="0.92"
      />
    </svg>
  );

  if (layout === 'monogram') {
    return <span className={`inline-flex items-center justify-center ${className}`}>{emblemSvg}</span>;
  }

  return (
    <span
      className={`inline-flex ${
        layout === 'stacked' ? 'flex-col items-center text-center gap-3' : 'items-center gap-3.5'
      } ${className}`}
    >
      {emblemSvg}
      <span className={`flex flex-col ${layout === 'stacked' ? 'items-center' : 'items-start'}`}>
        <span
          className={`font-serif font-semibold uppercase leading-none ${sizing.wordmark} ${textColor}`}
        >
          FERRADO
        </span>
        {showTagline && (
          <span className={`mt-1.5 font-sans font-medium uppercase ${sizing.tagline} ${taglineColor}`}>
            THE ART OF AUTOMOTIVE EXCELLENCE.
          </span>
        )}
      </span>
    </span>
  );
};
