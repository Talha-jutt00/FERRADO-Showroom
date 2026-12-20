import React from 'react';
import { useMarket } from '../../context/MarketContext';

interface MarketPriceTagProps {
  pricePKR: number;
  priceUSD: number;
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showBasis?: boolean;
}

export const MarketPriceTag: React.FC<MarketPriceTagProps> = ({
  pricePKR,
  priceUSD,
  variant = 'light',
  size = 'md',
  showBasis = false,
}) => {
  const { formatVehiclePrice } = useMarket();
  const { primary, secondary, basisNote } = formatVehiclePrice(pricePKR, priceUSD);

  const primaryColor = variant === 'dark' ? 'text-[#F5F3EE]' : 'text-[#101010]';
  const secondaryColor = variant === 'dark' ? 'text-[#D8C8AA]' : 'text-[#5A5A5A]';
  const basisColor = variant === 'dark' ? 'text-[#929292]' : 'text-[#5A5A5A]';

  const sizeClass =
    size === 'lg'
      ? 'text-2xl sm:text-3xl font-semibold'
      : size === 'sm'
        ? 'text-base font-semibold'
        : 'text-lg sm:text-xl font-semibold';

  return (
    <div>
      <p className={`font-serif tracking-tight ${sizeClass} ${primaryColor}`}>{primary}</p>
      <p className={`text-[11px] uppercase tracking-[0.14em] mt-0.5 ${secondaryColor}`}>
        {secondary}
      </p>
      {showBasis && (
        <p className={`text-[11px] mt-1.5 leading-snug ${basisColor}`}>{basisNote}</p>
      )}
    </div>
  );
};
