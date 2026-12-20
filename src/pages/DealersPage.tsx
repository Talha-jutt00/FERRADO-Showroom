import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Clock, ExternalLink, Info, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { PageHero } from '../components/common/PageHero';
import { DEALER_LOCATIONS, type DealerLocation } from '../data/dealers';
import { useMarket } from '../context/MarketContext';

export const DealersPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { market } = useMarket();

  const initialRegion = (searchParams.get('market') as 'PK' | 'INTL' | 'ALL') || 'ALL';
  const [regionFilter, setRegionFilter] = useState<'ALL' | 'PK' | 'INTL'>(initialRegion);

  const visibleLocations = useMemo(() => {
    if (regionFilter === 'ALL') return DEALER_LOCATIONS;
    return DEALER_LOCATIONS.filter((d) => d.market === regionFilter);
  }, [regionFilter]);

  const defaultSelected = useMemo(
    () =>
      visibleLocations.find((d) => d.market === market) ??
      visibleLocations[0] ??
      DEALER_LOCATIONS[0],
    [visibleLocations, market]
  );

  const [selectedDealer, setSelectedDealer] = useState<DealerLocation>(defaultSelected);

  const mapEmbedUrl = `https://maps.google.com/maps?q=${selectedDealer.coordinates.lat},${selectedDealer.coordinates.lng}&z=13&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${selectedDealer.coordinates.lat},${selectedDealer.coordinates.lng}`;

  return (
    <div className="bg-[#F5F3EE] text-[#101010] min-h-screen">
      <PageHero
        eyebrow="Global Showroom Directory"
        title="Find a FERRADO Dealer"
        subtitle="Configure private viewings across Pakistan’s flagship cities or coordinate directly with our international allocation desks."
        image="https://images.unsplash.com/photo-1709473559904-78a8048a2371?auto=format&fit=crop&w=1600&q=85"
        imageAlt="Mercedes-AMG G-Class parked outside minimalist architectural facade"
      />

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        {/* Explicit Placeholder Information Notice */}
        <div className="mb-10 p-4 sm:p-5 bg-[#FFFFFF] border-l-2 border-[#A51F25] border border-[#101010]/12 flex items-start gap-3 text-xs sm:text-sm text-[#202020]">
          <Info className="w-5 h-5 text-[#A51F25] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Showroom Placeholder Notice:</strong> All street addresses, telephone lines, and
            regional desk emails below are structured placeholders for pre-launch demonstration and
            map integration testing—no fabricated corporate phone numbers or unverified physical
            premises are claimed.
          </p>
        </div>

        {/* Region Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'ALL', label: `All Locations (${DEALER_LOCATIONS.length})` },
                { id: 'PK', label: 'Pakistan Showrooms' },
                { id: 'INTL', label: 'International Desks' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setRegionFilter(tab.id);
                  const nextList =
                    tab.id === 'ALL'
                      ? DEALER_LOCATIONS
                      : DEALER_LOCATIONS.filter((d) => d.market === tab.id);
                  if (nextList.length > 0) setSelectedDealer(nextList[0]);
                }}
                className={`px-4 py-2.5 text-xs uppercase tracking-[0.16em] border cursor-pointer transition-colors ${
                  regionFilter === tab.id
                    ? 'bg-[#101010] text-[#D8C8AA] border-[#101010] font-semibold'
                    : 'bg-[#FFFFFF] text-[#101010] border-[#101010]/15 hover:border-[#101010]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Location Directory Cards */}
          <div className="lg:col-span-6 space-y-4">
            {visibleLocations.map((loc) => {
              const isSelected = loc.id === selectedDealer.id;
              return (
                <article
                  key={loc.id}
                  className={`p-6 border transition-colors ${
                    isSelected
                      ? 'bg-[#101010] text-[#F5F3EE] border-[#101010]'
                      : 'bg-[#FFFFFF] text-[#101010] border-[#101010]/15 hover:border-[#101010]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                          isSelected ? 'text-[#D8C8AA]' : 'text-[#A51F25]'
                        }`}
                      >
                        {loc.country} · {loc.tier}
                      </span>
                      <h2 className="mt-1 font-serif text-xl sm:text-2xl">{loc.name}</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedDealer(loc)}
                      className={`px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] border shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#D8C8AA] text-[#101010] border-[#D8C8AA] font-semibold'
                          : 'border-[#101010]/25 hover:border-[#101010]'
                      }`}
                    >
                      {isSelected ? 'Viewing Map' : 'Select on Map'}
                    </button>
                  </div>

                  <dl className="mt-4 space-y-2 text-xs">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#D8C8AA]" aria-hidden="true" />
                      <dd className={isSelected ? 'text-[#F5F3EE]/85' : 'text-[#202020]'}>
                        {loc.addressPlaceholder}
                      </dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 shrink-0 text-[#D8C8AA]" aria-hidden="true" />
                      <dd className={isSelected ? 'text-[#F5F3EE]/85' : 'text-[#202020]'}>
                        {loc.phonePlaceholder}
                      </dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 shrink-0 text-[#D8C8AA]" aria-hidden="true" />
                      <dd className={isSelected ? 'text-[#F5F3EE]/85' : 'text-[#202020]'}>
                        {loc.emailPlaceholder}
                      </dd>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 shrink-0 mt-0.5 text-[#D8C8AA]" aria-hidden="true" />
                      <dd className={isSelected ? 'text-[#929292]' : 'text-[#5A5A5A]'}>
                        Mon–Fri: {loc.hours.weekdays} · Sat: {loc.hours.saturday} · Sun: {loc.hours.sunday}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 pt-4 border-t border-current/15 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {loc.servicesOffered.map((s) => (
                        <span
                          key={s}
                          className={`px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] border ${
                            isSelected
                              ? 'border-[#D8C8AA]/25 text-[#D8C8AA]'
                              : 'border-[#101010]/15 text-[#5A5A5A]'
                          }`}
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${loc.coordinates.lat},${loc.coordinates.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                        isSelected ? 'text-[#D8C8AA] hover:text-[#F5F3EE]' : 'text-[#A51F25]'
                      }`}
                    >
                      <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Sticky Google Maps Integration & Active Lounge Details */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 bg-[#FFFFFF] border border-[#101010]/15 overflow-hidden">
            <div className="p-5 sm:p-6 bg-[#101010] text-[#F5F3EE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8C8AA]">
                  Active Map Coordinate Preview
                </p>
                <h2 className="mt-1 font-serif text-xl sm:text-2xl">{selectedDealer.name}</h2>
              </div>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#A51F25] hover:bg-[#8B181E] text-[#F5F3EE] text-[11px] font-semibold uppercase tracking-[0.16em] shrink-0 transition-colors"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="aspect-[4/3] w-full bg-[#202020]">
              <iframe
                title={`Google Maps location preview for ${selectedDealer.name}`}
                src={mapEmbedUrl}
                width={800}
                height={600}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>

            <div className="p-6 space-y-3 text-xs sm:text-sm text-[#5A5A5A]">
              <p className="text-[#101010] font-medium">{selectedDealer.addressPlaceholder}</p>
              <p>{selectedDealer.isPlaceholderNotice}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="px-4 py-2.5 bg-[#101010] text-[#F5F3EE] hover:bg-[#A51F25] text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  Book Private Appointment
                </Link>
                <Link
                  to="/purchase"
                  className="px-4 py-2.5 border border-[#101010]/25 hover:border-[#101010] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#101010] transition-colors"
                >
                  Vehicle Inquiry
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
