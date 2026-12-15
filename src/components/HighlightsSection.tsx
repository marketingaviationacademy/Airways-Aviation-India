import React from 'react';
import { motion } from 'motion/react';
import type { AcademyHighlightItem } from '../types/academy';

interface HighlightsSectionProps {
  highlights: AcademyHighlightItem[];
}

export const HighlightsSection: React.FC<HighlightsSectionProps> = ({ highlights }) => {
  return (
    <section id="highlights" className="py-20 lg:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E] mb-3">
            Training Philosophy
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            YOUR JOURNEY. OUR COMMITMENT.
          </h2>
          <p className="mt-2.5 text-[15px] text-neutral-600">
            Focused pilot education, multi-engine exposure, and structured mentorship from classroom to flight line.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-lg border border-neutral-200 bg-white overflow-hidden flex flex-col transition-colors hover:border-neutral-300"
            >
              {item.image && (
                <div className="h-48 bg-neutral-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-5 sm:p-6 flex-1">
                <p className="text-xs font-bold text-[#C8102E]">{item.category}</p>
                <h3 className="mt-1.5 text-base font-bold text-neutral-900 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
