import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { PageHero } from '../components/common/PageHero';

export const ExperiencePage: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const expVideoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(!prefersReducedMotion);

  const toggleExperienceFilm = () => {
    const vid = expVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="bg-[#F5F3EE] text-[#101010] min-h-screen">
      <PageHero
        eyebrow="Editorial Lifestyle & Heritage"
        title="The FERRADO Experience"
        subtitle="Where architectural quietude, bespoke European coachbuilding, and telemetry engineering converge into an enduring personal sanctuary."
        image="https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1600&q=85"
        imageAlt="Ultra-luxury automobile silhouette in dramatic lighting"
      />

      {/* Chapter 1: Showroom Sanctuary */}
      <section className="py-20 sm:py-28 border-b border-[#101010]/12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A51F25]">
              Chapter I · The Private Gallery
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl leading-tight">
              Architecture Crafted Around the Automobile
            </h2>
            <p className="text-base text-[#202020]/85 leading-relaxed">
              Every FERRADO lounge rejects crowded dealership convention. Warm travertine,
              charcoal acoustic paneling, and museum-grade overhead diffusion isolate each chassis
              like sculpture—allowing collectors to study metallic clear-coat depth, carbon weave,
              and hand-stitched hide without distraction.
            </p>
            <p className="text-sm text-[#5A5A5A] leading-relaxed">
              Private commissioning suites in Lahore, Islamabad, Karachi, and international partner
              desks feature calibrated paint-sample libraries and leather swatches from Stuttgart,
              Maranello, and Goodwood.
            </p>
          </div>

          <div className="lg:col-span-6 relative bg-[#101010] border border-[#101010]/20 overflow-hidden">
            <video
              ref={expVideoRef}
              width={1280}
              height={720}
              poster="/images/porsche-gt3-poster.webp"
              autoPlay={!prefersReducedMotion}
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="w-full aspect-video object-cover"
            >
              <source src="/videos/porsche-911-experience.mp4" type="video/mp4" />
            </video>
            <button
              type="button"
              onClick={toggleExperienceFilm}
              aria-label={playing ? 'Pause experience showcase video' : 'Play experience showcase video'}
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#101010]/85 border border-[#D8C8AA]/40 text-[#F5F3EE] text-[10px] uppercase tracking-[0.18em] cursor-pointer"
            >
              {playing ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#D8C8AA]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#D8C8AA]" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Chapter 2: Engineering & Performance (Charcoal) */}
      <section className="bg-[#202020] text-[#F5F3EE] py-20 sm:py-28 border-b border-[#D8C8AA]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1000&q=85"
              alt="Ferrari mid-engine grand tourer"
              width={1000}
              height={667}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover border border-[#D8C8AA]/15"
            />
            <img
              src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1000&q=85"
              alt="Porsche 911 GT3 RS track aerodynamics"
              width={1000}
              height={667}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover border border-[#D8C8AA]/15 mt-8"
            />
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D8C8AA]">
              Chapter II · Performance & Engineering
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl leading-tight text-[#F5F3EE]">
              Mechanical Honesty Meets Modern Telemetry
            </h2>
            <p className="text-base text-[#F5F3EE]/80 leading-relaxed">
              Whether extracting 9,000 RPM from a naturally aspirated flat-six, orchestrating tri-motor
              torque vectoring on an SF90 Stradale, or climbing high-altitude Karakoram ridges in a
              Land Cruiser 300, engineering integrity comes first.
            </p>
            <p className="text-sm text-[#929292] leading-relaxed">
              Our workshop partners verify suspension geometry, ceramic rotor wear curves, and thermal
              cooling readiness before handover.
            </p>
          </div>
        </div>
      </section>

      {/* Chapter 3: Lifestyle & Grand Touring (Warm Ivory) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl mb-12">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A51F25]">
              Chapter III · Client Experience & Storytelling
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-[#101010]">
              From Urban Boulevards to Alpine & Northern Horizons
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Bespoke Commissioning',
                text: 'Guidance across Paint-to-Sample hues, custom wheels, and bespoke leather trims tailored to your garage profile.',
                img: 'https://images.unsplash.com/photo-1794979488803-f1a98c1a1340?auto=format&fit=crop&w=1000&q=85',
              },
              {
                title: '4x4 Expedition Authority',
                text: 'Curated Land Cruiser, Prado, G-Class, and Hilux Revo builds engineered for rugged terrain and diplomatic comfort.',
                img: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1000&q=85',
              },
              {
                title: 'White-Glove Handover',
                text: 'Enclosed carrier delivery or private lounge reveal complete with documented provenance and relationship manager onboarding.',
                img: 'https://images.unsplash.com/photo-1750210505977-3b151b0e14bf?auto=format&fit=crop&w=1000&q=85',
              },
            ].map((card) => (
              <article key={card.title} className="bg-[#FFFFFF] border border-[#101010]/12">
                <img
                  src={card.img}
                  alt={card.title}
                  width={900}
                  height={600}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover"
                />
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-[#101010]">{card.title}</h3>
                  <p className="mt-2 text-sm text-[#5A5A5A] leading-relaxed">{card.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/dealers"
              className="inline-flex items-center gap-2 px-7 py-4 bg-[#101010] hover:bg-[#A51F25] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
            >
              <span>Arrange a Private Lounge Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
