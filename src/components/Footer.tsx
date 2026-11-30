import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/company';

const QUICK_LINKS = [
  { to: '/', label: 'Introduction' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/factory-details', label: 'Factory Details' },
  { to: '/membership', label: 'Membership' },
  { to: '/team', label: 'Our Team' },
  { to: '/contact', label: 'Contact' },
];

const PRODUCT_CATEGORIES = [
  { label: 'Scarves', category: 'Scarves' },
  { label: 'Jute Bags', category: 'Jute Bags' },
  { label: 'Beach Mats', category: 'Beach Mats' },
  { label: 'Scrunchies', category: 'Scrunchies' },
  { label: 'Shawls', category: 'Shawls' },
  { label: 'Beach Wear', category: 'Beach Wear' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1C1917] text-[#EAE8E3] border-t-2 border-[#B3965E]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Company Introduction */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo size="md" inverted />
            </Link>
            <p className="font-serif italic text-lg text-[#D8C5A0]">
              “{COMPANY_INFO.tagline}”
            </p>
            <p className="text-sm leading-relaxed text-[#EAE8E3]/75 max-w-sm">
              Established under the Bhagwati Group of Companies (since 1997), Rudra Overseas exports 100% organic, AZO &amp; PCP free textiles and artisanal apparel from Kolkata to global markets.
            </p>
            <div className="pt-2">
              <p className="text-xs uppercase tracking-[0.16em] text-[#D8C5A0] mb-2.5">
                Marketplace &amp; Brand Presence
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-[#EAE8E3]/75">
                {COMPANY_INFO.contact.platforms.map((platform, idx) => (
                  <span key={platform} className="inline-flex items-center gap-3">
                    <span>{platform}</span>
                    {idx < COMPANY_INFO.contact.platforms.length - 1 && (
                      <span aria-hidden="true" className="text-[#6E5945]">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-xl font-medium text-[#F5F3EE]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#EAE8E3]/75 hover:text-[#D8C5A0] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-xl font-medium text-[#F5F3EE]">
              Product Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.label}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat.category)}`}
                    className="text-[#EAE8E3]/75 hover:text-[#D8C5A0] transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-xl font-medium text-[#F5F3EE]">
              Reach Out At
            </h3>
            <div className="space-y-3.5 text-sm text-[#EAE8E3]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D8C5A0] shrink-0 mt-1" strokeWidth={1.75} />
                <address className="not-italic leading-relaxed">
                  {COMPANY_INFO.contact.addressLine1}
                  <br />
                  {COMPANY_INFO.contact.addressLine2}
                  <br />
                  {COMPANY_INFO.contact.cityStatePin} {COMPANY_INFO.contact.country}
                </address>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D8C5A0] shrink-0 mt-1" strokeWidth={1.75} />
                <div className="space-y-1">
                  {COMPANY_INFO.contact.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="block hover:text-[#D8C5A0] transition-colors tabular-nums"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D8C5A0] shrink-0 mt-1" strokeWidth={1.75} />
                <div className="space-y-1">
                  {COMPANY_INFO.contact.emails.map((email) => (
                    <a
                      key={email.display}
                      href={email.href}
                      className="block hover:text-[#D8C5A0] transition-colors break-all"
                    >
                      {email.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-[#6E5945]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EAE8E3]/60">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} · Presented by{' '}
            {COMPANY_INFO.presentedBy} ({COMPANY_INFO.parentCompany}, Est.{' '}
            {COMPANY_INFO.parentEstablished})
          </p>
          <p>Kolkata · Delhi · Noida · Mumbai · Denmark</p>
        </div>
      </div>
    </footer>
  );
};
