import React, { useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Expand,
  MapPin,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { getVehicleBySlug, VEHICLES } from '../data/vehicles';
import { MarketPriceTag } from '../components/common/MarketPriceTag';
import { useMarket } from '../context/MarketContext';
import { VehicleCard } from '../components/vehicles/VehicleCard';

export const VehicleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { market, setMarket, config } = useMarket();

  const vehicle = useMemo(() => (slug ? getVehicleBySlug(slug) : undefined), [slug]);
  const [galleryTab, setGalleryTab] = useState<'exterior' | 'interior'>('exterior');
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  if (!vehicle) {
    return (
      <section className="min-h-[75vh] bg-[#F5F3EE] pt-36 pb-20 px-4 text-center flex flex-col items-center justify-center">
        <p className="text-[11px] uppercase tracking-[0.25em] text-[#A51F25] font-semibold">
          Vehicle Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl text-[#101010]">
          This Dossier Is Unavailable
        </h1>
        <p className="mt-3 text-sm text-[#5A5A5A] max-w-md">
          The requested automobile slug could not be located in the current FERRADO catalog.
        </p>
        <Link
          to="/models"
          className="mt-7 inline-flex items-center gap-2 px-6 py-3.5 bg-[#101010] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#A51F25] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Collection</span>
        </Link>
      </section>
    );
  }

  const photos =
    galleryTab === 'exterior'
      ? vehicle.images.exterior
      : vehicle.images.interior.length > 0
        ? vehicle.images.interior
        : vehicle.images.exterior;
  const activePhoto = photos[activePhotoIndex] ?? vehicle.images.hero;

  const related = VEHICLES.filter(
    (v) => v.id !== vehicle.id && (v.brand === vehicle.brand || v.category === vehicle.category)
  ).slice(0, 3);

  const specRows: Array<[string, string]> = [
    ['Brand', vehicle.brand],
    ['Model Year', String(vehicle.year)],
    ['Category', vehicle.category],
    ['Engine / Powertrain', vehicle.specs.engine],
    ['Maximum Output', vehicle.specs.horsepower],
    ['Peak Torque', vehicle.specs.torque],
    ['0–100 km/h', vehicle.specs.acceleration],
    ['Top Speed', vehicle.specs.topSpeed],
    ['Transmission', vehicle.specs.transmission],
    ['Drivetrain', vehicle.specs.drivetrain],
    ['Fuel Type', vehicle.fuelType],
    ['Mileage', vehicle.mileage],
    ['Seating Configuration', vehicle.specs.seating],
    ['Exterior Finish', vehicle.specs.exteriorColor],
    ['Interior Trim', vehicle.specs.interiorColor],
    ['Showroom Location', vehicle.locationLabel],
  ];

  return (
    <div className="bg-[#F5F3EE] text-[#101010] pt-24 pb-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="py-5 border-b border-[#101010]/10 mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#5A5A5A]">
            <li>
              <Link to="/" className="hover:text-[#101010]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/models" className="hover:text-[#101010]">
                Collection
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to={`/models?brand=${encodeURIComponent(vehicle.brand)}`} className="hover:text-[#101010]">
                {vehicle.brand}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[#101010] font-semibold" aria-current="page">
              {vehicle.name}
            </li>
          </ol>
        </nav>

        {/* Main Split Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Cols: Exterior / Interior Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div role="tablist" aria-label="Gallery view" className="inline-flex border border-[#101010]/20 bg-[#FFFFFF]">
                <button
                  type="button"
                  role="tab"
                  aria-selected={galleryTab === 'exterior'}
                  onClick={() => {
                    setGalleryTab('exterior');
                    setActivePhotoIndex(0);
                  }}
                  className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                    galleryTab === 'exterior'
                      ? 'bg-[#101010] text-[#D8C8AA]'
                      : 'text-[#5A5A5A] hover:text-[#101010]'
                  }`}
                >
                  Exterior ({vehicle.images.exterior.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={galleryTab === 'interior'}
                  onClick={() => {
                    setGalleryTab('interior');
                    setActivePhotoIndex(0);
                  }}
                  className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                    galleryTab === 'interior'
                      ? 'bg-[#101010] text-[#D8C8AA]'
                      : 'text-[#5A5A5A] hover:text-[#101010]'
                  }`}
                >
                  Interior ({vehicle.images.interior.length})
                </button>
              </div>

              <button
                type="button"
                onClick={() => lightboxRef.current?.showModal()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] uppercase tracking-[0.16em] border border-[#101010]/20 bg-[#FFFFFF] hover:border-[#101010] cursor-pointer"
              >
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Full View</span>
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-[#101010] overflow-hidden border border-[#101010]/15">
              <img
                src={activePhoto}
                alt={`${vehicle.year} ${vehicle.brand} ${vehicle.name} — ${galleryTab} view ${activePhotoIndex + 1}`}
                width={1600}
                height={1000}
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Strip */}
            {photos.length > 1 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {photos.map((photoUrl, idx) => (
                  <button
                    key={`${galleryTab}-${idx}`}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={`View ${galleryTab} photograph ${idx + 1}`}
                    className={`aspect-[16/10] overflow-hidden border-2 cursor-pointer transition-opacity ${
                      idx === activePhotoIndex
                        ? 'border-[#A51F25] opacity-100'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photoUrl}
                      alt=""
                      width={400}
                      height={250}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Description & Highlights */}
            <div className="bg-[#FFFFFF] border border-[#101010]/12 p-6 sm:p-8 mt-6">
              <h2 className="font-serif text-2xl text-[#101010]">Editorial Overview</h2>
              <p className="mt-3 text-sm sm:text-base text-[#202020]/85 leading-relaxed">
                {vehicle.description}
              </p>

              <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#A51F25]">
                Key Specification Highlights
              </h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {vehicle.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-[#202020]">
                    <Check className="w-4 h-4 text-[#A51F25] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right 5 Cols: Valuation, Provenance & Spec Dossier */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#101010] text-[#F5F3EE] p-6 sm:p-8 border border-[#D8C8AA]/25">
              {/* Provenance Verification Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#D8C8AA]/15">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                    vehicle.inventoryType === 'Verified Showroom'
                      ? 'bg-[#D8C8AA] text-[#101010]'
                      : 'bg-[#202020] text-[#D8C8AA] border border-[#D8C8AA]/30'
                  }`}
                >
                  {vehicle.inventoryType === 'Verified Showroom' ? (
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{vehicle.inventoryType}</span>
                </span>

                <span className="text-[11px] uppercase tracking-[0.18em] text-[#D8C8AA]">
                  {vehicle.availability}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-xs uppercase tracking-[0.24em] text-[#D8C8AA]">
                  {vehicle.brand} · {vehicle.year}
                </p>
                <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl text-[#F5F3EE] leading-tight">
                  {vehicle.name}
                </h1>
                <p className="mt-2 text-sm text-[#929292] leading-relaxed">{vehicle.tagline}</p>
              </div>

              {/* Price + Inline Currency Toggle */}
              <div className="mt-6 pt-6 border-t border-[#D8C8AA]/15">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                    {config.label} Valuation
                  </span>
                  <div className="inline-flex border border-[#D8C8AA]/25">
                    <button
                      type="button"
                      onClick={() => setMarket('PK')}
                      className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] cursor-pointer ${
                        market === 'PK' ? 'bg-[#D8C8AA] text-[#101010] font-semibold' : 'text-[#F5F3EE]'
                      }`}
                    >
                      PKR
                    </button>
                    <button
                      type="button"
                      onClick={() => setMarket('INTL')}
                      className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] cursor-pointer ${
                        market === 'INTL' ? 'bg-[#D8C8AA] text-[#101010] font-semibold' : 'text-[#F5F3EE]'
                      }`}
                    >
                      USD
                    </button>
                  </div>
                </div>

                <MarketPriceTag
                  pricePKR={vehicle.pricePKR}
                  priceUSD={vehicle.priceUSD}
                  variant="dark"
                  size="lg"
                  showBasis
                />

                <p className="mt-3 text-[11px] text-[#929292] leading-relaxed">
                  {vehicle.inventoryType === 'Verified Showroom'
                    ? 'Verified Showroom dossier: physical telemetry & inspection file on record.'
                    : 'Curated Sample Showcase: illustrative specification & configured valuation for private sourcing inquiries.'}
                </p>
              </div>

              {/* Primary CTAs */}
              <div className="mt-7 space-y-3">
                <Link
                  to={`/purchase?vehicle=${vehicle.slug}`}
                  className="w-full py-4 px-5 bg-[#A51F25] hover:bg-[#8B181E] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Inquire About This Vehicle</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/services?service=vehicle-inspection"
                    className="py-3 px-3 border border-[#D8C8AA]/30 hover:border-[#D8C8AA] text-[#D8C8AA] text-[11px] font-medium uppercase tracking-[0.14em] text-center transition-colors"
                  >
                    Book Inspection
                  </Link>
                  <Link
                    to="/dealers"
                    className="py-3 px-3 border border-[#D8C8AA]/30 hover:border-[#D8C8AA] text-[#D8C8AA] text-[11px] font-medium uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Showrooms</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Electric Specifications (When Applicable) */}
            {vehicle.specs.electric && (
              <div className="bg-[#202020] text-[#F5F3EE] p-6 border border-[#D8C8AA]/20">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D8C8AA] mb-4">
                  <Zap className="w-4 h-4 text-[#A51F25]" aria-hidden="true" />
                  <span>Electric Battery & Charging</span>
                </div>
                <dl className="divide-y divide-[#D8C8AA]/12 text-xs">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#929292]">Battery Capacity</dt>
                    <dd className="text-right font-medium">{vehicle.specs.electric.batteryCapacity}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#929292]">WLTP Driving Range</dt>
                    <dd className="text-right font-medium">{vehicle.specs.electric.rangeWLTP}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#929292]">DC Fast Charging</dt>
                    <dd className="text-right font-medium">{vehicle.specs.electric.dcFastCharging}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#929292]">AC Home Charging</dt>
                    <dd className="text-right font-medium">{vehicle.specs.electric.acHomeCharging}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#929292]">Architecture</dt>
                    <dd className="text-right font-medium">{vehicle.specs.electric.architecture}</dd>
                  </div>
                </dl>
              </div>
            )}

            {/* Complete Semantic Specifications Table */}
            <div className="bg-[#FFFFFF] border border-[#101010]/12 p-6">
              <h2 className="font-serif text-xl text-[#101010] mb-4">Technical Specifications</h2>
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <caption className="visually-hidden">
                  Technical specifications for {vehicle.year} {vehicle.brand} {vehicle.name}
                </caption>
                <tbody className="divide-y divide-[#101010]/10">
                  {specRows.map(([label, val]) => (
                    <tr key={label}>
                      <th scope="row" className="py-2.5 pr-4 font-medium text-[#5A5A5A] w-2/5">
                        {label}
                      </th>
                      <td className="py-2.5 text-[#101010] font-medium text-right">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Related Marquees */}
        {related.length > 0 && (
          <section className="mt-20 pt-14 border-t border-[#101010]/12">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#A51F25] font-semibold">
                  Continue Exploring
                </p>
                <h2 className="mt-1 font-serif text-3xl text-[#101010]">Comparable Automobiles</h2>
              </div>
              <Link
                to="/models"
                className="text-xs uppercase tracking-[0.18em] text-[#101010] hover:text-[#A51F25] font-semibold"
              >
                All Models →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <VehicleCard key={item.id} vehicle={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Native <dialog> Fullscreen Photo Lightbox */}
      <dialog
        ref={lightboxRef}
        aria-label={`${vehicle.brand} ${vehicle.name} full-screen photograph`}
        onClick={(e) => {
          const r = lightboxRef.current?.getBoundingClientRect();
          if (
            r &&
            (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
          ) {
            lightboxRef.current?.close();
          }
        }}
        className="m-auto w-[min(92vw,72rem)] bg-[#101010] text-[#F5F3EE] border border-[#D8C8AA]/30 p-4 sm:p-6 backdrop:bg-[#101010]/90"
      >
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D8C8AA]">
            {vehicle.year} {vehicle.brand} {vehicle.name} · {galleryTab}
          </p>
          <button
            type="button"
            autoFocus
            onClick={() => lightboxRef.current?.close()}
            aria-label="Close full-screen photograph"
            className="p-2 text-[#F5F3EE] hover:text-[#D8C8AA] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <img
          src={activePhoto}
          alt={`${vehicle.brand} ${vehicle.name} enlarged photograph`}
          className="w-full max-h-[78vh] object-contain bg-[#101010]"
        />
      </dialog>
    </div>
  );
};
