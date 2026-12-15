import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { HeroContent } from '../types/academy';

interface HeroSectionProps {
  hero: HeroContent;
  onEnquireClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ hero, onEnquireClick }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[560px] lg:min-h-[640px] flex items-center bg-neutral-900 overflow-hidden"
    >
      <div className="absolute inset-0 bg-neutral-900">
        {!imgFailed && hero.backgroundImage && (
          <img
            src={hero.backgroundImage}
            alt="Airways Aviation twin-engine training aircraft in flight"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        )}
        <div
          className="absolute inset-0 bg-black/50"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-neutral-200 mb-3">
            {hero.campusTag}
          </p>

          <h1
            className="text-[clamp(2rem,3.6vw,3.125rem)] font-bold text-white leading-[1.12] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {hero.headline}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-neutral-100 leading-relaxed max-w-lg">
            {hero.supportingText}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onEnquireClick}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#C8102E] hover:bg-[#A30D25] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Enquire Now
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href="#courses"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/40 rounded transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore Courses
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
