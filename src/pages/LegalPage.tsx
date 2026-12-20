import React from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/common/PageHero';

export const LegalPage: React.FC<{ type: 'privacy' | 'terms' }> = ({ type }) => {
  const isPrivacy = type === 'privacy';

  return (
    <div className="bg-[#F5F3EE] text-[#101010] min-h-screen">
      <PageHero
        eyebrow="Governance & Disclosures"
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        subtitle={
          isPrivacy
            ? 'How FERRADO approaches client confidentiality, inquiry handling, and local browser preferences.'
            : 'Conditions governing vehicle dossier valuations, sample vs. verified showroom status, and inquiry submissions.'
        }
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 space-y-8 text-sm sm:text-base text-[#202020]/90 leading-relaxed">
        {isPrivacy ? (
          <>
            <div className="bg-[#FFFFFF] border border-[#101010]/12 p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-2xl text-[#101010]">1. Client Confidentiality</h2>
              <p>
                FERRADO treats all private vehicle purchase inquiries, service consultations, and
                dealer appointment requests with strict discretion. This demonstration platform
                validates form inputs client-side without transmitting personal data to third-party
                advertising networks.
              </p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#101010]/12 p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-2xl text-[#101010]">2. Browser Storage & Security</h2>
              <p>
                Only regional market selection (`PK` / `INTL`) and non-sensitive UI session preview
                metadata are retained locally. FERRADO never stores plaintext passwords or payment
                credentials in browser storage.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="bg-[#FFFFFF] border border-[#101010]/12 p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-2xl text-[#101010]">
                1. Inventory Provenance & Configured Valuations
              </h2>
              <p>
                Vehicles labeled <strong>Verified Showroom</strong> represent on-floor dossier
                references, while <strong>Curated Sample Showcase</strong> vehicles represent
                illustrative specifications. Displayed PKR and USD pricing figures are configured
                showroom valuation benchmarks and do not constitute a binding offer of sale.
              </p>
            </div>
            <div className="bg-[#FFFFFF] border border-[#101010]/12 p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-2xl text-[#101010]">
                2. Inquiries, Logistics & Registration
              </h2>
              <p>
                Submitting a purchase or service inquiry does not complete a transaction or transfer
                ownership. Cross-border shipping, customs duty assessment, and local registration
                require separate verified commercial contracts.
              </p>
            </div>
          </>
        )}

        <div>
          <Link
            to="/models"
            className="inline-block px-6 py-3.5 bg-[#101010] text-[#F5F3EE] hover:bg-[#A51F25] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
          >
            Return to Collection
          </Link>
        </div>
      </section>
    </div>
  );
};
