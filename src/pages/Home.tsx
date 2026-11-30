import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Globe, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import { VideoHero } from '../components/VideoHero';
import { SectionHeading } from '../components/SectionHeading';
import { FeaturedCarousel } from '../components/FeaturedCarousel';
import { TextileMarquee } from '../components/TextileMarquee';
import { ResilientImage } from '../components/ResilientImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { COMPANY_INFO, FABRIC_MATERIALS, IMAGES, MEMBERSHIPS } from '../data/company';
import { PRODUCTS } from '../data/products';

const SHOWCASE_IDS = new Set([
  'scarves-style-01',
  'jute-bags-style-01',
  'beach-mats-style-01',
  'scrunchies-style-01',
  'shawls-style-01',
  'beach-wear-style-01',
  'scarves-style-02',
  'jute-bags-style-02',
  'shawls-style-02',
]);

export const Home: React.FC = () => {
  const showcaseProducts = PRODUCTS.filter((p) => SHOWCASE_IDS.has(p.id));

  return (
    <div>
      {/* B. Cinematic Hero Section (Video with Atelier Fallback) */}
      <VideoHero />

      {/* B2. Heritage & Export Credentials Strip */}
      <section id="heritage-strip" className="bg-[#6E0D0D] text-[#FAF5EC] border-y border-[#B3965E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:divide-x lg:divide-[#F6DFB0]/25">
            <div className="lg:pr-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6DFB0]">
                Parent Heritage
              </p>
              <p className="mt-1 font-serif text-lg sm:text-xl lg:text-2xl font-medium text-white">
                Since {COMPANY_INFO.parentEstablished} · Bhagwati Group
              </p>
            </div>
            <div className="lg:px-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6DFB0]">
                Safety Standard
              </p>
              <p className="mt-1 font-serif text-lg sm:text-xl lg:text-2xl font-medium text-white">
                100% AZO &amp; PCP Free
              </p>
            </div>
            <div className="lg:px-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6DFB0]">
                Global Reach
              </p>
              <p className="mt-1 font-serif text-lg sm:text-xl lg:text-2xl font-medium text-white">
                India &amp; Denmark Offices
              </p>
            </div>
            <div className="lg:pl-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6DFB0]">
                Export Councils
              </p>
              <p className="mt-1 font-serif text-lg sm:text-xl lg:text-2xl font-medium text-white">
                TEXPROCIL · SRTEPC · EPCH · IGCC
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Company Introduction */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#EDE6D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between"
            >
              <div>
                <SectionHeading
                  eyebrow={`Presented by ${COMPANY_INFO.presentedBy} · Since ${COMPANY_INFO.parentEstablished}`}
                  title="Rooted in Heritage, Built for Global Trade"
                  framed
                />

                <div className="mt-8 space-y-4 text-base leading-relaxed text-[#2C2825] max-w-2xl">
                  {COMPANY_INFO.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Clean Typographic Office Network Strip */}
              <div className="mt-10 pt-8 border-t border-[#C8B89E]">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E0D0D] mb-4">
                  Head Office &amp; Global Branch Network
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {COMPANY_INFO.branches.map((branch) => (
                    <div
                      key={branch.city}
                      className="p-3.5 bg-[#FAF5EC] border border-[#C8B89E] hover:border-[#6E0D0D]/70 transition-colors space-y-0.5 last:col-span-2 sm:last:col-span-1 shadow-xs"
                    >
                      <p className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917]">
                        {branch.city}
                      </p>
                      <p className="text-[11px] text-[#6E5945] font-medium">{branch.type}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E0D0D] hover:text-[#4F0808] transition-colors"
                  >
                    <span>Read Our Full Story</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </Link>
                  <Link
                    to="/membership"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#1C1917] hover:text-[#6E0D0D] transition-colors"
                  >
                    <span>View Membership</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="h-full min-h-[240px] sm:min-h-[340px] border border-[#B3965E]/70 p-2.5 sm:p-3 bg-[#FAF5EC] shadow-[0_14px_34px_-14px_rgba(28,25,23,0.16)]">
                <div className="h-full w-full overflow-hidden">
                  <ResilientImage
                    src={IMAGES.kolkataHeritage}
                    alt="Heritage architecture near B.B.D. Bagh in Kolkata, home of Rudra Overseas"
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full min-h-[220px] sm:min-h-[320px]"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* D. Featured Products */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#E3D7C3] border-y border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Export Catalogue Preview"
              title="Crafted Apparel, Scarves & Natural Carryalls"
              subtitle="Explore our six signature export categories: Scarves, Jute Bags, Beach Mats, Scrunchies, Shawls, and Beach Wear."
            />
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-[#1C1917] text-[#FAF5EC] hover:bg-[#6E0D0D] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
          </div>

          <FeaturedCarousel products={showcaseProducts} />
        </div>
      </section>

      {/* D2. Moving Organic Fibers & Craft Techniques Ribbon */}
      <TextileMarquee />

      {/* E. Sustainability Highlights ("The Green Thread") */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#211C19] text-[#FAF5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] sm:min-h-[340px] border border-[#B3965E]/55 bg-[#2B2420] p-2.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.55)]">
                <ResilientImage
                  src={IMAGES.botanicalFibers}
                  alt="100% organic cotton, flax linen, bamboo, rose petals, and eucalyptus botanical fibers"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full min-h-[220px] sm:min-h-[320px]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <SectionHeading
                  eyebrow="Sustainability & Material Integrity"
                  title="The Green Thread"
                  subtitle={COMPANY_INFO.sustainability.statement}
                  dark
                />

                <div className="mt-6 inline-block px-4 py-2 bg-[#6E0D0D] border border-[#B3965E]/45 text-[#FAF5EC] text-xs font-semibold tracking-wider uppercase">
                  {COMPANY_INFO.sustainability.chemicalStatement}
                </div>

                <ul className="mt-7 space-y-3">
                  {COMPANY_INFO.sustainability.pillars.map((pillar) => (
                    <li
                      key={pillar}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#F5EFE6]"
                    >
                      <Check className="w-4 h-4 text-[#F6DFB0] shrink-0 mt-1" strokeWidth={2} />
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#B3965E]/30">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F6DFB0] mb-3">
                  13 Natural &amp; Botanical Fabrics
                </p>
                <p className="text-sm leading-relaxed text-[#EAE8E3]/85">
                  {FABRIC_MATERIALS.map((f) => f.name).join(' · ')}
                </p>
                <Link
                  to="/products"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#F6DFB0] hover:text-white transition-colors"
                >
                  <span>Explore Product Collections</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. Manufacturing & Facilities Highlights */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#EDE6D8] border-t border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Manufacturing & Global Logistics"
                title="Thoughtful Craftsmanship, Door-to-Door Reliability"
                subtitle={COMPANY_INFO.feelTheDifference.body}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                {[
                  {
                    Icon: ShieldCheck,
                    title: '100% AZO & PCP Free',
                    body: 'Skin-friendly, chemical-free production adhering to strict international textile safety benchmarks.',
                  },
                  {
                    Icon: Truck,
                    title: 'Door-to-Door Export',
                    body: 'Associated with our own forwarding agents for dependable international dispatch and customs coordination.',
                  },
                  {
                    Icon: Leaf,
                    title: 'Hand-Operated Precision',
                    body: 'Skilled artisans working with best-quality hand-operated machines that preserve natural fabric comfort.',
                  },
                  {
                    Icon: Globe,
                    title: 'Council Memberships',
                    body: `Member of ${MEMBERSHIPS.map((m) => m.acronym).join(', ')}.`,
                  },
                ].map(({ Icon, title, body }, idx) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="p-5 bg-[#FAF5EC] border border-[#C8B89E] border-t-2 border-t-[#6E0D0D] hover:-translate-y-0.5 hover:shadow-md transition-all space-y-2"
                  >
                    <Icon className="w-5 h-5 text-[#6E0D0D]" strokeWidth={1.75} />
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917]">{title}</h3>
                    <p className="text-xs leading-relaxed text-[#2C2825]">{body}</p>
                  </motion.div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/factory-details"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#6E0D0D] hover:text-[#4F0808] transition-colors"
                >
                  <span>Explore Factory Details &amp; Quality Assurance</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-[#B3965E]/70 bg-[#FAF5EC] p-2.5 shadow-[0_14px_34px_-14px_rgba(28,25,23,0.14)]">
                <div className="aspect-[16/10] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.manufacturingFloor}
                    alt="Rudra Overseas ethical garment manufacturing floor and artisan quality assurance"
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. Final CTA */}
      <section className="py-16 sm:py-20 bg-[#6E0D0D] text-[#FAF5EC] border-t border-[#B3965E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F6DFB0] mb-3">
              International Trade &amp; Bespoke Sourcing
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-white leading-tight">
              Partner with Rudra Overseas for Sustainable Indian Textiles
            </h2>
            <p className="mt-3 text-base text-[#F5EFE6] leading-relaxed">
              Connect directly with our Kolkata export desk for custom sampling, fabric swatches, and wholesale garment specifications.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#F6DFB0] tabular-nums">
              {COMPANY_INFO.contact.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="hover:text-white transition-colors underline underline-offset-4 decoration-[#F6DFB0]/40"
                >
                  {phone.display}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full lg:w-auto shrink-0">
            <Link
              to="/products"
              className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider bg-[#FAF5EC] text-[#1C1917] hover:bg-[#F3E9D6] transition-colors whitespace-nowrap"
            >
              Browse Catalogue
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3.5 text-xs font-semibold uppercase tracking-wider border border-[#FAF5EC]/60 text-[#FAF5EC] hover:bg-[#FAF5EC]/10 transition-colors whitespace-nowrap"
            >
              Contact Export Desk
            </Link>
            <WhatsAppButton
              label="WhatsApp Enquiry"
              variant="subtle"
              className="py-3.5 px-6 uppercase tracking-wider justify-center"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
