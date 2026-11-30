import React, { useState } from 'react';
import { CheckCircle2, Globe, Mail, MapPin, Phone, Send } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { COMPANY_INFO, IMAGES } from '../data/company';

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  category: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  category: 'Scarves',
  message: '',
};

export const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && form.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid contact number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include brief details about your enquiry (minimum 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedData(form);
      setForm(INITIAL_FORM);
    }
  };

  return (
    <div>
      <HeroSection
        eyebrow="Reach Out At"
        title="Contact Rudra Overseas"
        subtitle="Connect with our Kolkata head office and export merchandising desk for product catalogues, bespoke sampling, and international trade enquiries."
        image={IMAGES.kolkataHeritage}
        imageAlt="Kolkata heritage architecture near Rudra Overseas head office at 22 Strand Road"
      />

      <section className="py-16 sm:py-20 bg-[#E3D7C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF5EC] border border-[#C8B89E] border-t-2 border-t-[#6E0D0D] p-5 sm:p-8 space-y-6 shadow-[0_10px_28px_-14px_rgba(28,25,23,0.12)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E0D0D] mb-1">
                  Head Office
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
                  {COMPANY_INFO.name}
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#1C1917]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-1" />
                  <address className="not-italic leading-relaxed text-[#2C2825]">
                    {COMPANY_INFO.contact.addressLine1}
                    <br />
                    {COMPANY_INFO.contact.addressLine2}
                    <br />
                    {COMPANY_INFO.contact.cityStatePin}
                    <br />
                    {COMPANY_INFO.contact.country}
                  </address>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#C8BFB0]/50">
                  <Phone className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-1" />
                  <div className="space-y-1.5">
                    {COMPANY_INFO.contact.phones.map((phone) => (
                      <div key={phone.display}>
                        <a
                          href={phone.href}
                          className="font-medium text-[#1C1917] hover:text-[#6E0D0D] transition-colors tabular-nums"
                        >
                          {phone.display}
                        </a>
                        <span className="block text-xs text-[#6E5945]">{phone.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#C8BFB0]/50">
                  <Mail className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-1" />
                  <div className="space-y-1">
                    {COMPANY_INFO.contact.emails.map((email) => (
                      <a
                        key={email.display}
                        href={email.href}
                        className="block font-medium text-[#1C1917] hover:text-[#6E0D0D] transition-colors break-all"
                      >
                        {email.display}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#C8BFB0]/50">
                  <Globe className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#1C1917]">{COMPANY_INFO.contact.website}</p>
                    <p className="text-xs text-[#2C2825] mt-1">
                      Branches: {COMPANY_INFO.branches.map((b) => b.city).join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <WhatsAppButton
                  label="Message Us on WhatsApp"
                  className="w-full py-3"
                />
              </div>
            </div>

            {/* Social & Marketplace Presence */}
            <div className="bg-[#FAF5EC] border border-[#C8B89E] p-6 shadow-[0_6px_20px_-12px_rgba(28,25,23,0.08)]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E0D0D] mb-3">
                Brand &amp; Marketplace Channels
              </p>
              <div className="flex flex-wrap gap-2 text-xs text-[#1C1917]">
                {COMPANY_INFO.contact.platforms.map((platform, idx) => (
                  <React.Fragment key={platform}>
                    <span className="font-medium">{platform}</span>
                    {idx < COMPANY_INFO.contact.platforms.length - 1 && (
                      <span aria-hidden="true" className="text-[#6E5945]">·</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Frontend-Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAF5EC] border border-[#C8B89E] border-t-2 border-t-[#B3965E] p-5 sm:p-10 shadow-[0_10px_28px_-14px_rgba(28,25,23,0.12)]">
              <SectionHeading
                eyebrow="Direct Trade Enquiry"
                title="Send an Enquiry Preview"
                subtitle="Complete the form below to validate and preview your export enquiry summary, or connect instantly via WhatsApp."
                className="mb-8"
              />

              {submittedData ? (
                <div
                  role="status"
                  className="bg-[#EDE6D8] border border-[#6E0D0D]/55 p-5 sm:p-8 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#6E0D0D] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                        Enquiry Validated &amp; Ready
                      </h3>
                      <p className="text-sm text-[#2C2825] mt-1">
                        Thank you, {submittedData.name}. Your enquiry preview has been prepared below. For immediate response, forward directly via email or WhatsApp.
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#C8BFB0]/70 text-sm border-y border-[#C8BFB0]/70">
                    <div className="py-2.5 flex flex-wrap justify-between gap-2 sm:gap-4">
                      <dt className="text-[#6E5945] font-medium">Contact Name</dt>
                      <dd className="text-[#1C1917] font-medium text-right">{submittedData.name}</dd>
                    </div>
                    {submittedData.company && (
                      <div className="py-2.5 flex flex-wrap justify-between gap-2 sm:gap-4">
                        <dt className="text-[#6E5945] font-medium">Company</dt>
                        <dd className="text-[#1C1917] text-right">{submittedData.company}</dd>
                      </div>
                    )}
                    <div className="py-2.5 flex flex-wrap justify-between gap-2 sm:gap-4">
                      <dt className="text-[#6E5945] font-medium">Email</dt>
                      <dd className="text-[#1C1917] text-right break-all">{submittedData.email}</dd>
                    </div>
                    <div className="py-2.5 flex flex-wrap justify-between gap-2 sm:gap-4">
                      <dt className="text-[#6E5945] font-medium">Category</dt>
                      <dd className="text-[#1C1917] text-right">{submittedData.category}</dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="text-[#6E5945] font-medium mb-1">Enquiry Details</dt>
                      <dd className="text-[#2C2825] leading-relaxed">{submittedData.message}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <WhatsAppButton
                      productName={`${submittedData.category} (${submittedData.company || submittedData.name})`}
                      label="Send via WhatsApp"
                    />
                    <a
                      href={`mailto:info@rudraoverseas.net?subject=${encodeURIComponent(
                        `Trade Enquiry: ${submittedData.category}`
                      )}&body=${encodeURIComponent(
                        `Name: ${submittedData.name}\nCompany: ${submittedData.company}\nPhone: ${submittedData.phone}\n\n${submittedData.message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border border-[#1C1917]/30 text-[#1C1917] hover:border-[#6E0D0D] hover:text-[#6E0D0D] transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="px-4 py-2.5 text-xs font-medium text-[#6E5945] hover:text-[#1C1917] cursor-pointer"
                    >
                      Edit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-2">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F3E9D6]/65 border border-[#C8B89E] text-[#1C1917] focus:outline-none focus:border-[#6E0D0D]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#6E0D0D]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-2">
                        Company / Brand Name
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Optional organisation name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F3E9D6]/65 border border-[#C8B89E] text-[#1C1917] focus:outline-none focus:border-[#6E0D0D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-2">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F3E9D6]/65 border border-[#C8B89E] text-[#1C1917] focus:outline-none focus:border-[#6E0D0D]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#6E0D0D]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-2">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 or international code"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F3E9D6]/65 border border-[#C8B89E] text-[#1C1917] focus:outline-none focus:border-[#6E0D0D]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#6E0D0D]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-category" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-2">
                      Product / Fabric Interest
                    </label>
                    <select
                      id="contact-category"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F3E9D6]/65 border border-[#C8B89E] text-[#1C1917] focus:outline-none focus:border-[#6E0D0D]"
                    >
                      <option>Scarves</option>
                      <option>Jute Bags</option>
                      <option>Beach Mats</option>
                      <option>Scrunchies</option>
                      <option>Shawls</option>
                      <option>Beach Wear</option>
                      <option>Organic Fabric Swatches</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#1C1917] mb-2">
                      Message &amp; Requirements *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share product categories, preferred organic fabrics, target destination, or sampling requirements..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F3E9D6]/65 border border-[#C8B89E] text-[#1C1917] focus:outline-none focus:border-[#6E0D0D]"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#6E0D0D]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider bg-[#6E0D0D] text-[#F5F3EE] hover:bg-[#4F0808] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Preview Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Location Section */}
      <section className="py-14 sm:py-16 bg-[#EDE6D8] border-t border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E5945]">
                Kolkata Head Office Map
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1917] mt-1">
                22 Strand Road, Near B.B.D. Bagh, Kolkata - 700001
              </h2>
            </div>
            <a
              href="https://maps.google.com/?q=22+Strand+Road+BBD+Bagh+Kolkata+700001"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold uppercase tracking-wider text-[#6E0D0D] hover:underline whitespace-nowrap"
            >
              Open in Google Maps
            </a>
          </div>

          <div className="w-full h-[260px] sm:h-[340px] lg:h-[380px] border border-[#B3965E]/70 bg-[#FAF5EC] p-2 shadow-[0_14px_34px_-14px_rgba(28,25,23,0.16)] overflow-hidden">
            <iframe
              title="Rudra Overseas Head Office Location — 22 Strand Road, B.B.D. Bagh, Kolkata"
              src="https://maps.google.com/maps?q=22%20Strand%20Road%20BBD%20Bagh%20Kolkata%20700001&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
