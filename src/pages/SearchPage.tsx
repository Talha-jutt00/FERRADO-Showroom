import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, X } from 'lucide-react';
import { PageHero } from '../components/common/PageHero';
import { ALL_BRANDS, ALL_CATEGORIES, ALL_FUEL_TYPES, searchVehicles } from '../data/vehicles';
import { VehicleCard } from '../components/vehicles/VehicleCard';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
  }, [searchParams]);

  const results = useMemo(() => searchVehicles(query), [query]);

  const applyQuery = (next: string) => {
    setQuery(next);
    if (next.trim()) setSearchParams({ q: next.trim() });
    else setSearchParams({});
  };

  return (
    <div className="bg-[#F5F3EE] text-[#101010] min-h-screen">
      <PageHero
        eyebrow="Intelligent Collection Index"
        title="Search FERRADO"
        subtitle="Query across marques, chassis models, body categories, and fuel architectures—from 9,000 RPM naturally aspirated icons to 800-volt electric flagships and 4x4 pickups."
      >
        <search>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              applyQuery(query);
            }}
            className="max-w-2xl"
          >
            <label htmlFor="page-search-input" className="visually-hidden">
              Search vehicles by brand, model, category, or fuel type
            </label>
            <div className="flex items-stretch bg-[#202020] border border-[#D8C8AA]/40">
              <div className="relative flex-1 flex items-center">
                <Search className="w-5 h-5 text-[#D8C8AA] ml-4 shrink-0" aria-hidden="true" />
                <input
                  id="page-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => applyQuery(e.target.value)}
                  placeholder="Try Porsche 911 GT3 RS, Ferrari, Electric, Land Cruiser, Hilux..."
                  enterKeyHint="search"
                  className="w-full bg-transparent px-4 py-4 text-base text-[#F5F3EE] placeholder:text-[#929292] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => applyQuery('')}
                    aria-label="Clear search query"
                    className="p-2 mr-2 text-[#929292] hover:text-[#F5F3EE] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="px-6 py-4 bg-[#A51F25] hover:bg-[#8B181E] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
              >
                Search
              </button>
            </div>
          </form>
        </search>
      </PageHero>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        {/* Quick Filter Tags */}
        <div className="mb-10 pb-8 border-b border-[#101010]/12 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#5A5A5A] mr-2">
              Powertrain:
            </span>
            {ALL_FUEL_TYPES.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => applyQuery(f)}
                className="px-3 py-1.5 text-xs border border-[#101010]/15 bg-[#FFFFFF] hover:border-[#101010] cursor-pointer"
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#5A5A5A] mr-2">
              Brands & Categories:
            </span>
            {[...ALL_BRANDS.slice(0, 6), ...ALL_CATEGORIES.slice(0, 4)].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => applyQuery(chip)}
                className="px-3 py-1.5 text-xs border border-[#101010]/15 bg-[#FAF9F5] hover:bg-[#101010] hover:text-[#D8C8AA] transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Results Status */}
        <div role="status" aria-live="polite" className="mb-8 flex items-center justify-between gap-4">
          <p className="text-sm text-[#5A5A5A]">
            {query.trim() ? (
              <>
                Showing <strong className="text-[#101010]">{results.length}</strong>{' '}
                {results.length === 1 ? 'result' : 'results'} for{' '}
                <strong className="text-[#101010]">“{query.trim()}”</strong>
              </>
            ) : (
              <>
                Displaying all <strong className="text-[#101010]">{results.length}</strong> curated
                automobiles
              </>
            )}
          </p>
          {query && (
            <button
              type="button"
              onClick={() => applyQuery('')}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#A51F25] font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear Search</span>
            </button>
          )}
        </div>

        {/* Empty State or Results */}
        {results.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#101010]/12 p-12 text-center">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#101010]">
              No matching vehicles found for “{query.trim()}”
            </h2>
            <p className="mt-3 text-sm text-[#5A5A5A] max-w-lg mx-auto">
              Check your spelling or try searching by brand (Porsche, Ferrari, BMW, Toyota,
              Mercedes-Benz), body style (4x4, Pickup), or fuel type (Electric, Hybrid). Need a
              specific chassis sourced privately?
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => applyQuery('')}
                className="px-6 py-3 bg-[#101010] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
              >
                Show Full Collection
              </button>
              <Link
                to="/services#vehicle-sourcing"
                className="px-6 py-3 border border-[#101010]/25 text-xs font-semibold uppercase tracking-[0.18em] text-[#101010]"
              >
                Request Vehicle Sourcing
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {results.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
