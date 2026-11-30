import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO, IMAGES } from '../data/company';
import { ResilientImage } from './ResilientImage';

interface VideoHeroProps {
  videoSrc?: string;
}

export const VideoHero: React.FC<VideoHeroProps> = ({
  videoSrc = '/assets/videos/Home_page_video.mp4',
}) => {
  const [videoAvailable, setVideoAvailable] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  return (
    <section
      aria-label="Rudra Overseas Hero"
      className="relative w-full min-h-[68vh] sm:min-h-[78vh] lg:min-h-[86vh] flex items-end overflow-hidden bg-[#1C1917]"
    >
      {/* Background Video with Ambient-Drifting Atelier Image Fallback */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full"
        >
          <ResilientImage
            src={IMAGES.heroAtelier}
            alt="Rudra Overseas sustainable textile atelier in Kolkata"
            loading="eager"
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />
        </motion.div>

        {videoAvailable && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={IMAGES.heroAtelier}
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onError={() => {
              setVideoAvailable(false);
              setVideoReady(false);
            }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <source
              src={videoSrc}
              type="video/mp4"
              onError={() => {
                setVideoAvailable(false);
                setVideoReady(false);
              }}
            />
          </video>
        )}

        {/* Strong Multi-Stop Editorial Scrim for crisp WCAG AA+ contrast over bright video frames */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#14110F]/95 via-[#14110F]/68 to-[#14110F]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#14110F]/75 via-[#14110F]/35 to-transparent"
        />
      </div>

      {/* Hero Editorial Foreground */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.35rem] font-semibold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] leading-[1.05]">
            RUDRA OVERSEAS
          </h1>

          <p className="mt-3 sm:mt-4 font-serif italic text-lg sm:text-2xl md:text-[1.75rem] text-[#F5EFE6] drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)] leading-snug max-w-2xl">
            “{COMPANY_INFO.tagline}”
          </p>

          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase bg-[#6E0D0D] text-white hover:bg-[#4F0808] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
