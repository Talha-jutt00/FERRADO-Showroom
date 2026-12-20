import React, { useRef, useState } from 'react';
import { CheckCircle2, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { PageHero } from '../components/common/PageHero';
import { useMarket } from '../context/MarketContext';
import { INTERNATIONAL_COUNTRIES } from '../config/currency';
import { useToast } from '../context/ToastContext';

export const ContactPage: React.FC = () => {
  const { market, country: marketCountry, config } = useMarket();
  const { pushToast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState(
    market === 'PK' ? 'Pakistan' : marketCountry || 'United Arab Emirates'
  );
  const [subject, setSubject] = useState('Private Showroom Appointment');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(next);

    if (Object.keys(next).length > 0) {
      if (next.name) nameRef.current?.focus();
      else if (next.email) emailRef.current?.focus();
      else if (next.message) messageRef.current?.focus();
      return;
    }

    const refId = `MSG-${Date.now().toString().slice(-6)}`;
    setSubmittedRef(refId);
    pushToast({
      tone: 'success',
      title: 'Message Logged',
      description: `Concierge ticket ${refId} recorded in demonstration mode.`,
    });
  };

  return (
    <div className="bg-[#F5F3EE] text-[#101010] min-h-screen">
      <PageHero
        eyebrow="Client Relations & Concierge"
        title="Contact FERRADO"
        subtitle="Connect with our Pakistan flagship advisors or international allocation specialists for viewings, fleet consultations, and press inquiries."
        image="https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&w=1600&q=85"
        imageAlt="Black Porsche 911 on scenic highway"
      />

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 7 Cols: Contact Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#101010]/12 p-6 sm:p-10">
            {submittedRef ? (
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-[#A51F25] text-xs font-semibold uppercase tracking-[0.2em]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Message Recorded ({submittedRef})</span>
                </div>
                <h2 className="font-serif text-3xl text-[#101010]">Thank You for Reaching Out</h2>
                <p className="text-sm text-[#5A5A5A] leading-relaxed">
                  Your message regarding <strong>{subject}</strong> ({country}) was validated and
                  recorded in this frontend preview. Configure a transactional email API or CRM
                  webhook for live production delivery.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setMessage('');
                  }}
                  className="px-6 py-3 bg-[#101010] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.18em] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#101010]">Direct Correspondence</h2>
                <p className="mt-2 text-sm text-[#5A5A5A]">
                  Complete the fields below and our concierge team will respond via your preferred
                  channel.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-[0.16em] mb-1.5">
                        Name <span aria-hidden="true" className="text-[#A51F25]">*</span>
                      </label>
                      <input
                        ref={nameRef}
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base"
                      />
                      {errors.name && <p className="mt-1 text-xs text-[#A51F25]">Error: {errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-[0.16em] mb-1.5">
                        Email <span aria-hidden="true" className="text-[#A51F25]">*</span>
                      </label>
                      <input
                        ref={emailRef}
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        spellCheck={false}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base"
                      />
                      {errors.email && <p className="mt-1 text-xs text-[#A51F25]">Error: {errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-[0.16em] mb-1.5">
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder={config.phonePlaceholder}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-country" className="block text-xs font-semibold uppercase tracking-[0.16em] mb-1.5">
                        Country
                      </label>
                      <select
                        id="contact-country"
                        autoComplete="country-name"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base"
                      >
                        <option value="Pakistan">Pakistan</option>
                        {INTERNATIONAL_COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-[0.16em] mb-1.5">
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full min-h-[48px] bg-[#FAF9F5] border border-[#101010]/20 px-4 py-2.5 text-base"
                    >
                      <option>Private Showroom Appointment</option>
                      <option>Vehicle Inspection & Telemetry Audit</option>
                      <option>Corporate & Diplomatic Fleet Inquiry</option>
                      <option>International Allocation Consultation</option>
                      <option>Media & Brand Partnerships</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.16em] mb-1.5">
                      Message <span aria-hidden="true" className="text-[#A51F25]">*</span>
                    </label>
                    <textarea
                      ref={messageRef}
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      className="w-full bg-[#FAF9F5] border border-[#101010]/20 px-4 py-3 text-base"
                    />
                    {errors.message && <p className="mt-1 text-xs text-[#A51F25]">Error: {errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#101010] hover:bg-[#A51F25] text-[#F5F3EE] text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Right 5 Cols: Placeholder Contact Details & Social Channels */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#101010] text-[#F5F3EE] p-7 sm:p-9 border border-[#D8C8AA]/25 space-y-5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#D8C8AA]">
                Showroom Channels (Placeholders)
              </p>
              <h3 className="font-serif text-2xl">Regional Concierge Desks</h3>

              <div className="space-y-4 text-xs sm:text-sm pt-2 border-t border-[#D8C8AA]/15">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D8C8AA] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Pakistan Flagship (Placeholder)</p>
                    <p className="text-[#929292]">
                      Gulberg Boulevard Corridor, Lahore · Blue Area, Islamabad · Clifton, Karachi
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D8C8AA] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Concierge Telephone (Placeholder)</p>
                    <p className="text-[#929292]">PK: +92 (0) 42 0000 0001 · INTL: +971 4 000 0001</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#D8C8AA] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Electronic Mail (Placeholder)</p>
                    <p className="text-[#929292]">concierge@ferrado.example</p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#D8C8AA]/15">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D8C8AA] mb-3">
                  Official Channels
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-2.5 border border-[#D8C8AA]/25 text-[#D8C8AA] hover:bg-[#D8C8AA] hover:text-[#101010]"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="p-2.5 border border-[#D8C8AA]/25 text-[#D8C8AA] hover:bg-[#D8C8AA] hover:text-[#101010]"
                  >
                    <Youtube className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2.5 border border-[#D8C8AA]/25 text-[#D8C8AA] hover:bg-[#D8C8AA] hover:text-[#101010]"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
