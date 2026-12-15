import React from 'react';
import { motion } from 'motion/react';
import { Edit3 } from 'lucide-react';
import type { AcademyEventItem } from '../types/academy';

interface EventsSectionProps {
  events: AcademyEventItem[];
  onOpenCmsTab: (tab: string) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({
  events,
  onOpenCmsTab,
}) => {
  return (
    <section id="events" className="py-20 lg:py-28 bg-neutral-50 border-b border-neutral-200">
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
              Academy Activities
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              LIFE AT AIRWAYS AVIATION
            </h2>
            <p className="mt-2.5 text-[15px] text-neutral-600">
              Career seminars, technical workshops, and aviation exposure sessions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenCmsTab('events')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-neutral-800 bg-white border border-neutral-300 hover:border-[#C8102E] hover:text-[#C8102E] rounded transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
            Manage Events
          </button>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((evt, idx) => (
            <motion.article
              key={evt.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-lg border border-neutral-200 bg-white overflow-hidden flex flex-col transition-colors hover:border-neutral-300"
            >
              <div className="h-48 bg-neutral-100 overflow-hidden">
                <img
                  src={evt.image}
                  alt={evt.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1">
                <p className="text-xs font-semibold text-neutral-500">
                  <span className="text-[#C8102E] font-bold">{evt.eventType}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{evt.dateLabel}</span>
                </p>
                <h3 className="mt-1.5 text-base font-bold text-neutral-900 leading-snug">
                  {evt.title}
                </h3>
                <p className="mt-2 text-xs text-neutral-600 leading-relaxed">
                  {evt.caption}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
