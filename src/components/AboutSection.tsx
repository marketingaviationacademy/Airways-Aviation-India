import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plane } from 'lucide-react';
import type { AboutContent } from '../types/academy';

interface AboutSectionProps {
  about: AboutContent;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ about }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="py-20 lg:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Concise Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E] mb-3">
              About Us
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight leading-snug"
              style={{ textWrap: 'balance' }}
            >
              {about.title}
            </h2>
            <p className="mt-2 text-sm font-semibold text-neutral-500">
              {about.subtitle}
            </p>

            <div className="mt-5 space-y-3.5 text-[15px] text-neutral-700 leading-relaxed">
              {about.paragraphs.slice(0, 2).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </motion.div>

          {/* Right Large Campus Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="group aspect-[16/10] rounded-lg overflow-hidden border border-neutral-200 bg-neutral-100">
              {!imgFailed && about.image ? (
                <img
                  src={about.image}
                  alt={about.imageCaption || 'Airways Aviation Academy Hyderabad Classroom'}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-neutral-500">
                  <Plane className="w-10 h-10 mb-3 text-[#C8102E]" />
                  <p className="text-sm font-semibold text-neutral-700">{about.subtitle}</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
