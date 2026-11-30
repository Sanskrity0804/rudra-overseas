import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  ExternalLink,
  Globe,
  Landmark,
  MapPin,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { TextileMarquee } from '../components/TextileMarquee';
import { COMPANY_INFO, IMAGES, MEMBERSHIPS } from '../data/company';

const COUNCIL_BADGES: Record<string, string> = {
  texprocil: 'Cotton Textiles Council',
  srtepc: 'Manmade & Technical Textiles',
  epch: 'Handicrafts & Artisanal Exports',
  igcc: 'Indo-German Bilateral Chamber',
};

const COMPLIANCE_PILLARS = [
  {
    Icon: ShieldCheck,
    title: '100% AZO & PCP Free',
    body: 'Every organic fabric and finished garment adheres to strict European and global chemical-safety compliance.',
  },
  {
    Icon: Award,
    title: 'Ministry of Textiles Aegis',
    body: 'Verified exporter alignment with TEXPROCIL, SRTEPC (MATEXIL), and EPCH standards.',
  },
  {
    Icon: Globe,
    title: 'Indo-European Trade Desk',
    body: 'IGCC (AHK) membership paired with our branch office in Denmark for seamless European buyer coordination.',
  },
  {
    Icon: Truck,
    title: 'Door-to-Door Forwarding',
    body: 'Associated with our own forwarding agents for dependable customs documentation and international delivery.',
  },
];

export const Memberships: React.FC = () => {
  const [selectedId, setSelectedId] = useState<'all' | string>('all');

  const visibleMembers =
    selectedId === 'all'
      ? MEMBERSHIPS
      : MEMBERSHIPS.filter((member) => member.id === selectedId);

  return (
    <div>
      <HeroSection
        eyebrow="Recognised Trade Councils & Bilateral Chambers"
        title="Membership"
        subtitle="Rudra Overseas holds active membership with India’s premier textile export promotion councils and the Indo-German bilateral trade network."
        image={IMAGES.feelDifference}
        imageAlt="Handloom organic cotton and linen textiles accredited for international export"
      />

      {/* Oxblood Maroon Council Quick-Selector Crest Strip */}
      <section className="bg-[#6E0D0D] text-[#FAF5EC] border-b border-[#B3965E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {MEMBERSHIPS.map((member, idx) => {
              const active = selectedId === member.id;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setSelectedId((prev) => (prev === member.id ? 'all' : member.id))}
                  aria-pressed={active}
                  className={`text-left p-3.5 sm:p-4 border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                    active
                      ? 'bg-[#211C19] border-[#F6DFB0] shadow-md'
                      : 'bg-[#5A0A0A]/75 border-[#B3965E]/35 hover:bg-[#211C19]/75 hover:border-[#F6DFB0]/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F6DFB0] tabular-nums">
                      0{idx + 1} · {member.established}
                    </span>
                    <Award className="w-4 h-4 text-[#F6DFB0] shrink-0" strokeWidth={1.75} />
                  </div>
                  <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-white">
                    {member.acronym}
                  </p>
                  <p className="text-xs text-[#F5EFE6]/80 truncate">
                    {COUNCIL_BADGES[member.id] ?? member.fullName}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Institutional Cards Section */}
      <section className="py-16 sm:py-20 bg-[#E3D7C3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Official Accreditations"
              title="TEXPROCIL · SRTEPC · EPCH · IGCC (AHK)"
              subtitle="Select any council badge above or filter below to inspect official headquarters, ministry affiliations, and export relevance."
            />

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedId('all')}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                  selectedId === 'all'
                    ? 'bg-[#6E0D0D] text-white border-[#6E0D0D]'
                    : 'bg-[#FAF5EC] text-[#1C1917] border-[#C8B89E] hover:bg-[#F3E9D6]'
                }`}
              >
                Show All ({MEMBERSHIPS.length})
              </button>
              {MEMBERSHIPS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  className={`px-3.5 py-2 text-xs font-semibold tracking-wide border transition-colors cursor-pointer ${
                    selectedId === m.id
                      ? 'bg-[#6E0D0D] text-white border-[#6E0D0D]'
                      : 'bg-[#FAF5EC] text-[#1C1917] border-[#C8B89E] hover:bg-[#F3E9D6]'
                  }`}
                >
                  {m.acronym.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 lg:gap-8 ${
              visibleMembers.length === 1 ? 'max-w-3xl mx-auto' : 'lg:grid-cols-2'
            }`}
          >
            {visibleMembers.map((member) => {
              const globalIdx = MEMBERSHIPS.findIndex((m) => m.id === member.id);
              return (
                <motion.article
                  key={member.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.38,
                    delay: globalIdx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group bg-[#FAF5EC] border border-[#C8B89E] hover:border-[#6E0D0D]/60 flex flex-col justify-between shadow-[0_10px_28px_-12px_rgba(28,25,23,0.14)] hover:shadow-[0_22px_42px_-16px_rgba(28,25,23,0.22)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  <div>
                    {/* Dark Espresso & Gold Institutional Crest Header */}
                    <div className="relative bg-[#211C19] text-[#FAF5EC] px-6 sm:px-8 py-6 border-b-2 border-[#B3965E]/65 overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[#6E0D0D]/35 blur-2xl"
                      />
                      <div className="relative flex flex-wrap items-start justify-between gap-3 sm:gap-4">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6DFB0] mb-1 tabular-nums">
                            0{globalIdx + 1} · {COUNCIL_BADGES[member.id] ?? 'Trade Council'}
                          </p>
                          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                            {member.acronym}
                          </h2>
                          <p className="mt-1 font-serif text-base sm:text-lg text-[#F5EFE6]/90 leading-snug">
                            {member.fullName}
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#6E0D0D] border border-[#B3965E]/60 text-xs font-semibold text-[#F6DFB0] whitespace-nowrap shrink-0 tabular-nums">
                          <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} />
                          <span>{member.established}</span>
                        </span>
                      </div>
                    </div>

                    {/* Warm Ivory Body */}
                    <div className="p-6 sm:p-8">
                      <dl className="space-y-2.5 text-xs sm:text-sm text-[#2C2825]">
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-0.5" strokeWidth={1.75} />
                          <div>
                            <dt className="sr-only">Headquarters</dt>
                            <dd>
                              <span className="font-semibold text-[#1C1917]">Headquarters:</span>{' '}
                              {member.headquarters}
                            </dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Landmark className="w-4 h-4 text-[#6E0D0D] shrink-0 mt-0.5" strokeWidth={1.75} />
                          <div>
                            <dt className="sr-only">Affiliation</dt>
                            <dd>
                              <span className="font-semibold text-[#1C1917]">Aegis / Network:</span>{' '}
                              {member.affiliation}
                            </dd>
                          </div>
                        </div>
                      </dl>

                      <p className="mt-5 text-sm leading-relaxed text-[#2C2825]">
                        {member.scope}
                      </p>

                      <div className="mt-5 p-4 bg-[#F3E9D6] border-l-3 border-l-[#6E0D0D] border-y border-r border-[#C8B89E]/80">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E0D0D] mb-1 flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2} />
                          <span>Export Relevance for Buyers</span>
                        </p>
                        <p className="text-xs sm:text-sm leading-relaxed text-[#1C1917]">
                          {member.relevanceToRudra}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Official Website Footer */}
                  <div className="px-6 sm:px-8 py-4 bg-[#F7F0E3] border-t border-[#C8B89E]/75 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#6E5945] font-medium">
                      <Building2 className="w-3.5 h-3.5 text-[#6E0D0D]" />
                      <span>Official Council Portal</span>
                    </span>
                    <a
                      href={member.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FAF5EC] border border-[#C8B89E] hover:border-[#6E0D0D] hover:bg-[#6E0D0D] hover:text-white text-xs font-semibold text-[#6E0D0D] transition-colors break-all sm:whitespace-nowrap"
                    >
                      <span>{member.websiteLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Moving Botanical Fabrics & Artisan Crafts Ribbon */}
      <TextileMarquee />

      {/* Export Compliance & Trade Corridor Highlights */}
      <section className="py-16 sm:py-20 bg-[#EDE6D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="International Trade Standards"
            title="How Our Memberships Protect Global Buyers"
            subtitle="Institutional accreditation paired with ethical Kolkata manufacturing and dedicated international forwarding."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {COMPLIANCE_PILLARS.map(({ Icon, title, body }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 bg-[#FAF5EC] border border-[#C8B89E] border-t-2 border-t-[#6E0D0D] hover:-translate-y-1 hover:shadow-md transition-all duration-300 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-5 h-5 text-[#6E0D0D]" strokeWidth={1.75} />
                  <span className="font-serif italic text-base text-[#B3965E] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">{title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#2C2825]">{body}</p>
              </motion.div>
            ))}
          </div>

          {/* Material Safety Assurance Banner */}
          <div className="relative overflow-hidden bg-[#6E0D0D] text-[#FAF5EC] border border-[#B3965E]/45 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_18px_40px_-16px_rgba(28,25,23,0.4)]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F6DFB0]">
                Material Safety Assurance
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white">
                {COMPANY_INFO.sustainability.chemicalStatement}
              </h2>
              <p className="text-sm text-[#F5EFE6]/90">
                Dedicated forwarding agent association and door-to-door export logistics from Kolkata, India.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider bg-[#FAF5EC] text-[#1C1917] hover:bg-[#F3E9D6] transition-colors whitespace-nowrap shrink-0 shadow-md"
            >
              <span>Contact Export Desk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
