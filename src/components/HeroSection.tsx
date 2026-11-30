import React from 'react';
import { motion } from 'motion/react';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  children,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#1C1917] text-[#F5F3EE] border-b border-[#B3965E]/30">
      {/* Subtle Architectural Drifting Radial Glow */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -18, 0], y: [0, 14, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#6E0D0D]/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 22, 0], y: [0, -12, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-32 left-1/4 w-[420px] h-[420px] rounded-full bg-[#B3965E]/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-22">
        {image ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-4 sm:space-y-5"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="w-6 sm:w-8 h-[1.5px] bg-[#B3965E] shrink-0" />
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#F6DFB0]">
                  {eyebrow}
                </p>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.65rem] font-medium tracking-tight text-white leading-[1.08]">
                {title}
              </h1>

              <p className="text-sm sm:text-lg leading-relaxed text-[#EAE8E3]/85 max-w-2xl">
                {subtitle}
              </p>

              {children && <div className="pt-2">{children}</div>}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="group p-2 border border-[#B3965E]/40 bg-[#292524]/80 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]">
                <div className="aspect-[16/10] overflow-hidden bg-[#1C1917]">
                  <ResilientImage
                    src={image}
                    alt={imageAlt || title}
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    containerClassName="w-full h-full"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-4 sm:space-y-5"
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="w-6 sm:w-8 h-[1.5px] bg-[#B3965E] shrink-0" />
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#F6DFB0]">
                {eyebrow}
              </p>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.65rem] font-medium tracking-tight text-white leading-[1.08]">
              {title}
            </h1>
            <p className="text-sm sm:text-lg leading-relaxed text-[#EAE8E3]/85 max-w-2xl">
              {subtitle}
            </p>
            {children && <div className="pt-2">{children}</div>}
          </motion.div>
        )}
      </div>
    </section>
  );
};


