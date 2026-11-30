import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { BrandLogo } from '../components/BrandLogo';
import { COMPANY_INFO, IMAGES, TEAM_MEMBERS } from '../data/company';

export const Team: React.FC = () => {
  return (
    <div>
      <HeroSection
        eyebrow="The Green Thread"
        title="Our Leadership, Merchandising & Design Team"
        subtitle="Meet the dedicated professionals guiding product development, ethical sourcing, and international client partnerships from our Kolkata atelier."
        image={IMAGES.heroAtelier}
        imageAlt="Rudra Overseas Kolkata textile design and merchandising atelier"
      />

      <section className="py-16 sm:py-20 bg-[#E3D7C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={COMPANY_INFO.name}
            title="People Behind Every Thread"
            framed
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FAF5EC] border border-[#C8B89E] border-t-2 border-t-[#6E0D0D] flex flex-col justify-between shadow-[0_8px_24px_-12px_rgba(28,25,23,0.12)] hover:shadow-[0_18px_36px_-14px_rgba(28,25,23,0.18)] hover:-translate-y-0.5 transition-all duration-300"
              >
                {/* Luxury Dark Atelier Crest Header */}
                <div className="relative aspect-[16/10] bg-[#1C1917] border-b border-[#B3965E]/35 flex flex-col items-center justify-center p-8 overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(179,150,94,0.16)_0%,transparent_70%)]"
                  />
                  <div className="relative w-24 h-24 rounded-full border border-[#B3965E]/65 bg-[#292524] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-1.5 rounded-full border border-[#F6DFB0]/25"
                    />
                    <span className="font-serif text-3xl font-semibold tracking-wider text-[#F6DFB0]">
                      {member.initials}
                    </span>
                  </div>
                  <div className="relative mt-4 opacity-90">
                    <BrandLogo showWordmark={false} size="sm" inverted />
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E0D0D]">
                      {member.role}
                    </p>
                    <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#1C1917]">
                      {member.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#2C2825]">
                      {member.focus}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-14 bg-[#6E0D0D] text-[#FAF5EC] border border-[#B3965E]/45 p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-[0_14px_32px_-14px_rgba(28,25,23,0.35)]">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white">
                Connect Directly with Our Merchandising Desk
              </h3>
              <p className="text-sm text-[#F5EFE6]/90 mt-1.5">
                Reach our team in Kolkata for sample requests, fabric specifications, or buyer visits.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider bg-[#FAF5EC] text-[#1C1917] hover:bg-[#F3E9D6] transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
