import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Edit3 } from 'lucide-react';
import type { AlumniProfileItem } from '../types/academy';

interface AlumniSectionProps {
  alumni: AlumniProfileItem[];
  alumniNote: string;
  onOpenCmsTab: (tab: string) => void;
}

export const AlumniSection: React.FC<AlumniSectionProps> = ({
  alumni,
  alumniNote,
  onOpenCmsTab,
}) => {
  const [showAll, setShowAll] = useState(false);
  const visibleAlumni = showAll ? alumni : alumni.slice(0, 3);

  return (
    <section id="alumni" className="py-20 lg:py-28 bg-neutral-50 border-b border-neutral-200">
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
              Graduates
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              OUR ALUMNI – OUR PRIDE
            </h2>
            <p className="mt-2.5 text-[15px] text-neutral-600">
              {alumniNote}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenCmsTab('alumni')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-neutral-800 bg-white border border-neutral-300 hover:border-[#C8102E] hover:text-[#C8102E] rounded transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            Update Alumni
          </button>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleAlumni.map((person, idx) => (
            <motion.article
              key={person.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: (idx % 3) * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-lg border border-neutral-200 p-6 flex flex-col justify-between transition-colors hover:border-neutral-300"
            >
              <div className="flex items-center gap-4">
                {person.photoUrl ? (
                  <img
                    src={person.photoUrl}
                    alt={person.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-lg object-cover border border-neutral-200 shrink-0"
                  />
                ) : (
                  <div
                    className="w-16 h-16 rounded-lg bg-neutral-100 border border-neutral-200 flex items-center justify-center shrink-0 text-[#C8102E]"
                    aria-hidden="true"
                  >
                    <Award className="w-7 h-7" />
                  </div>
                )}

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-neutral-900 leading-snug">
                    {person.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#C8102E]">
                    {person.designation} · {person.organisation}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {person.courseCompleted}
                  </p>
                </div>
              </div>

              <p className="mt-4 pt-4 border-t border-neutral-200 text-sm text-neutral-600 leading-relaxed">
                {person.achievement}
              </p>

              {person.testimonial && (
                <blockquote className="mt-3 text-xs italic text-neutral-500">
                  “{person.testimonial}”
                </blockquote>
              )}
            </motion.article>
          ))}
        </div>

        {alumni.length > 3 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="px-6 py-2.5 text-xs font-bold text-neutral-900 bg-white border border-neutral-300 hover:border-[#C8102E] hover:text-[#C8102E] rounded transition-colors cursor-pointer"
            >
              {showAll ? 'Show Fewer' : `View All Alumni (${alumni.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
