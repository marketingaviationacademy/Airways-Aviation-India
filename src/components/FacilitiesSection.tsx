import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { FacilityPhotoItem } from '../types/academy';

interface FacilitiesSectionProps {
  facilities: FacilityPhotoItem[];
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({ facilities }) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev !== null ? (prev + 1) % facilities.length : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev !== null ? (prev - 1 + facilities.length) % facilities.length : null
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, facilities.length]);

  const activePhoto = lightboxIdx !== null ? facilities[lightboxIdx] : null;

  return (
    <section id="facilities" className="py-20 lg:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E] mb-3">
            Campus & Facilities
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            EXPERIENCE OUR TRAINING ENVIRONMENT
          </h2>
          <p className="mt-2.5 text-[15px] text-neutral-600">
            Ground school classrooms, simulator bays, and international flight training infrastructure.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: (idx % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-64 text-left rounded-lg border border-neutral-200 bg-neutral-900 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute top-3 right-3 w-8 h-8 rounded bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-300">
                  {item.category}
                </p>
                <h3 className="mt-1 text-base font-bold text-white">
                  {item.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      {activePhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="max-w-5xl w-full bg-white rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-neutral-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-[#C8102E]">
                  {activePhoto.category}
                </span>
                <h3 className="text-base font-bold text-neutral-900">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="p-2 rounded text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-neutral-950 max-h-[68vh] overflow-hidden flex items-center justify-center">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[68vh] object-contain"
              />
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4 bg-white">
              <p className="text-sm text-neutral-700">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + facilities.length) % facilities.length
                    )
                  }
                  className="p-2 rounded border border-neutral-200 hover:bg-neutral-100 cursor-pointer"
                  aria-label="Previous facility image"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold text-neutral-500 tabular-nums px-1">
                  {lightboxIdx + 1} / {facilities.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % facilities.length)
                  }
                  className="p-2 rounded border border-neutral-200 hover:bg-neutral-100 cursor-pointer"
                  aria-label="Next facility image"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
