import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Globe2,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { VEHICLES } from '../data/vehicles';
import { VehicleCard } from '../components/vehicles/VehicleCard';
import { useMarket } from '../context/MarketContext';
import { MarketPriceTag } from '../components/common/MarketPriceTag';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onReplayIntro: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onReplayIntro }) => {
  const prefersReducedMotion = useReducedMotion();
  const { market, setMarket } = useMarket();

  const videoRef = useRef<HTMLVideoElement>(null);
  const pageScopeRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [videoPlaying, setVideoPlaying] = useState<boolean>(true);
  const [videoFailed, setVideoFailed] = useState<boolean>(false);

  const heroFlagship = useMemo(
    () => VEHICLES.find((v) => v.isHeroFlagship) ?? VEHICLES[0],
    []
  );
  const featuredVehicles = useMemo(
    () => VEHICLES.filter((v) => v.isFeatured),
    []
  );
  const electricFlagships = useMemo(
    () => VEHICLES.filter((v) => v.fuelType === 'Electric').slice(0, 3),
    []
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Respect prefers-reduced-motion and mobile bandwidth optimization for background hero video
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (prefersReducedMotion || isMobileViewport) {
      vid.pause();
      setVideoPlaying(false);
    } else if (videoPlaying) {
      vid.play().catch(() => setVideoPlaying(false));
    }
  }, [prefersReducedMotion, isMobileViewport]);

  // GSAP ScrollTrigger editorial animations
  useEffect(() => {
    if (prefersReducedMotion || !pageScopeRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.gsap-parallax').forEach((el) => {
        gsap.to(el, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      });
    }, pageScopeRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const toggleVideoPlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setVideoPlaying(true)).catch(() => setVideoFailed(true));
    } else {
      vid.pause();
      setVideoPlaying(false);
    }
  };

  const scrollHorizontalShowcase = (dir: 'prev' | 'next') => {
    const track = horizontalTrackRef.current;
    if (!track) return;
    const step = Math.min(440, track.clientWidth * 0.8);
    track.scrollBy({
      left: dir === 'next' ? step : -step,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const shouldRenderVideoElement = !isMobileViewport && !videoFailed;

  return (
    <div ref={pageScopeRef}>
      {/* =====================================================================
          HERO: PORSCHE 911 GT3 RS CINEMATIC FULL-SCREEN SHOWCASE
      ===================================================================== */}
      <section
        aria-label="FERRADO Flagship Hero"
        className="relative min-h-[92vh] sm:min-h-screen w-full bg-[#101010] text-[#F5F3EE] overflow-hidden flex items-end"
      >
        {/* Background Video (Desktop) / High-Res Poster (Mobile & Reduced Motion Fallback) */}
        <div className="absolute inset-0">
          {shouldRenderVideoElement ? (
            <video
              ref={videoRef}
              width={1920}
              height={1080}
              poster="/images/porsche-gt3-poster.webp"
              autoPlay={!prefersReducedMotion}
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover scale-[1.01]"
            >
              <source src="/videos/porsche-gt3-hero.mp4" type="video/mp4" />
            </video>
          ) : (
            <img
              src={heroFlagship.images.hero}
              alt="Porsche 911 GT3 RS Flagship Showcase"
              width={1600}
              height={900}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          )}

          {/* Balanced editorial dark scrim keeping the GT3 RS dominant in upper frame */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/35 to-[#101010]/55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#101010]/85 via-[#101010]/25 to-transparent"
          />
        </div>

        {/* Hero Overlay Content */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-28 pb-14 sm:pb-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-10 bg-[#A51F25]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D8C8AA]">
                  Featured Flagship · Porsche 911 GT3 RS
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-normal tracking-tight leading-[1.03] uppercase text-[#F5F3EE]">
                ENGINEERED TO MOVE YOU.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#F5F3EE]/85 leading-relaxed max-w-xl">
                Discover a world where performance meets perfection.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/models"
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#A51F25] hover:bg-[#8B181E] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  <span>EXPLORE COLLECTION</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/experience"
                  className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#D8C8AA]/55 hover:border-[#F5F3EE] bg-[#101010]/55 hover:bg-[#101010]/85 text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  <span>DISCOVER MORE</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D8C8AA]" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            {/* Right: Hero Flagship Valuation & Film Controls */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4">
              <div className="border border-[#D8C8AA]/25 bg-[#101010]/75 backdrop-blur-md px-5 py-4 min-w-[250px]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8C8AA] mb-1">
                  2025 · 4.0L Flat-6 · 525 PS
                </p>
                <MarketPriceTag
                  pricePKR={heroFlagship.pricePKR}
                  priceUSD={heroFlagship.priceUSD}
                  variant="dark"
                  size="sm"
                />
                <Link
                  to={`/models/${heroFlagship.slug}`}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#D8C8AA] hover:text-[#F5F3EE]"
                >
                  <span>Inspect 911 GT3 RS Dossier</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex items-center gap-2">
                {shouldRenderVideoElement && (
                  <button
                    type="button"
                    onClick={toggleVideoPlayback}
                    aria-label={videoPlaying ? 'Pause background film' : 'Play background film'}
                    className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#D8C8AA]/30 bg-[#101010]/70 hover:border-[#D8C8AA] text-[10px] uppercase tracking-[0.18em] text-[#F5F3EE] cursor-pointer"
                  >
                    {videoPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-[#D8C8AA]" aria-hidden="true" />
                        <span>Pause Film</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-[#D8C8AA]" aria-hidden="true" />
                        <span>Play Film</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#D8C8AA]/30 bg-[#101010]/70 hover:border-[#D8C8AA] text-[10px] uppercase tracking-[0.18em] text-[#D8C8AA] hover:text-[#F5F3EE] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Intro</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#929292]">
            <ChevronDown className="w-4 h-4 text-[#D8C8AA]" aria-hidden="true" />
            <span>Scroll to enter the FERRADO gallery</span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          EDITORIAL SECTION 1: LUXURY HYBRID IDENTITY (WARM IVORY)
      ===================================================================== */}
      <section className="bg-[#F5F3EE] text-[#101010] py-20 sm:py-28 border-b border-[#101010]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start gsap-reveal">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-8 bg-[#A51F25]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A51F25]">
                  THE ART OF AUTOMOTIVE EXCELLENCE
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1] text-[#101010]">
                One Curated Atelier. Two Global Markets.
              </h2>
            </div>

            <div className="lg:col-span-7 lg:pl-8 space-y-6">
              <p className="text-base sm:text-lg text-[#202020]/85 leading-relaxed">
                FERRADO bridges track-bred European engineering, bespoke British coachbuilding, and
                proven overland 4x4 authority—serving discerning private collectors across Lahore,
                Islamabad, and Karachi alongside international clients in Dubai, Geneva, and London.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#101010]/12">
                <div>
                  <p className="font-serif text-3xl text-[#101010]">10 Marques</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#5A5A5A]">
                    Porsche to Rolls-Royce
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#101010]">PKR & USD</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#5A5A5A]">
                    Dual-Market Valuations
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#101010]">220-Point</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#5A5A5A]">
                    Telemetry Provenance Audit
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          HORIZONTAL SHOWCASE: CURATED MARQUEES (CHARCOAL CINEMATIC)
      ===================================================================== */}
      <section
        aria-label="Featured Collection Showcase"
        className="bg-[#202020] text-[#F5F3EE] py-20 sm:py-28 border-b border-[#D8C8AA]/15"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 gsap-reveal">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D8C8AA] mb-3">
                Private Vault Highlights
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#F5F3EE]">
                Signature Collection
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollHorizontalShowcase('prev')}
                aria-label="Previous showcase vehicles"
                className="p-3 border border-[#D8C8AA]/30 text-[#D8C8AA] hover:bg-[#D8C8AA] hover:text-[#101010] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollHorizontalShowcase('next')}
                aria-label="Next showcase vehicles"
                className="p-3 border border-[#D8C8AA]/30 text-[#D8C8AA] hover:bg-[#D8C8AA] hover:text-[#101010] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to="/models"
                className="ml-2 inline-flex items-center gap-2 px-5 py-3 border border-[#D8C8AA] text-xs font-semibold uppercase tracking-[0.18em] text-[#D8C8AA] hover:bg-[#D8C8AA] hover:text-[#101010] transition-colors"
              >
                <span>View All {VEHICLES.length}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            ref={horizontalTrackRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 no-scrollbar"
          >
            {featuredVehicles.map((vehicle, index) => (
              <div
                key={vehicle.id}
                className="snap-start shrink-0 w-[85vw] sm:w-[390px] lg:w-[410px]"
              >
                <VehicleCard vehicle={vehicle} theme="dark" priority={index < 2} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SPOTLIGHT TELEMETRY: PORSCHE 911 GT3 RS (WARM IVORY EDITORIAL)
      ===================================================================== */}
      <section className="bg-[#FFFFFF] text-[#101010] py-20 sm:py-28 border-b border-[#101010]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 overflow-hidden bg-[#101010]">
              <img
                src={heroFlagship.images.exterior[1] ?? heroFlagship.images.hero}
                alt="Porsche 911 GT3 RS Weissach aerodynamic silhouette"
                width={1400}
                height={875}
                loading="lazy"
                className="gsap-parallax w-full aspect-[16/10] object-cover scale-105"
              />
            </div>

            <div className="lg:col-span-5 gsap-reveal">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A51F25] mb-3">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Verified Showroom Centerpiece</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#101010] leading-tight">
                Porsche 911 GT3 RS
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5A5A5A] leading-relaxed">
                {heroFlagship.description}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 py-6 border-y border-[#101010]/12">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-[#929292]">Redline</dt>
                  <dd className="mt-1 font-serif text-2xl text-[#101010]">9,000 RPM</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-[#929292]">Peak Output</dt>
                  <dd className="mt-1 font-serif text-2xl text-[#101010]">525 PS</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-[#929292]">0–100 km/h</dt>
                  <dd className="mt-1 font-serif text-2xl text-[#101010]">3.2 Seconds</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.2em] text-[#929292]">Peak Downforce</dt>
                  <dd className="mt-1 font-serif text-2xl text-[#101010]">860 kg</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={`/models/${heroFlagship.slug}`}
                  className="px-6 py-3.5 bg-[#101010] hover:bg-[#A51F25] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  Explore Full Dossier
                </Link>
                <Link
                  to={`/purchase?vehicle=${heroFlagship.slug}`}
                  className="px-6 py-3.5 border border-[#101010]/30 hover:border-[#101010] text-xs font-semibold uppercase tracking-[0.18em] text-[#101010] transition-colors"
                >
                  Submit Purchase Inquiry
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          ELECTRIC MOBILITY PREVIEW (DEEP BLACK)
      ===================================================================== */}
      <section className="bg-[#101010] text-[#F5F3EE] py-20 sm:py-28 border-b border-[#D8C8AA]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 gsap-reveal">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D8C8AA] mb-3">
                <Zap className="w-4 h-4 text-[#A51F25]" aria-hidden="true" />
                <span>Zero-Emission Grand Touring</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#F5F3EE]">
                Electric Architecture
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#929292] leading-relaxed">
                From the 800-volt Porsche Taycan Turbo S to the bespoke Rolls-Royce Spectre and
                Mercedes-Benz EQS 580—experience whisper-quiet instant torque with dedicated
                charging advisory for Pakistan and international residences.
              </p>
            </div>
            <Link
              to="/electric"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D8C8AA] hover:bg-[#F5F3EE] text-[#101010] text-xs font-semibold uppercase tracking-[0.18em] transition-colors shrink-0"
            >
              <span>Discover Electric Fleet</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {electricFlagships.map((ev) => (
              <VehicleCard key={ev.id} vehicle={ev} theme="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          PAKISTAN & INTERNATIONAL MARKET DUAL-EXPERIENCE (WARM IVORY)
      ===================================================================== */}
      <section className="bg-[#F5F3EE] text-[#101010] py-20 sm:py-28 border-b border-[#101010]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-12 gsap-reveal">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A51F25] mb-3">
              <Globe2 className="w-4 h-4" aria-hidden="true" />
              <span>Tailored Regional Operations</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#101010]">
              Select Your Showroom Market
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5A5A5A]">
              Active Market:{' '}
              <strong className="text-[#101010]">
                {market === 'PK' ? 'Pakistan (PKR Pricing)' : 'International (USD Pricing)'}
              </strong>
              . Switch markets anytime to preview configured valuations and region-specific inquiry
              channels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              className={`p-8 sm:p-10 border transition-colors ${
                market === 'PK'
                  ? 'bg-[#FFFFFF] border-[#101010] shadow-sm'
                  : 'bg-[#FAF9F5] border-[#101010]/15'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A51F25]">
                  Domestic Market · PKR
                </span>
                {market === 'PK' && (
                  <span className="px-2.5 py-1 bg-[#101010] text-[#D8C8AA] text-[10px] uppercase tracking-[0.16em]">
                    Active
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-serif text-2xl sm:text-3xl">Pakistan Flagship Network</h3>
              <p className="mt-3 text-sm text-[#5A5A5A] leading-relaxed">
                Configured PKR pricing with Crore/Lac clarity, 4x4 & executive fleet expertise
                (Land Cruiser 300, Prado, Fortuner, Hilux Revo), Shariah-compliant Ijarah &
                conventional bank introductions, and `+92` concierge support.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMarket('PK')}
                  className="px-5 py-3 bg-[#101010] text-[#F5F3EE] hover:bg-[#A51F25] text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  {market === 'PK' ? 'Pakistan Market Active' : 'Switch to Pakistan (PKR)'}
                </button>
                <Link
                  to="/dealers?market=PK"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#101010] hover:text-[#A51F25]"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pakistan Lounges</span>
                </Link>
              </div>
            </div>

            <div
              className={`p-8 sm:p-10 border transition-colors ${
                market === 'INTL'
                  ? 'bg-[#FFFFFF] border-[#101010] shadow-sm'
                  : 'bg-[#FAF9F5] border-[#101010]/15'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A51F25]">
                  Global Desk · USD
                </span>
                {market === 'INTL' && (
                  <span className="px-2.5 py-1 bg-[#101010] text-[#D8C8AA] text-[10px] uppercase tracking-[0.16em]">
                    Active
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-serif text-2xl sm:text-3xl">International Concierge</h3>
              <p className="mt-3 text-sm text-[#5A5A5A] leading-relaxed">
                Configured USD showroom valuations with optional reference FX comparison, country-level
                sourcing across UAE, UK, Switzerland, and Europe, and pre-contract logistics &
                shipping availability consultations.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMarket('INTL')}
                  className="px-5 py-3 bg-[#101010] text-[#F5F3EE] hover:bg-[#A51F25] text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  {market === 'INTL'
                    ? 'International Market Active'
                    : 'Switch to International (USD)'}
                </button>
                <Link
                  to="/dealers?market=INTL"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#101010] hover:text-[#A51F25]"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Global Desks</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SERVICES & EXPERIENCE CALLOUT (CHARCOAL)
      ===================================================================== */}
      <section className="bg-[#202020] text-[#F5F3EE] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 gsap-reveal">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D8C8AA] mb-3">
              Bespoke Ownership Lifecycle
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#F5F3EE] leading-tight">
              Seven Pillars of FERRADO Stewardship
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#929292] leading-relaxed max-w-xl">
              From 220-point forensic telemetry audits and private global sourcing to trade-in
              appraisals, Shariah or conventional financing introductions, and enclosed after-sales
              care.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {[
                'Vehicle Inspection',
                'Vehicle Sourcing',
                'Trade-In Assistance',
                'Financing Inquiry',
                'Maintenance Consultation',
                'After-Sales Support',
              ].map((serviceName) => (
                <div
                  key={serviceName}
                  className="border border-[#D8C8AA]/20 bg-[#181818] px-4 py-3 text-[#F5F3EE]/90 flex items-center justify-between"
                >
                  <span>{serviceName}</span>
                  <span className="h-1.5 w-1.5 bg-[#A51F25]" aria-hidden="true" />
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="px-6 py-3.5 bg-[#D8C8AA] text-[#101010] hover:bg-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                Explore All Services
              </Link>
              <Link
                to="/purchase"
                className="px-6 py-3.5 border border-[#D8C8AA]/40 text-[#F5F3EE] hover:border-[#D8C8AA] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                Begin Purchase Inquiry
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1794979488803-f1a98c1a1340?auto=format&fit=crop&w=1400&q=85"
              alt="Handcrafted luxury automotive leather cabin detail"
              width={1400}
              height={933}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover border border-[#D8C8AA]/20"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
