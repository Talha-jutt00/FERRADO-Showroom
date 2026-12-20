import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/common/PageHero';
import { VEHICLES, getVehicleBySlug } from '../data/vehicles';
import { useMarket } from '../context/MarketContext';
import { INTERNATIONAL_COUNTRIES, PAKISTAN_CITIES } from '../config/currency';
import { MarketPriceTag } from '../components/common/MarketPriceTag';
import { useToast } from '../context/ToastContext';

type ContactMethod = 'Phone Call' | 'WhatsApp Concierge' | 'Email' | 'Showroom Appointment';

interface FieldErrors {
  customerName?: string;
  email?: string;
  phone?: string;
  selectedVehicleSlug?: string;
  message?: string;
}

export const PurchasePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { market, country: marketCountry, setCountry, config } = useMarket();
  const { pushToast } = useToast();

  const initialSlug = searchParams.get('vehicle') || VEHICLES[0].slug;
  const initialService = searchParams.get('service');

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setFormCountry] = useState(
    market === 'PK' ? 'Pakistan' : marketCountry || 'United Arab Emirates'
  );
  const [pakistanCity, setPakistanCity] = useState<string>(PAKISTAN_CITIES[0]);
  const [selectedVehicleSlug, setSelectedVehicleSlug] = useState(
    getVehicleBySlug(initialSlug) ? initialSlug : VEHICLES[0].slug
  );
  const [preferredMethod, setPreferredMethod] = useState<ContactMethod>('WhatsApp Concierge');
  const [inquiryScope, setInquiryScope] = useState<'Vehicle Acquisition' | 'Shipping & Export Availability'>(
    market === 'PK' ? 'Vehicle Acquisition' : 'Shipping & Export Availability'
  );
  const [message, setMessage] = useState(
    initialService ? `Interested in coupling ${initialService} with this vehicle inquiry.` : ''
  );

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const vehicleRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const vParam = searchParams.get('vehicle');
    if (vParam && getVehicleBySlug(vParam)) {
      setSelectedVehicleSlug(vParam);
    }
  }, [searchParams]);

  const selectedVehicle = useMemo(
    () => getVehicleBySlug(selectedVehicleSlug) ?? VEHICLES[0],
    [selectedVehicleSlug]
  );

  const isPakistanInquiry = country === 'Pakistan';

  const validateAll = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      next.customerName = 'Please enter your full name (at least 2 characters).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter an email address in the format name@example.com.';
    }
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (isPakistanInquiry) {
      if (!/^(\+92|0)?3\d{9}$|^(\+92|0)\d{9,10}$/.test(cleanPhone)) {
        next.phone = 'Enter a valid Pakistan phone format (e.g. +92 300 1234567 or 0300 1234567).';
      }
    } else if (!/^\+?\d{8,15}$/.test(cleanPhone)) {
      next.phone = 'Enter an international phone number with country code (8–15 digits).';
    }
    if (!selectedVehicleSlug) {
      next.selectedVehicleSlug = 'Please choose a vehicle from the collection.';
    }
    return next;
  };

  const handleBlur = (field: keyof FieldErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const all = validateAll();
    setErrors((prev) => ({ ...prev, [field]: all[field] }));
  };

  const clearFieldError = (field: keyof FieldErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateAll();
    setErrors(validation);
    setTouched({
      customerName: true,
      email: true,
      phone: true,
      selectedVehicleSlug: true,
    });

    if (Object.keys(validation).length > 0) {
      setSubmitError('Please review the highlighted fields below before submitting your inquiry.');
      if (validation.customerName) nameRef.current?.focus();
      else if (validation.email) emailRef.current?.focus();
      else if (validation.phone) phoneRef.current?.focus();
      else if (validation.selectedVehicleSlug) vehicleRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 600));
      const refCode = `FRD-${isPakistanInquiry ? 'PK' : 'INTL'}-${Date.now().toString().slice(-6)}`;
      setSubmittedReference(refCode);
      pushToast({
        tone: 'success',
        title: 'Vehicle Inquiry Submitted',
        description: `Dossier ${refCode} logged for ${selectedVehicle.brand} ${selectedVehicle.name}.`,
      });
    } catch {
      setSubmitError('Unable to record inquiry right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F3EE] text-[#101010] min-h-screen">
      <PageHero
        eyebrow="Private Client Acquisition"
        title="Vehicle Purchase Inquiry"
        subtitle="Initiate a confidential consultation for verified showroom inventory or bespoke sourcing in Pakistan and international corridors."
        image={selectedVehicle.images.hero}
        imageAlt={`${selectedVehicle.brand} ${selectedVehicle.name}`}
      />

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        {submittedReference ? (
          <div className="max-w-3xl mx-auto bg-[#FFFFFF] border border-[#101010]/15 p-8 sm:p-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#101010] text-[#D8C8AA] text-[11px] uppercase tracking-[0.2em]">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Inquiry Logged · Reference {submittedReference}</span>
            </div>

            <h2 className="mt-5 font-serif text-3xl sm:text-4xl text-[#101010]">
              Your Vehicle Inquiry Has Been Recorded
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#202020]/85 leading-relaxed">
              Thank you, <strong>{customerName}</strong>. Your formal inquiry regarding the{' '}
              <strong>
                {selectedVehicle.year} {selectedVehicle.brand} {selectedVehicle.name}
              </strong>{' '}
              ({isPakistanInquiry ? `${pakistanCity}, Pakistan` : country}) via{' '}
              <strong>{preferredMethod}</strong> has been logged.
            </p>

            {/* Crucial honesty safeguard per prompt Section 12 */}
            <div className="mt-6 p-4 bg-[#FAF9F5] border-l-2 border-[#A51F25] text-xs sm:text-sm text-[#202020] space-y-2">
              <p>
                <strong>Important Notice — Inquiry Only (No Purchase or Payment Completed):</strong>{' '}
                Submitting this form opens a private concierge consultation dossier; no vehicle
                reservation deposit, financial payment, customs clearance, or binding contract of
                sale has been executed.
              </p>
              {!isPakistanInquiry && (
                <p>
                  International availability, shipping, export clearance, and destination homologation
                  remain strictly subject to separate verified commercial agreements.
                </p>
              )}
              <p className="text-[#5A5A5A]">
                Note: In this frontend showcase build, submissions are confirmed client-side;
                production deployment connects this workflow to FERRADO’s encrypted CRM API and
                server-side email dispatch.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmittedReference(null);
                  setMessage('');
                }}
                className="px-6 py-3.5 bg-[#101010] hover:bg-[#A51F25] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Submit Another Inquiry
              </button>
              <Link
                to="/models"
                className="px-6 py-3.5 border border-[#101010]/25 hover:border-[#101010] text-xs font-semibold uppercase tracking-[0.18em] text-[#101010] transition-colors"
              >
                Return to Collection
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 7 Cols: Purchase Inquiry Form */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#101010]/12 p-6 sm:p-10">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#101010]">
                Client & Specification Dossier
              </h2>
              <p className="mt-2 text-sm text-[#5A5A5A]">
                Tailored automatically for{' '}
                <strong className="text-[#101010]">
                  {isPakistanInquiry ? 'Pakistan (PKR / +92)' : `${country} (USD / International)`}
                </strong>
                .
              </p>

              {submitError && (
                <div
                  role="alert"
                  className="mt-6 p-4 bg-[#A51F25]/10 border border-[#A51F25] text-[#A51F25] text-sm flex items-start gap-2.5"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                {/* Customer Name */}
                <div>
                  <label htmlFor="purchase-name" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-1.5">
                    Customer Name <span aria-hidden="true" className="text-[#A51F25]">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="purchase-name"
                    name="customerName"
                    type="text"
                    required
                    autoComplete="name"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      clearFieldError('customerName');
                    }}
                    onBlur={() => handleBlur('customerName')}
                    aria-invalid={Boolean(errors.customerName && touched.customerName)}
                    aria-describedby={errors.customerName ? 'purchase-name-error' : undefined}
                    className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base text-[#101010]"
                  />
                  {errors.customerName && touched.customerName && (
                    <p id="purchase-name-error" className="mt-1.5 text-xs text-[#A51F25] font-medium">
                      Error: {errors.customerName}
                    </p>
                  )}
                </div>

                {/* Email & Country */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="purchase-email" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-1.5">
                      Email Address <span aria-hidden="true" className="text-[#A51F25]">*</span>
                    </label>
                    <p id="purchase-email-hint" className="text-[11px] text-[#5A5A5A] mb-1.5">
                      Format: collector@domain.com
                    </p>
                    <input
                      ref={emailRef}
                      id="purchase-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      spellCheck={false}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(errors.email && touched.email)}
                      aria-describedby={`purchase-email-hint${errors.email ? ' purchase-email-error' : ''}`}
                      className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base text-[#101010]"
                    />
                    {errors.email && touched.email && (
                      <p id="purchase-email-error" className="mt-1.5 text-xs text-[#A51F25] font-medium">
                        Error: {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="purchase-country" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-1.5">
                      Country / Market <span aria-hidden="true" className="text-[#A51F25]">*</span>
                    </label>
                    <p className="text-[11px] text-[#5A5A5A] mb-1.5">
                      Updates currency & regional inquiry protocol
                    </p>
                    <select
                      id="purchase-country"
                      name="country"
                      autoComplete="country-name"
                      value={country}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormCountry(val);
                        setCountry(val);
                        setInquiryScope(
                          val === 'Pakistan' ? 'Vehicle Acquisition' : 'Shipping & Export Availability'
                        );
                      }}
                      className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base text-[#101010]"
                    >
                      <option value="Pakistan">Pakistan (PKR Pricing)</option>
                      <optgroup label="International Markets (USD Pricing)">
                        {INTERNATIONAL_COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>

                {/* Phone Number + Regional Sub-Option */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="purchase-phone" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-1.5">
                      Phone Number <span aria-hidden="true" className="text-[#A51F25]">*</span>
                    </label>
                    <p id="purchase-phone-hint" className="text-[11px] text-[#5A5A5A] mb-1.5">
                      {isPakistanInquiry
                        ? 'Pakistan format: +92 300 1234567 or 0300 1234567'
                        : config.phonePatternHint}
                    </p>
                    <input
                      ref={phoneRef}
                      id="purchase-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder={isPakistanInquiry ? '+92 300 0000000' : '+971 50 000 0000'}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        clearFieldError('phone');
                      }}
                      onBlur={() => handleBlur('phone')}
                      aria-invalid={Boolean(errors.phone && touched.phone)}
                      aria-describedby={`purchase-phone-hint${errors.phone ? ' purchase-phone-error' : ''}`}
                      className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base text-[#101010]"
                    />
                    {errors.phone && touched.phone && (
                      <p id="purchase-phone-error" className="mt-1.5 text-xs text-[#A51F25] font-medium">
                        Error: {errors.phone}
                      </p>
                    )}
                  </div>

                  {isPakistanInquiry ? (
                    <div>
                      <label htmlFor="purchase-pk-city" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-1.5">
                        Pakistan Showroom City
                      </label>
                      <p className="text-[11px] text-[#5A5A5A] mb-1.5">
                        Preferred domestic viewing or handover city
                      </p>
                      <select
                        id="purchase-pk-city"
                        value={pakistanCity}
                        onChange={(e) => setPakistanCity(e.target.value)}
                        className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base text-[#101010]"
                      >
                        {PAKISTAN_CITIES.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label htmlFor="purchase-intl-scope" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-1.5">
                        International Inquiry Type
                      </label>
                      <p className="text-[11px] text-[#5A5A5A] mb-1.5">
                        Subject to verified commercial export agreements
                      </p>
                      <select
                        id="purchase-intl-scope"
                        value={inquiryScope}
                        onChange={(e) =>
                          setInquiryScope(
                            e.target.value as 'Vehicle Acquisition' | 'Shipping & Export Availability'
                          )
                        }
                        className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base text-[#101010]"
                      >
                        <option value="Shipping & Export Availability">
                          Shipping & Availability Inquiry
                        </option>
                        <option value="Vehicle Acquisition">Showroom Collection / Local Allocation</option>
                      </select>
                    </div>
                  )}
                </div>

                {/* Selected Vehicle */}
                <div>
                  <label htmlFor="purchase-vehicle" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-1.5">
                    Selected Vehicle <span aria-hidden="true" className="text-[#A51F25]">*</span>
                  </label>
                  <select
                    ref={vehicleRef}
                    id="purchase-vehicle"
                    name="selectedVehicle"
                    value={selectedVehicleSlug}
                    onChange={(e) => setSelectedVehicleSlug(e.target.value)}
                    className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base text-[#101010]"
                  >
                    {VEHICLES.map((v) => (
                      <option key={v.id} value={v.slug}>
                        {v.year} {v.brand} {v.name} — ({v.inventoryType})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Contact Method (4 choices -> visible radios) */}
                <fieldset>
                  <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-2.5">
                    Preferred Contact Method
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {(
                      ['WhatsApp Concierge', 'Phone Call', 'Email', 'Showroom Appointment'] as const
                    ).map((method) => {
                      const id = `contact-method-${method.toLowerCase().replace(/\s+/g, '-')}`;
                      return (
                        <label
                          key={method}
                          htmlFor={id}
                          className={`flex items-center gap-2.5 p-3 border text-xs cursor-pointer transition-colors ${
                            preferredMethod === method
                              ? 'border-[#101010] bg-[#101010] text-[#D8C8AA] font-semibold'
                              : 'border-[#101010]/18 bg-[#FAF9F5] text-[#101010]'
                          }`}
                        >
                          <input
                            id={id}
                            type="radio"
                            name="preferredMethod"
                            value={method}
                            checked={preferredMethod === method}
                            onChange={() => setPreferredMethod(method)}
                            className="accent-[#A51F25]"
                          />
                          <span>{method}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Additional Message */}
                <div>
                  <label htmlFor="purchase-message" className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#101010] mb-1.5">
                    Additional Message
                  </label>
                  <textarea
                    id="purchase-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      isPakistanInquiry
                        ? 'Mention trade-in chassis details, preferred inspection date, or financing consultation...'
                        : 'Mention destination port/country for availability assessment, RHD/LHD preference, or inspection needs...'
                    }
                    className="w-full bg-[#FAF9F5] border border-[#101010]/20 px-4 py-3 text-base text-[#101010]"
                  />
                </div>

                <div className="p-3.5 bg-[#FAF9F5] border border-[#101010]/12 text-xs text-[#5A5A5A] flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#A51F25] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {isPakistanInquiry
                      ? 'Submitting this form initiates a domestic showroom inquiry only. Vehicle pricing, registration, and statutory duties are finalized formally in writing.'
                      : 'Submitting this form initiates an international availability inquiry only. FERRADO does not warrant cross-border shipping, import clearance, or foreign registration without verified contractual arrangements.'}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#A51F25] hover:bg-[#8B181E] disabled:opacity-60 text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Recording Inquiry Dossier...' : 'Submit Purchase Inquiry'}
                </button>
              </form>
            </div>

            {/* Right 5 Cols: Selected Vehicle Live Dossier Preview */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-[#101010] text-[#F5F3EE] border border-[#D8C8AA]/25">
              <img
                src={selectedVehicle.images.hero}
                alt={`${selectedVehicle.year} ${selectedVehicle.brand} ${selectedVehicle.name}`}
                width={1000}
                height={625}
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#D8C8AA]">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{selectedVehicle.inventoryType}</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#929292]">
                    {selectedVehicle.availability}
                  </span>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#D8C8AA]">
                    {selectedVehicle.brand} · {selectedVehicle.year}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl sm:text-3xl">{selectedVehicle.name}</h3>
                </div>

                <div className="pt-4 border-t border-[#D8C8AA]/15">
                  <MarketPriceTag
                    pricePKR={selectedVehicle.pricePKR}
                    priceUSD={selectedVehicle.priceUSD}
                    variant="dark"
                    size="md"
                    showBasis
                  />
                </div>

                <dl className="pt-4 border-t border-[#D8C8AA]/15 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <dt className="text-[#929292] uppercase text-[10px]">Powertrain</dt>
                    <dd className="mt-0.5 font-medium">{selectedVehicle.fuelType}</dd>
                  </div>
                  <div>
                    <dt className="text-[#929292] uppercase text-[10px]">Output</dt>
                    <dd className="mt-0.5 font-medium">{selectedVehicle.specs.horsepower}</dd>
                  </div>
                  <div>
                    <dt className="text-[#929292] uppercase text-[10px]">Mileage</dt>
                    <dd className="mt-0.5 font-medium">{selectedVehicle.mileage}</dd>
                  </div>
                  <div>
                    <dt className="text-[#929292] uppercase text-[10px]">Location</dt>
                    <dd className="mt-0.5 font-medium truncate">{selectedVehicle.locationLabel}</dd>
                  </div>
                </dl>

                <Link
                  to={`/models/${selectedVehicle.slug}`}
                  className="block w-full py-3 border border-[#D8C8AA]/35 text-center text-[11px] uppercase tracking-[0.18em] text-[#D8C8AA] hover:bg-[#D8C8AA] hover:text-[#101010] transition-colors"
                >
                  Inspect Full Vehicle Dossier
                </Link>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
};
