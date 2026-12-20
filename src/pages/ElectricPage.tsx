import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BatteryCharging, Gauge, Leaf, ShieldCheck, Zap } from 'lucide-react';
import { PageHero } from '../components/common/PageHero';
import { VEHICLES } from '../data/vehicles';
import { VehicleCard } from '../components/vehicles/VehicleCard';
import { MarketPriceTag } from '../components/common/MarketPriceTag';

export const ElectricPage: React.FC = () => {
  const [powertrainMode, setPowertrainMode] = useState<'Electric' | 'Hybrid' | 'All'>('Electric');

  const electricModels = useMemo(() => {
    if (powertrainMode === 'All') {
      return VEHICLES.filter((v) => v.fuelType === 'Electric' || v.fuelType === 'Hybrid');
    }
    return VEHICLES.filter((v) => v.fuelType === powertrainMode);
  }, [powertrainMode]);

  const pureEvs = useMemo(
    () => VEHICLES.filter((v) => v.fuelType === 'Electric' && v.specs.electric),
    []
  );

  return (
    <div className="bg-[#101010] text-[#F5F3EE] min-h-screen">
      <PageHero
        eyebrow="Zero-Emission Grand Touring"
        title="Electric Mobility"
        subtitle="Explore FERRADO’s all-electric and plug-in hybrid portfolio—uniting 800-volt rapid charging, whisper-quiet acoustic luxury, and instant electric torque for Pakistan and international collectors."
        image="https://images.unsplash.com/photo-1792854345535-28f1e115d379?auto=format&fit=crop&w=1600&q=85"
        imageAlt="Silver Porsche Taycan electric performance coupe"
      />

      {/* Electric Pillars */}
      <section className="bg-[#202020] border-b border-[#D8C8AA]/15 py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BatteryCharging,
                title: '800-Volt Rapid Charge',
                text: 'Up to 320 kW DC fast charging replenishes Taycan & RS e-tron GT from 10% to 80% in 18 minutes.',
              },
              {
                icon: Gauge,
                title: 'Repeatable Launch Force',
                text: 'Dual synchronous e-motors deliver up to 952 PS and 2.4-second sprints without thermal fade.',
              },
              {
                icon: Leaf,
                title: 'Home Solar Integration',
                text: '11 kW and 22 kW AC wallbox advisory tailored for private solar-backed estates in Pakistan & abroad.',
              },
              {
                icon: ShieldCheck,
                title: 'HV Battery Telemetry',
                text: 'Every pre-owned or sample EV dossier undergoes high-voltage cell state-of-health diagnostics.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 bg-[#141414] border border-[#D8C8AA]/18 flex flex-col gap-3"
                >
                  <Icon className="w-5 h-5 text-[#D8C8AA]" aria-hidden="true" />
                  <h2 className="font-serif text-xl text-[#F5F3EE]">{item.title}</h2>
                  <p className="text-xs text-[#929292] leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EV Portfolio Cards */}
      <section className="py-16 sm:py-24 border-b border-[#D8C8AA]/15">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D8C8AA] mb-2">
                <Zap className="w-4 h-4 text-[#A51F25]" aria-hidden="true" />
                <span>Electrified Showcase</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#F5F3EE]">
                Flagship Electric & Hybrid Lineup
              </h2>
            </div>

            <div className="inline-flex border border-[#D8C8AA]/25 bg-[#181818]">
              {(['Electric', 'Hybrid', 'All'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setPowertrainMode(tab)}
                  className={`px-4 py-2.5 text-xs uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                    powertrainMode === tab
                      ? 'bg-[#D8C8AA] text-[#101010] font-semibold'
                      : 'text-[#F5F3EE] hover:text-[#D8C8AA]'
                  }`}
                >
                  {tab === 'All' ? 'EV + Hybrid' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {electricModels.map((v) => (
              <VehicleCard key={v.id} vehicle={v} theme="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* Battery & Charging Comparison Matrix */}
      <section className="bg-[#F5F3EE] text-[#101010] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A51F25] mb-2">
              Technical Comparison
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#101010]">
              Battery, Range & Charging Matrix
            </h2>
            <p className="mt-2 text-sm text-[#5A5A5A]">
              Manufacturer WLTP benchmarks across pure-electric automobiles available via FERRADO.
            </p>
          </div>

          <div className="overflow-x-auto bg-[#FFFFFF] border border-[#101010]/15">
            <table className="w-full text-left border-collapse text-sm">
              <caption className="visually-hidden">
                Comparison of electric vehicle battery capacity, driving range, charging speed, and valuation
              </caption>
              <thead className="bg-[#101010] text-[#D8C8AA] text-[11px] uppercase tracking-[0.16em]">
                <tr>
                  <th scope="col" className="py-4 px-5">Model</th>
                  <th scope="col" className="py-4 px-5">Battery</th>
                  <th scope="col" className="py-4 px-5">WLTP Range</th>
                  <th scope="col" className="py-4 px-5">DC Fast Charge</th>
                  <th scope="col" className="py-4 px-5">0–100 km/h</th>
                  <th scope="col" className="py-4 px-5">Configured Valuation</th>
                  <th scope="col" className="py-4 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#101010]/10">
                {pureEvs.map((ev) => (
                  <tr key={ev.id} className="hover:bg-[#FAF9F5]">
                    <th scope="row" className="py-4 px-5 font-serif text-base text-[#101010]">
                      <span className="block text-[10px] font-sans uppercase tracking-[0.18em] text-[#A51F25]">
                        {ev.brand}
                      </span>
                      {ev.name}
                    </th>
                    <td className="py-4 px-5 text-[#202020]">{ev.specs.electric?.batteryCapacity}</td>
                    <td className="py-4 px-5 font-medium text-[#101010]">{ev.specs.electric?.rangeWLTP}</td>
                    <td className="py-4 px-5 text-[#202020]">{ev.specs.electric?.dcFastCharging}</td>
                    <td className="py-4 px-5 font-medium text-[#101010]">{ev.specs.acceleration}</td>
                    <td className="py-4 px-5">
                      <MarketPriceTag pricePKR={ev.pricePKR} priceUSD={ev.priceUSD} size="sm" />
                    </td>
                    <td className="py-4 px-5 text-right">
                      <Link
                        to={`/models/${ev.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#101010] hover:text-[#A51F25]"
                      >
                        <span>Dossier</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
