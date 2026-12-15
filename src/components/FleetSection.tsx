import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, Plane, X } from 'lucide-react';
import type { FleetAircraftItem } from '../types/academy';

interface FleetSectionProps {
  fleet: FleetAircraftItem[];
  globalNote: string;
}

export const FleetSection: React.FC<FleetSectionProps> = ({ fleet, globalNote }) => {
  const [viewMode, setViewMode] = useState<Record<string, 'exterior' | 'cockpit'>>({});
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [galleryOpenIndex, setGalleryOpenIndex] = useState<number | null>(null);

  const galleryItems = fleet.flatMap((aircraft) => [
    {
      title: `${aircraft.modelName} — Flight Deck`,
      caption: aircraft.trainingPurpose,
      image: aircraft.cockpitImage,
    },
    {
      title: `${aircraft.modelName} — Exterior`,
      caption: aircraft.shortDescription,
      image: aircraft.exteriorImage,
    },
  ]);

  const currentGalleryItem =
    galleryOpenIndex !== null ? galleryItems[galleryOpenIndex] : null;
  const activeCarouselItem = galleryItems[carouselIndex] || galleryItems[0];

  return (
    <section id="fleet" className="py-20 lg:py-28 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E] mb-3">
              Flight Line
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              OUR AIRCRAFT FLEET
            </h2>
            <p className="mt-2.5 text-[15px] text-neutral-600">
              {globalNote}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setGalleryOpenIndex(carouselIndex)}
            className="self-start lg:self-auto px-5 py-2.5 text-xs font-bold text-neutral-900 bg-white border border-neutral-300 hover:border-[#C8102E] hover:text-[#C8102E] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Fleet Gallery ({galleryItems.length})
          </button>
        </motion.div>

        {/* Global Fleet vs Hyderabad Campus Distinction */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="rounded-lg border border-neutral-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C8102E]">
              Hyderabad Campus Training Pathway
            </p>
            <p className="mt-1.5 text-sm text-neutral-700 leading-relaxed">
              Ground school in Banjara Hills prepares cadets on Cessna 172 and Diamond DA40/DA42 operating procedures prior to international flight training.
            </p>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-900">
              Global Airways Aviation Group Fleet
            </p>
            <p className="mt-1.5 text-sm text-neutral-700 leading-relaxed">
              Over 100 aircraft and 15+ simulators operate across international bases in Europe, Australia, India, and partner flight academies.
            </p>
          </div>
        </motion.div>

        {/* 3-Card Fleet Showcase */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {fleet.map((aircraft, idx) => {
            const defaultMode =
              aircraft.id === 'single-engine-piston' || aircraft.id === 'multi-engine-piston'
                ? 'cockpit'
                : 'exterior';
            const activeView = viewMode[aircraft.id] || defaultMode;
            const activeImage =
              activeView === 'exterior' ? aircraft.exteriorImage : aircraft.cockpitImage;

            return (
              <motion.article
                key={aircraft.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white rounded-lg border border-neutral-200 overflow-hidden flex flex-col justify-between transition-colors hover:border-neutral-300"
              >
                <div>
                  <div className="relative h-60 bg-neutral-900 overflow-hidden">
                    <img
                      src={activeImage}
                      alt={`${aircraft.modelName} ${activeView} view`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-105"
                      onClick={() =>
                        setGalleryOpenIndex(idx * 2 + (activeView === 'exterior' ? 1 : 0))
                      }
                    />
                    <div className="absolute bottom-3 right-3 flex items-center gap-1 p-1 bg-white/95 rounded border border-neutral-200">
                      <button
                        type="button"
                        onClick={() =>
                          setViewMode((prev) => ({ ...prev, [aircraft.id]: 'cockpit' }))
                        }
                        className={`px-2.5 py-1 text-[11px] font-bold rounded transition-colors cursor-pointer ${
                          activeView === 'cockpit'
                            ? 'bg-[#C8102E] text-white'
                            : 'text-neutral-700 hover:text-neutral-900'
                        }`}
                      >
                        Cockpit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setViewMode((prev) => ({ ...prev, [aircraft.id]: 'exterior' }))
                        }
                        className={`px-2.5 py-1 text-[11px] font-bold rounded transition-colors cursor-pointer ${
                          activeView === 'exterior'
                            ? 'bg-[#C8102E] text-white'
                            : 'text-neutral-700 hover:text-neutral-900'
                        }`}
                      >
                        Exterior
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-bold text-[#C8102E]">{aircraft.scope}</p>
                    <h3 className="mt-1.5 text-lg font-bold text-neutral-900 leading-snug">
                      {aircraft.modelName}
                    </h3>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                      {aircraft.shortDescription}
                    </p>

                    <dl className="mt-5 pt-4 border-t border-neutral-200 space-y-2">
                      {aircraft.specifications.slice(0, 2).map((spec) => (
                        <div key={spec.label} className="flex justify-between gap-3 text-xs">
                          <dt className="font-semibold text-neutral-500">{spec.label}</dt>
                          <dd className="font-semibold text-neutral-900 text-right">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Fleet Image Gallery Carousel */}
        {activeCarouselItem && (
          <div className="mt-8 bg-white rounded-lg border border-neutral-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-neutral-200 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#C8102E]">
                  Fleet & Flight Deck Carousel
                </p>
                <p className="text-sm font-bold text-neutral-900 truncate">
                  {activeCarouselItem.title}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setCarouselIndex(
                      (carouselIndex - 1 + galleryItems.length) % galleryItems.length
                    )
                  }
                  className="p-2 rounded border border-neutral-200 hover:border-[#C8102E] hover:text-[#C8102E] transition-colors cursor-pointer"
                  aria-label="Previous carousel aircraft"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold text-neutral-500 tabular-nums px-1">
                  {carouselIndex + 1} / {galleryItems.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setCarouselIndex((carouselIndex + 1) % galleryItems.length)
                  }
                  className="p-2 rounded border border-neutral-200 hover:border-[#C8102E] hover:text-[#C8102E] transition-colors cursor-pointer"
                  aria-label="Next carousel aircraft"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-8 relative h-64 sm:h-80 bg-neutral-950 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeCarouselItem.image}
                    src={activeCarouselItem.image}
                    alt={activeCarouselItem.title}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover cursor-pointer"
                    onClick={() => setGalleryOpenIndex(carouselIndex)}
                  />
                </AnimatePresence>
                <button
                  type="button"
                  onClick={() => setGalleryOpenIndex(carouselIndex)}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-black/70 hover:bg-black/85 text-white text-xs font-semibold cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Expand
                </button>
              </div>

              <div className="lg:col-span-4 p-6 flex flex-col justify-between gap-5">
                <div>
                  <h3 className="text-base font-bold text-neutral-900">
                    {activeCarouselItem.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                    {activeCarouselItem.caption}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {galleryItems.map((gItem, gIdx) => (
                    <button
                      key={gItem.title}
                      type="button"
                      onClick={() => setCarouselIndex(gIdx)}
                      aria-label={`Select ${gItem.title}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        gIdx === carouselIndex ? 'w-6 bg-[#C8102E]' : 'w-2 bg-neutral-300 hover:bg-neutral-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Fleet Gallery Modal */}
      {currentGalleryItem && galleryOpenIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Aircraft Fleet Gallery"
          onClick={() => setGalleryOpenIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-200">
              <div className="flex items-center gap-2 text-sm font-bold text-neutral-900">
                <Plane className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
                <span>{currentGalleryItem.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setGalleryOpenIndex(null)}
                className="p-2 rounded text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer"
                aria-label="Close fleet gallery"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-neutral-950 aspect-video">
              <img
                src={currentGalleryItem.image}
                alt={currentGalleryItem.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4 bg-white">
              <p className="text-sm text-neutral-700">{currentGalleryItem.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setGalleryOpenIndex(
                      (galleryOpenIndex - 1 + galleryItems.length) % galleryItems.length
                    )
                  }
                  className="p-2 rounded border border-neutral-200 hover:bg-neutral-100 cursor-pointer"
                  aria-label="Previous fleet photo"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold text-neutral-500 tabular-nums px-1">
                  {galleryOpenIndex + 1} / {galleryItems.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setGalleryOpenIndex((galleryOpenIndex + 1) % galleryItems.length)
                  }
                  className="p-2 rounded border border-neutral-200 hover:bg-neutral-100 cursor-pointer"
                  aria-label="Next fleet photo"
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
