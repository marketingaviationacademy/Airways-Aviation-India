import React from 'react';
import { motion } from 'motion/react';
import { PlayCircle } from 'lucide-react';
import type { SuccessStoryItem } from '../types/academy';

interface SuccessStoriesSectionProps {
  stories: SuccessStoryItem[];
  videoTestimonialUrl: string;
  onOpenCmsTab: (tab: string) => void;
}

export const SuccessStoriesSection: React.FC<SuccessStoriesSectionProps> = ({
  stories,
  videoTestimonialUrl,
  onOpenCmsTab,
}) => {
  return (
    <section id="stories" className="py-20 lg:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E] mb-3">
            Student Achievements
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            FROM ASPIRATION TO ACHIEVEMENT
          </h2>
          <p className="mt-2.5 text-[15px] text-neutral-600">
            Every successful aviation career begins with a dream, dedication and the right direction.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {stories.map((story, idx) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.42, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-lg border border-neutral-200 bg-white overflow-hidden flex flex-col transition-colors hover:border-neutral-300"
            >
              <div className="h-52 bg-neutral-100 overflow-hidden">
                <img
                  src={story.photoUrl}
                  alt={story.milestoneTitle}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold text-[#C8102E]">
                    {story.currentStatus}
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-neutral-900 leading-snug">
                    {story.milestoneTitle}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-neutral-500">
                    {story.studentName}
                  </p>
                  <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed">
                    {story.careerJourney}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Clean Video Testimonial Showcase */}
        <div className="mt-10 rounded-lg border border-neutral-200 bg-neutral-50 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E] mb-2">
              Video Testimonials
            </p>
            <h3 className="text-xl font-bold text-neutral-900">
              Verified Student Stories
            </h3>
            <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed">
              Attach verified YouTube or Vimeo cadet interviews via the Content Manager.
            </p>
            <button
              type="button"
              onClick={() => onOpenCmsTab('stories')}
              className="mt-5 px-4 py-2.5 text-xs font-bold text-neutral-900 bg-white border border-neutral-300 hover:border-[#C8102E] hover:text-[#C8102E] rounded transition-colors cursor-pointer"
            >
              Add Video Link
            </button>
          </div>

          <div className="lg:col-span-7">
            {videoTestimonialUrl ? (
              <div className="aspect-video rounded-lg overflow-hidden border border-neutral-200 bg-black">
                <iframe
                  src={videoTestimonialUrl}
                  title="Airways Aviation Student Video Testimonial"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="aspect-video rounded-lg border border-dashed border-neutral-300 bg-white flex flex-col items-center justify-center p-6 text-center">
                <PlayCircle className="w-9 h-9 text-[#C8102E] mb-2.5" aria-hidden="true" />
                <p className="text-sm font-bold text-neutral-900">
                  Verified Video Testimonial Slot
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
