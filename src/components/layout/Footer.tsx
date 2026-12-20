import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe2, Instagram, Linkedin, Youtube } from 'lucide-react';
import { FerradoLogo } from '../brand/FerradoLogo';
import { useMarket } from '../../context/MarketContext';
import { INTERNATIONAL_COUNTRIES } from '../../config/currency';

export const Footer: React.FC = () => {
  const { market, country, setMarket, setCountry } = useMarket();

  return (
    <footer className="bg-[#101010] text-[#F5F3EE] border-t border-[#D8C8AA]/20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        {/* Top Row: Identity + Regional Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#D8C8AA]/15">
          <div className="lg:col-span-5">
            <FerradoLogo variant="dark" size="md" showTagline />
            <p className="mt-5 text-sm text-[#929292] leading-relaxed max-w-md">
              An international luxury automobile gallery uniting sculpted grand tourers, track-bred
              exotics, electric flagships, and rugged 4x4 icons for collectors in Pakistan and abroad.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FERRADO on Instagram"
                className="p-2.5 border border-[#D8C8AA]/20 text-[#D8C8AA] hover:bg-[#D8C8AA] hover:text-[#101010] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FERRADO on YouTube"
                className="p-2.5 border border-[#D8C8AA]/20 text-[#D8C8AA] hover:bg-[#D8C8AA] hover:text-[#101010] transition-colors"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FERRADO on LinkedIn"
                className="p-2.5 border border-[#D8C8AA]/20 text-[#D8C8AA] hover:bg-[#D8C8AA] hover:text-[#101010] transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Quick Navigation */}
            <div>
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8C8AA] mb-4">
                Navigation
              </h2>
              <ul className="space-y-2.5 text-sm text-[#F5F3EE]/80">
                <li>
                  <Link to="/" className="hover:text-[#D8C8AA] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/models" className="hover:text-[#D8C8AA] transition-colors">
                    All Models
                  </Link>
                </li>
                <li>
                  <Link to="/electric" className="hover:text-[#D8C8AA] transition-colors">
                    Electric Mobility
                  </Link>
                </li>
                <li>
                  <Link to="/experience" className="hover:text-[#D8C8AA] transition-colors">
                    Experience
                  </Link>
                </li>
                <li>
                  <Link to="/search" className="hover:text-[#D8C8AA] transition-colors">
                    Search
                  </Link>
                </li>
              </ul>
            </div>

            {/* Collections */}
            <div>
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8C8AA] mb-4">
                Collections
              </h2>
              <ul className="space-y-2.5 text-sm text-[#F5F3EE]/80">
                <li>
                  <Link to="/models?brand=Porsche" className="hover:text-[#D8C8AA] transition-colors">
                    Porsche Atelier
                  </Link>
                </li>
                <li>
                  <Link to="/models?brand=Ferrari" className="hover:text-[#D8C8AA] transition-colors">
                    Ferrari Corsa
                  </Link>
                </li>
                <li>
                  <Link to="/models?brand=BMW" className="hover:text-[#D8C8AA] transition-colors">
                    BMW & M Division
                  </Link>
                </li>
                <li>
                  <Link to="/models?brand=Mercedes-Benz" className="hover:text-[#D8C8AA] transition-colors">
                    Mercedes-Benz
                  </Link>
                </li>
                <li>
                  <Link to="/models?brand=Toyota" className="hover:text-[#D8C8AA] transition-colors">
                    Toyota 4x4 & Utility
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8C8AA] mb-4">
                Services
              </h2>
              <ul className="space-y-2.5 text-sm text-[#F5F3EE]/80">
                <li>
                  <Link to="/services" className="hover:text-[#D8C8AA] transition-colors">
                    Bespoke Services
                  </Link>
                </li>
                <li>
                  <Link to="/purchase" className="hover:text-[#D8C8AA] transition-colors">
                    Vehicle Purchase
                  </Link>
                </li>
                <li>
                  <Link to="/dealers" className="hover:text-[#D8C8AA] transition-colors">
                    Find a Dealer
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#D8C8AA] transition-colors">
                    Contact Concierge
                  </Link>
                </li>
                <li>
                  <Link to="/auth" className="hover:text-[#D8C8AA] transition-colors">
                    Client Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Showroom Contact Placeholders */}
            <div>
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8C8AA] mb-4">
                Concierge
              </h2>
              <div className="space-y-3 text-xs text-[#929292] leading-relaxed">
                <div>
                  <p className="text-[#F5F3EE] font-medium">Pakistan Flagship (Placeholder)</p>
                  <p>Gulberg Boulevard Showroom Site, Lahore</p>
                  <p className="text-[#D8C8AA]">+92 (0) 42 000-0000</p>
                </div>
                <div>
                  <p className="text-[#F5F3EE] font-medium">International Desk (Placeholder)</p>
                  <p>DIFC / Geneva Private Allocation</p>
                  <p className="text-[#D8C8AA]">concierge@ferrado.example</p>
                </div>
                <Link
                  to="/dealers"
                  className="inline-flex items-center gap-1 text-[#D8C8AA] hover:text-[#F5F3EE] uppercase tracking-[0.14em] pt-1"
                >
                  <span>Locations</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row: Country & Currency Selector */}
        <div className="py-8 border-b border-[#D8C8AA]/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D8C8AA]">
              <Globe2 className="w-4 h-4" aria-hidden="true" />
              <span>Region & Currency</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMarket('PK')}
                className={`px-3 py-1.5 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  market === 'PK'
                    ? 'bg-[#D8C8AA] text-[#101010] border-[#D8C8AA] font-semibold'
                    : 'border-[#D8C8AA]/25 text-[#F5F3EE] hover:border-[#D8C8AA]'
                }`}
              >
                Pakistan (PKR)
              </button>
              <button
                type="button"
                onClick={() => setMarket('INTL')}
                className={`px-3 py-1.5 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  market === 'INTL'
                    ? 'bg-[#D8C8AA] text-[#101010] border-[#D8C8AA] font-semibold'
                    : 'border-[#D8C8AA]/25 text-[#F5F3EE] hover:border-[#D8C8AA]'
                }`}
              >
                International (USD)
              </button>
            </div>

            {market === 'INTL' && (
              <div className="flex items-center gap-2">
                <label htmlFor="footer-country-select" className="visually-hidden">
                  International Country
                </label>
                <select
                  id="footer-country-select"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="bg-[#202020] border border-[#D8C8AA]/25 text-xs text-[#F5F3EE] px-3 py-1.5"
                >
                  {INTERNATIONAL_COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <p className="text-xs text-[#929292] max-w-xl">
            Prices shown are configured {market === 'PK' ? 'Pakistan (PKR)' : 'International (USD)'} showroom
            valuations. Sample and verified inventory statuses are explicitly labeled on each vehicle dossier.
          </p>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#929292]">
          <p>© {new Date().getFullYear()} FERRADO Automotive Group. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="hover:text-[#D8C8AA] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#D8C8AA] transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
