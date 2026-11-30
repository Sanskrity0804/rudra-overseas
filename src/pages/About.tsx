import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { ResilientImage } from '../components/ResilientImage';
import { COMPANY_INFO, IMAGES } from '../data/company';

export const About: React.FC = () => {
  return (
    <div>
      <HeroSection
        eyebrow={`About ${COMPANY_INFO.name}`}
        title="Legacy of Integrity, Guided by Compassion"
        subtitle="Established under the Bhagwati Group of Companies (since 1997), Rudra Overseas unites Kolkata's timeless textile craftsmanship with modern global export standards."
        image={IMAGES.kolkataHeritage}
        imageAlt="Kolkata heritage colonnade architecture near B.B.D. Bagh"
      />

      {/* Company Overview & Branches */}
      <section className="py-16 sm:py-20 bg-[#EDE6D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeading
                eyebrow={`${COMPANY_INFO.parentCompany} · Est. ${COMPANY_INFO.parentEstablished}`}
                title="Company Overview"
              />
              <div className="space-y-4 text-base leading-relaxed text-[#2C2825] max-w-2xl">
                {COMPANY_INFO.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FAF5EC] border border-[#C8B89E] border-t-2 border-t-[#6E0D0D] p-6 sm:p-8 shadow-[0_10px_28px_-14px_rgba(28,25,23,0.12)]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E0D0D] mb-5">
                Head Office &amp; Branch Presence
              </p>
              <ul className="divide-y divide-[#C8B89E]/60">
                {COMPANY_INFO.branches.map((branch) => (
                  <li
                    key={branch.city}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-2 sm:gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-[#6E0D0D] shrink-0" strokeWidth={1.75} />
                      <span className="font-serif text-xl font-semibold text-[#1C1917]">
                        {branch.city}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-[#6E5945]">
                      {branch.type} · {branch.country}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* City of Mother Teresa Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#E3D7C3] border-y border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between"
            >
              <div>
                <SectionHeading
                  eyebrow={COMPANY_INFO.kolkataStory.subheading}
                  title={COMPANY_INFO.kolkataStory.heading}
                  framed
                />

                <p className="mt-7 text-base leading-relaxed text-[#2C2825] max-w-2xl">
                  {COMPANY_INFO.kolkataStory.narrative}
                </p>

                <div className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E0D0D] mb-4">
                    Why Kolkata Matters to Us
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {COMPANY_INFO.kolkataStory.pillars.map((pillar) => (
                      <div
                        key={pillar}
                        className="flex items-start gap-2.5 p-4 bg-[#FAF5EC] border border-[#C8B89E]"
                      >
                        <Check className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-0.5" strokeWidth={2} />
                        <span className="text-sm font-medium text-[#1C1917]">{pillar}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-8 pt-6 border-t border-[#C8B89E] font-serif italic text-xl text-[#6E0D0D]">
                “{COMPANY_INFO.kolkataStory.closing}”
              </p>
            </motion.div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[240px] sm:min-h-[360px] border border-[#B3965E]/70 p-2.5 sm:p-3 bg-[#FAF5EC] shadow-[0_14px_34px_-14px_rgba(28,25,23,0.16)]">
                <ResilientImage
                  src={IMAGES.kolkataHeritage}
                  alt="Kolkata heritage sandstone colonnade near B.B.D. Bagh"
                  className="w-full h-full object-cover"
                  containerClassName="w-full h-full min-h-[220px] sm:min-h-[340px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Core Values */}
      <section className="py-16 sm:py-20 bg-[#6E0D0D] text-[#FAF5EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={COMPANY_INFO.secondaryTagline}
            title="Mission, Vision & Core Values"
            align="center"
            dark
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-[#FAF5EC] border border-[#B3965E]/50 border-l-4 border-l-[#B3965E] p-8 space-y-3 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.3)]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E0D0D]">
                Mission
              </p>
              <p className="font-serif text-2xl leading-relaxed text-[#1C1917]">
                “{COMPANY_INFO.mission}”
              </p>
            </div>

            <div className="bg-[#FAF5EC] border border-[#B3965E]/50 border-l-4 border-l-[#B3965E] p-8 space-y-3 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.3)]">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E0D0D]">
                Vision
              </p>
              <p className="font-serif text-2xl leading-relaxed text-[#1C1917]">
                “{COMPANY_INFO.vision}”
              </p>
            </div>
          </div>

          <div className="mt-8 bg-[#211C19] border border-[#B3965E]/40 text-[#FAF5EC] p-7 sm:p-8 shadow-[0_14px_32px_-12px_rgba(0,0,0,0.35)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F6DFB0] mb-6 text-center">
              Our Core Values
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {COMPANY_INFO.coreValues.map((val, idx) => (
                <div
                  key={val}
                  className="p-4 bg-[#2D2622] border border-[#B3965E]/30 text-center flex flex-col items-center justify-center gap-1.5"
                >
                  <span className="font-serif italic text-lg text-[#F6DFB0] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-lg font-medium text-white leading-snug">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feel The Difference */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#EDE6D8] border-t border-[#C8B89E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="border border-[#B3965E]/70 bg-[#FAF5EC] p-3 shadow-[0_14px_34px_-14px_rgba(28,25,23,0.16)]">
                <div className="aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.feelDifference}
                    alt="Folded hand-operated organic cotton and handloom linen textiles"
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow={COMPANY_INFO.feelTheDifference.label}
                title={COMPANY_INFO.feelTheDifference.title}
                framed
              />

              <p className="text-base sm:text-lg leading-relaxed text-[#2C2825]">
                {COMPANY_INFO.feelTheDifference.body}
              </p>

              <div className="pt-2 flex flex-wrap gap-5">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider bg-[#6E0D0D] text-[#F5F3EE] hover:bg-[#4F0808] transition-colors"
                >
                  <span>Explore Product Collections</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/factory-details"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider border border-[#1C1917]/30 text-[#1C1917] hover:border-[#6E0D0D] hover:text-[#6E0D0D] transition-colors"
                >
                  <span>Factory Details</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
