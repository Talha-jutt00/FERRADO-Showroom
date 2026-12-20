import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RefreshCw, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { PageHero } from '../components/common/PageHero';
import { VehicleCard } from '../components/vehicles/VehicleCard';
import {
  ALL_BRANDS,
  ALL_CATEGORIES,
  ALL_FUEL_TYPES,
  VEHICLES,
  type AvailabilityStatus,
  type FuelType,
  type InventoryVerification,
  type VehicleBrand,
  type VehicleCategory,
} from '../data/vehicles';
import { useMarket } from '../context/MarketContext';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'year-desc';

export const ModelsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    market,
    setMarket,
    config,
    exchangeRate,
    rateStatus,
    useReferenceFx,
    setUseReferenceFx,
    refreshExchangeRate,
  } = useMarket();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedBrand, setSelectedBrand] = useState<VehicleBrand | 'All'>(
    (searchParams.get('brand') as VehicleBrand) || 'All'
  );
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory | 'All'>(
    (searchParams.get('category') as VehicleCategory) || 'All'
  );
  const [selectedFuel, setSelectedFuel] = useState<FuelType | 'All'>(
    (searchParams.get('fuel') as FuelType) || 'All'
  );
  const [selectedAvailability, setSelectedAvailability] = useState<AvailabilityStatus | 'All'>('All');
  const [inventoryFilter, setInventoryFilter] = useState<InventoryVerification | 'All'>('All');
  const [priceTier, setPriceTier] = useState<'all' | 'entry' | 'executive' | 'flagship'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    const brandParam = searchParams.get('brand');
    if (brandParam && ALL_BRANDS.includes(brandParam as VehicleBrand)) {
      setSelectedBrand(brandParam as VehicleBrand);
    }
    const fuelParam = searchParams.get('fuel');
    if (fuelParam && ALL_FUEL_TYPES.includes(fuelParam as FuelType)) {
      setSelectedFuel(fuelParam as FuelType);
    }
    const catParam = searchParams.get('category');
    if (catParam && ALL_CATEGORIES.includes(catParam as VehicleCategory)) {
      setSelectedCategory(catParam as VehicleCategory);
    }
  }, [searchParams]);

  const resetAllFilters = () => {
    setQuery('');
    setSelectedBrand('All');
    setSelectedCategory('All');
    setSelectedFuel('All');
    setSelectedAvailability('All');
    setInventoryFilter('All');
    setPriceTier('all');
    setSortBy('featured');
    setSearchParams({});
  };

  const filteredVehicles = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = VEHICLES.filter((v) => {
      if (selectedBrand !== 'All' && v.brand !== selectedBrand) return false;
      if (selectedCategory !== 'All' && v.category !== selectedCategory) return false;
      if (selectedFuel !== 'All' && v.fuelType !== selectedFuel) return false;
      if (selectedAvailability !== 'All' && v.availability !== selectedAvailability) return false;
      if (inventoryFilter !== 'All' && v.inventoryType !== inventoryFilter) return false;

      if (priceTier !== 'all') {
        const val = market === 'PK' ? v.pricePKR : v.priceUSD;
        if (market === 'PK') {
          if (priceTier === 'entry' && val > 70_000_000) return false;
          if (priceTier === 'executive' && (val <= 70_000_000 || val > 140_000_000)) return false;
          if (priceTier === 'flagship' && val <= 140_000_000) return false;
        } else {
          if (priceTier === 'entry' && val > 120_000) return false;
          if (priceTier === 'executive' && (val <= 120_000 || val > 250_000)) return false;
          if (priceTier === 'flagship' && val <= 250_000) return false;
        }
      }

      if (q) {
        const text = `${v.brand} ${v.name} ${v.category} ${v.fuelType} ${v.year} ${v.tagline} ${v.specs.engine}`.toLowerCase();
        if (!text.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) =>
        market === 'PK' ? a.pricePKR - b.pricePKR : a.priceUSD - b.priceUSD
      );
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) =>
        market === 'PK' ? b.pricePKR - a.pricePKR : b.priceUSD - a.priceUSD
      );
    } else if (sortBy === 'year-desc') {
      sorted.sort((a, b) => b.year - a.year);
    } else {
      sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
    }

    return sorted;
  }, [
    query,
    selectedBrand,
    selectedCategory,
    selectedFuel,
    selectedAvailability,
    inventoryFilter,
    priceTier,
    sortBy,
    market,
  ]);

  return (
    <div className="bg-[#F5F3EE] text-[#101010] min-h-screen">
      <PageHero
        eyebrow="The FERRADO Portfolio"
        title="Curated Automotive Collection"
        subtitle="Explore verified showroom vehicles and curated showcase allocations across Porsche, Ferrari, BMW, Mercedes-Benz, Toyota 4x4, Lamborghini, Rolls-Royce, Range Rover, Audi, and Lexus."
        image="https://images.unsplash.com/photo-1786811870319-16bef2f27310?auto=format&fit=crop&w=1600&q=85"
        imageAlt="Porsche 911 GT3 inside dark architectural studio"
      >
        {/* Market & Pricing Basis Bar */}
        <div className="flex flex-wrap items-center gap-4 border border-[#D8C8AA]/25 bg-[#101010]/80 backdrop-blur-sm p-4 max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#D8C8AA]">Market:</span>
            <button
              type="button"
              onClick={() => setMarket('PK')}
              className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] cursor-pointer transition-colors ${
                market === 'PK'
                  ? 'bg-[#D8C8AA] text-[#101010] font-semibold'
                  : 'border border-[#D8C8AA]/30 text-[#F5F3EE]'
              }`}
            >
              Pakistan (PKR)
            </button>
            <button
              type="button"
              onClick={() => setMarket('INTL')}
              className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] cursor-pointer transition-colors ${
                market === 'INTL'
                  ? 'bg-[#D8C8AA] text-[#101010] font-semibold'
                  : 'border border-[#D8C8AA]/30 text-[#F5F3EE]'
              }`}
            >
              International (USD)
            </button>
          </div>

          <div className="flex items-center gap-2 border-l border-[#D8C8AA]/20 pl-4">
            <input
              id="toggle-fx-ref"
              type="checkbox"
              checked={useReferenceFx}
              onChange={(e) => setUseReferenceFx(e.target.checked)}
              className="w-4 h-4 accent-[#D8C8AA]"
            />
            <label htmlFor="toggle-fx-ref" className="text-xs text-[#F5F3EE]/85 cursor-pointer">
              Compare live USD/PKR FX reference
            </label>
            {useReferenceFx && (
              <button
                type="button"
                onClick={() => void refreshExchangeRate()}
                aria-label="Refresh exchange rate"
                className="p-1 text-[#D8C8AA] hover:text-[#F5F3EE] cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${rateStatus === 'loading' ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>

          <p className="w-full text-[11px] text-[#929292] leading-relaxed">
            {useReferenceFx && exchangeRate
              ? `Live Reference FX: 1 USD = ${exchangeRate.pkrPerUsd.toFixed(2)} PKR (${exchangeRate.source}, updated ${exchangeRate.updatedAt}).`
              : useReferenceFx && rateStatus === 'unavailable'
                ? 'Live exchange-rate API unavailable; displaying configured showroom pricing schedule.'
                : config.pricingDisclaimer}
          </p>
        </div>
      </PageHero>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        {/* Filter & Search Bar */}
        <div className="bg-[#FFFFFF] border border-[#101010]/12 p-5 sm:p-7 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#101010]/10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#101010]">
              <SlidersHorizontal className="w-4 h-4 text-[#A51F25]" aria-hidden="true" />
              <span>Filter & Refine ({filteredVehicles.length} Vehicles)</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-[#5A5A5A] hover:text-[#A51F25] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset All</span>
              </button>
            </div>
          </div>

          <search>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
              {/* Keyword Search */}
              <div>
                <label htmlFor="models-search" className="block text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                  Search Model or Keyword
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[#929292] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="models-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="911 GT3, Ferrari, Hilux, EV..."
                    className="w-full min-h-[44px] bg-[#FAF9F5] border border-[#101010]/18 pl-9 pr-3 py-2 text-sm text-[#101010]"
                  />
                </div>
              </div>

              {/* Brand */}
              <div>
                <label htmlFor="filter-brand" className="block text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                  Brand
                </label>
                <select
                  id="filter-brand"
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value as VehicleBrand | 'All')}
                  className="w-full min-h-[44px] bg-[#FAF9F5] border border-[#101010]/18 px-3 py-2 text-sm text-[#101010]"
                >
                  <option value="All">All Marques</option>
                  {ALL_BRANDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div>
                <label htmlFor="filter-category" className="block text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                  Category & Utility
                </label>
                <select
                  id="filter-category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as VehicleCategory | 'All')}
                  className="w-full min-h-[44px] bg-[#FAF9F5] border border-[#101010]/18 px-3 py-2 text-sm text-[#101010]"
                >
                  <option value="All">All Categories</option>
                  {ALL_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div>
                <label htmlFor="filter-sort" className="block text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                  Sort Order
                </label>
                <select
                  id="filter-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full min-h-[44px] bg-[#FAF9F5] border border-[#101010]/18 px-3 py-2 text-sm text-[#101010]"
                >
                  <option value="featured">Curated Featured</option>
                  <option value="price-asc">Price: Low to High ({config.currency})</option>
                  <option value="price-desc">Price: High to Low ({config.currency})</option>
                  <option value="year-desc">Model Year: Newest</option>
                </select>
              </div>
            </div>

            {/* Secondary Row: Fuel, Price Tier, Availability, Provenance */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
              {/* Powertrain Pills */}
              <div>
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                  Powertrain
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(['All', ...ALL_FUEL_TYPES] as const).map((fuel) => (
                    <button
                      key={fuel}
                      type="button"
                      onClick={() => setSelectedFuel(fuel)}
                      className={`px-2.5 py-2 text-[11px] uppercase tracking-[0.12em] border cursor-pointer transition-colors ${
                        selectedFuel === fuel
                          ? 'bg-[#101010] text-[#D8C8AA] border-[#101010]'
                          : 'bg-[#FAF9F5] text-[#101010] border-[#101010]/15 hover:border-[#101010]'
                      }`}
                    >
                      {fuel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Tier */}
              <div>
                <label htmlFor="filter-price-tier" className="block text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                  Price Tier ({config.currency})
                </label>
                <select
                  id="filter-price-tier"
                  value={priceTier}
                  onChange={(e) => setPriceTier(e.target.value as typeof priceTier)}
                  className="w-full min-h-[44px] bg-[#FAF9F5] border border-[#101010]/18 px-3 py-2 text-sm text-[#101010]"
                >
                  <option value="all">All Valuations</option>
                  <option value="entry">
                    {market === 'PK' ? 'Up to PKR 7.0 Crore' : 'Up to USD $120,000'}
                  </option>
                  <option value="executive">
                    {market === 'PK' ? 'PKR 7.0 – 14.0 Crore' : 'USD $120,000 – $250,000'}
                  </option>
                  <option value="flagship">
                    {market === 'PK' ? 'Above PKR 14.0 Crore' : 'Above USD $250,000'}
                  </option>
                </select>
              </div>

              {/* Availability */}
              <div>
                <label htmlFor="filter-availability" className="block text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                  Availability Status
                </label>
                <select
                  id="filter-availability"
                  value={selectedAvailability}
                  onChange={(e) =>
                    setSelectedAvailability(e.target.value as AvailabilityStatus | 'All')
                  }
                  className="w-full min-h-[44px] bg-[#FAF9F5] border border-[#101010]/18 px-3 py-2 text-sm text-[#101010]"
                >
                  <option value="All">All Statuses</option>
                  <option value="Available Now">Available Now</option>
                  <option value="In Transit">In Transit</option>
                  <option value="By Allocation">By Allocation</option>
                </select>
              </div>

              {/* Inventory Distinction */}
              <div>
                <label htmlFor="filter-inventory" className="block text-[11px] uppercase tracking-[0.16em] text-[#5A5A5A] mb-1.5">
                  Inventory Distinction
                </label>
                <select
                  id="filter-inventory"
                  value={inventoryFilter}
                  onChange={(e) =>
                    setInventoryFilter(e.target.value as InventoryVerification | 'All')
                  }
                  className="w-full min-h-[44px] bg-[#FAF9F5] border border-[#101010]/18 px-3 py-2 text-sm text-[#101010]"
                >
                  <option value="All">Verified & Sample Showcase</option>
                  <option value="Verified Showroom">Verified Showroom Only</option>
                  <option value="Curated Sample Showcase">Curated Sample Showcase</option>
                </select>
              </div>
            </div>
          </search>
        </div>

        {/* Notice distinguishing Sample vs Verified Showroom */}
        <div className="mb-8 px-4 py-3 bg-[#FAF9F5] border-l-2 border-[#A51F25] text-xs text-[#5A5A5A] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p>
            <strong className="text-[#101010]">Inventory Transparency:</strong> Vehicles marked{' '}
            <span className="font-semibold text-[#101010]">Verified Showroom</span> represent
            on-floor showcase chassis dossiers, while{' '}
            <span className="font-semibold text-[#101010]">Curated Sample Showcase</span> entries
            illustrate configurable benchmark models available via FERRADO sourcing.
          </p>
        </div>

        {/* Vehicle Grid */}
        {filteredVehicles.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#101010]/12 p-12 text-center">
            <h2 className="font-serif text-2xl text-[#101010]">
              No vehicles match your current filters
            </h2>
            <p className="mt-2 text-sm text-[#5A5A5A] max-w-md mx-auto">
              Broaden your marque, powertrain, or price range, or request bespoke global sourcing
              through our concierge team.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-6 px-6 py-3 bg-[#101010] text-[#F5F3EE] hover:bg-[#A51F25] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredVehicles.map((vehicle, idx) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} priority={idx < 3} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
