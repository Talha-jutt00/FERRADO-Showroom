import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import type { Vehicle } from '../../data/vehicles';
import { MarketPriceTag } from '../common/MarketPriceTag';

interface VehicleCardProps {
  vehicle: Vehicle;
  theme?: 'light' | 'dark';
  priority?: boolean;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  theme = 'light',
  priority = false,
}) => {
  const isDark = theme === 'dark';

  return (
    <article
      className={`group flex flex-col justify-between border transition-colors duration-300 ${
        isDark
          ? 'bg-[#181818] border-[#D8C8AA]/18 hover:border-[#D8C8AA]/55 text-[#F5F3EE]'
          : 'bg-[#FAF9F5] border-[#101010]/12 hover:border-[#101010]/45 text-[#101010]'
      }`}
    >
      <div>
        {/* Image Frame */}
        <Link
          to={`/models/${vehicle.slug}`}
          className="relative block aspect-[16/10] overflow-hidden bg-[#101010]"
          aria-label={`View details for ${vehicle.year} ${vehicle.brand} ${vehicle.name}`}
        >
          <img
            src={vehicle.images.hero}
            alt={`${vehicle.year} ${vehicle.brand} ${vehicle.name}`}
            width={800}
            height={500}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-[#101010]/20"
          />

          {/* Top Metadata Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] backdrop-blur-sm ${
                vehicle.inventoryType === 'Verified Showroom'
                  ? 'bg-[#101010]/85 text-[#D8C8AA] border border-[#D8C8AA]/40'
                  : 'bg-[#202020]/85 text-[#F5F3EE]/85 border border-[#F5F3EE]/20'
              }`}
            >
              {vehicle.inventoryType === 'Verified Showroom' ? (
                <ShieldCheck className="w-3 h-3 text-[#D8C8AA]" aria-hidden="true" />
              ) : (
                <Sparkles className="w-3 h-3 text-[#929292]" aria-hidden="true" />
              )}
              <span>{vehicle.inventoryType}</span>
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.15em] bg-[#101010]/80 text-[#F5F3EE] border border-[#F5F3EE]/15">
              {vehicle.fuelType === 'Electric' && (
                <Zap className="w-3 h-3 text-[#D8C8AA]" aria-hidden="true" />
              )}
              <span>{vehicle.fuelType}</span>
            </span>
          </div>

          {/* Bottom Availability Strip */}
          <div className="absolute bottom-3 left-3">
            <span
              className={`inline-block px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] ${
                vehicle.availability === 'Available Now'
                  ? 'bg-[#A51F25] text-[#F5F3EE]'
                  : vehicle.availability === 'In Transit'
                    ? 'bg-[#D8C8AA] text-[#101010] font-semibold'
                    : 'bg-[#101010]/85 text-[#D8C8AA] border border-[#D8C8AA]/30'
              }`}
            >
              {vehicle.availability}
            </span>
          </div>
        </Link>

        {/* Body Content */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em]">
            <span className={isDark ? 'text-[#D8C8AA]' : 'text-[#A51F25] font-medium'}>
              {vehicle.brand}
            </span>
            <span className="text-[#929292]">
              {vehicle.year} · {vehicle.category}
            </span>
          </div>

          <h3 className="mt-2 font-serif text-xl sm:text-2xl leading-snug">
            <Link
              to={`/models/${vehicle.slug}`}
              className="hover:underline decoration-[#A51F25] underline-offset-4"
            >
              {vehicle.name}
            </Link>
          </h3>

          <p
            className={`mt-2 text-xs leading-relaxed line-clamp-2 ${
              isDark ? 'text-[#929292]' : 'text-[#5A5A5A]'
            }`}
          >
            {vehicle.tagline}
          </p>

          {/* Compact Technical Highlights */}
          <dl
            className={`mt-4 pt-4 border-t grid grid-cols-3 gap-3 text-xs ${
              isDark ? 'border-[#D8C8AA]/12' : 'border-[#101010]/10'
            }`}
          >
            <div>
              <dt className="text-[10px] uppercase tracking-[0.14em] text-[#929292]">Output</dt>
              <dd className="mt-0.5 font-medium truncate">{vehicle.specs.horsepower}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.14em] text-[#929292]">0–100 km/h</dt>
              <dd className="mt-0.5 font-medium truncate">{vehicle.specs.acceleration}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.14em] text-[#929292]">Mileage</dt>
              <dd className="mt-0.5 font-medium truncate">{vehicle.mileage}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Footer Price + Action */}
      <div
        className={`px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t flex items-end justify-between gap-3 ${
          isDark ? 'border-[#D8C8AA]/12' : 'border-[#101010]/10'
        }`}
      >
        <MarketPriceTag
          pricePKR={vehicle.pricePKR}
          priceUSD={vehicle.priceUSD}
          variant={isDark ? 'dark' : 'light'}
          size="sm"
        />

        <Link
          to={`/models/${vehicle.slug}`}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors shrink-0 ${
            isDark
              ? 'bg-[#D8C8AA] text-[#101010] hover:bg-[#F5F3EE]'
              : 'bg-[#101010] text-[#F5F3EE] hover:bg-[#A51F25]'
          }`}
        >
          <span>View Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};
