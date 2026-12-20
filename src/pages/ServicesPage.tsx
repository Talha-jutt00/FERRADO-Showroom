import React, { useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, Clock, Shield, X } from 'lucide-react';
import { PageHero } from '../components/common/PageHero';
import { FERRADO_SERVICES, type FerradoService } from '../data/services';
import { useMarket } from '../context/MarketContext';
import { useToast } from '../context/ToastContext';

export const ServicesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { market, config } = useMarket();
  const { pushToast } = useToast();

  const initialCategory = searchParams.get('category') || 'All';
  const [category, setCategory] = useState<string>(initialCategory);
  const [activeService, setActiveService] = useState<FerradoService | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const dialogRef = useRef<HTMLDialogElement>(null);

  const categories = ['All', 'Technical', 'Acquisition', 'Ownership', 'Advisory'] as const;

  const filteredServices = useMemo(() => {
    if (category === 'All') return FERRADO_SERVICES;
    return FERRADO_SERVICES.filter((s) => s.category === category);
  }, [category]);

  const openInquiryModal = (service: FerradoService) => {
    setActiveService(service);
    setSubmittedRef(null);
    dialogRef.current?.showModal();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `SRV-${Date.now().toString().slice(-6)}`;
    setSubmittedRef(refId);
    pushToast({
      tone: 'success',
      title: 'Service Inquiry Logged',
      description: `Reference ${refId} created for ${activeService?.title}. Note: demonstration inquiry only.`,
    });
  };

  return (
    <div className="bg-[#F5F3EE] text-[#101010] min-h-screen">
      <PageHero
        eyebrow="Bespoke Client Concierge"
        title="Showroom & Ownership Services"
        subtitle="From 220-point forensic telemetry audits and private global sourcing to trade-in valuations, tailored financing introductions, and lifetime after-sales care."
        image="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1600&q=85"
        imageAlt="BMW M4 Competition inside studio bay"
      />

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#101010]/12 mb-12">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2.5 text-xs uppercase tracking-[0.16em] border cursor-pointer transition-colors ${
                  category === cat
                    ? 'bg-[#101010] text-[#D8C8AA] border-[#101010] font-semibold'
                    : 'bg-[#FFFFFF] text-[#101010] border-[#101010]/15 hover:border-[#101010]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <p className="text-xs uppercase tracking-[0.16em] text-[#5A5A5A]">
            Active Market: <strong className="text-[#101010]">{config.label}</strong>
          </p>
        </div>

        {/* Services Editorial Cards */}
        <div className="space-y-10">
          {filteredServices.map((srv, idx) => (
            <article
              key={srv.id}
              id={srv.slug}
              className="grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] border border-[#101010]/12 overflow-hidden"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={srv.image}
                  alt={srv.title}
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="w-full h-full min-h-[260px] max-h-[380px] object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em]">
                    <span className="text-[#A51F25] font-semibold">{srv.category}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#5A5A5A]">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{srv.turnaround}</span>
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-[#101010]">
                    {srv.title}
                  </h2>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#5A5A5A]">
                    {srv.subtitle}
                  </p>

                  <p className="mt-4 text-sm sm:text-base text-[#202020]/85 leading-relaxed">
                    {srv.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-5 border-t border-[#101010]/10">
                    {srv.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#202020]">
                        <Check className="w-4 h-4 text-[#A51F25] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-[#101010]/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#5A5A5A]">
                    <Shield className="w-3.5 h-3.5 text-[#101010]" aria-hidden="true" />
                    <span>{srv.marketAvailability}</span>
                  </span>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openInquiryModal(srv)}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#101010] hover:bg-[#A51F25] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                    >
                      <span>Inquire Service</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <Link
                      to={`/purchase?service=${encodeURIComponent(srv.title)}`}
                      className="px-4 py-3 border border-[#101010]/25 hover:border-[#101010] text-xs uppercase tracking-[0.16em] text-[#101010] transition-colors"
                    >
                      Attach to Purchase
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Native <dialog> Service Consultation Form */}
      <dialog
        ref={dialogRef}
        aria-labelledby="service-dialog-title"
        onClick={(e) => {
          const r = dialogRef.current?.getBoundingClientRect();
          if (
            r &&
            (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
          ) {
            dialogRef.current?.close();
          }
        }}
        className="m-auto w-[min(92vw,36rem)] bg-[#101010] text-[#F5F3EE] border border-[#D8C8AA]/30 p-6 sm:p-8 shadow-2xl backdrop:bg-[#101010]/85"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D8C8AA]/15">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8C8AA]">
              Concierge Service Request · {market === 'PK' ? 'Pakistan' : 'International'}
            </p>
            <h1 id="service-dialog-title" className="mt-1 font-serif text-2xl text-[#F5F3EE]">
              {activeService?.title ?? 'Service Consultation'}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close service inquiry modal"
            className="p-2 text-[#929292] hover:text-[#F5F3EE] cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {submittedRef ? (
          <div className="py-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-[#D8C8AA]">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                Inquiry Recorded ({submittedRef})
              </span>
            </div>
            <p className="text-sm text-[#F5F3EE]/85 leading-relaxed">
              Your {activeService?.title} consultation request for the {config.label} desk has been
              captured in this frontend demonstration. Connect a transactional CRM/API endpoint in
              production to dispatch real advisor confirmations.
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="w-full py-3 bg-[#D8C8AA] text-[#101010] text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="srv-name" className="block text-xs uppercase tracking-[0.14em] text-[#D8C8AA] mb-1">
                Full Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="srv-name"
                type="text"
                required
                autoFocus
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full min-h-[44px] bg-[#202020] border border-[#D8C8AA]/25 px-3.5 py-2 text-base text-[#F5F3EE]"
              />
            </div>

            <div>
              <label htmlFor="srv-email" className="block text-xs uppercase tracking-[0.14em] text-[#D8C8AA] mb-1">
                Email Address <span aria-hidden="true">*</span>
              </label>
              <input
                id="srv-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full min-h-[44px] bg-[#202020] border border-[#D8C8AA]/25 px-3.5 py-2 text-base text-[#F5F3EE]"
              />
            </div>

            <div>
              <label htmlFor="srv-phone" className="block text-xs uppercase tracking-[0.14em] text-[#D8C8AA] mb-1">
                Phone Number <span aria-hidden="true">*</span>
              </label>
              <p className="text-[11px] text-[#929292] mb-1">{config.phonePatternHint}</p>
              <input
                id="srv-phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder={config.phonePlaceholder}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full min-h-[44px] bg-[#202020] border border-[#D8C8AA]/25 px-3.5 py-2 text-base text-[#F5F3EE]"
              />
            </div>

            <div>
              <label htmlFor="srv-notes" className="block text-xs uppercase tracking-[0.14em] text-[#D8C8AA] mb-1">
                Vehicle or Requirement Notes
              </label>
              <textarea
                id="srv-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share chassis model, inspection location, or sourcing criteria..."
                className="w-full bg-[#202020] border border-[#D8C8AA]/25 px-3.5 py-2 text-base text-[#F5F3EE]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#A51F25] hover:bg-[#8B181E] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
            >
              Submit Service Request
            </button>
          </form>
        )}
      </dialog>
    </div>
  );
};
