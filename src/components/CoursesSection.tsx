import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, RotateCw } from 'lucide-react';
import type { CourseProgramItem } from '../types/academy';

interface CoursesSectionProps {
  courses: CourseProgramItem[];
  coursesNote: string;
  onSelectCourseForEnquiry: (courseName: string) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  courses,
  coursesNote,
  onSelectCourseForEnquiry,
}) => {
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [supportsHover, setSupportsHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setSupportsHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const visibleCourses = courses.slice(0, 7);

  const handleCardToggle = (courseId: string) => {
    setFlippedId((prev) => (prev === courseId ? null : courseId));
  };

  return (
    <section id="courses" className="py-20 lg:py-28 bg-white border-b border-neutral-200 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E] mb-3">
            Training Programmes
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            COURSES WE OFFER
          </h2>
          <p className="mt-2.5 text-[15px] text-neutral-600">
            {coursesNote}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCourses.map((course, idx) => {
            const numLabel = course.courseNumber || String(idx + 1).padStart(2, '0');
            const isFlipped = flippedId === course.id;

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.08 + Math.floor(idx / 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flip-card-scene h-[410px] sm:h-[400px]"
                onMouseEnter={() => {
                  if (supportsHover) setFlippedId(course.id);
                }}
                onMouseLeave={() => {
                  if (supportsHover) setFlippedId((prev) => (prev === course.id ? null : prev));
                }}
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  aria-label={`${course.name} — ${course.duration}. ${
                    isFlipped ? 'Showing details, activate to flip to front.' : 'Activate to flip for details.'
                  }`}
                  onClick={() => handleCardToggle(course.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardToggle(course.id);
                    }
                  }}
                  className={`flip-card-inner relative w-full h-full cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E] ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                >
                  {/* FRONT SIDE */}
                  <div className="flip-card-face absolute inset-0 rounded-xl border border-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="w-8 h-8 rounded-full bg-[#C8102E] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                          {numLabel}
                        </span>
                      </div>

                      <div className="mt-8">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1.5">
                          <h3 className="text-xl font-bold text-neutral-900 leading-snug">
                            {course.name}
                          </h3>
                          <span className="text-xs font-bold text-[#C8102E] tabular-nums shrink-0">
                            {course.duration}
                          </span>
                        </div>
                        <div className="mt-4 h-0.5 w-10 bg-[#C8102E]" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-neutral-500">
                      <span className="hidden lg:inline">Hover for course details</span>
                      <span className="lg:hidden">Tap for course details</span>
                      <RotateCw className="w-3.5 h-3.5 text-[#C8102E]" aria-hidden="true" />
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div className="flip-card-face flip-card-back absolute inset-0 rounded-xl border border-neutral-200 bg-neutral-50 shadow-md p-5 flex flex-col justify-between overflow-y-auto">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-neutral-200">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-6 h-6 rounded-full bg-[#C8102E] text-white text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                            {numLabel}
                          </span>
                          <h3 className="text-sm font-bold text-neutral-900 truncate">
                            {course.name}
                          </h3>
                        </div>
                        <span className="text-[11px] font-semibold text-neutral-500 tabular-nums shrink-0">
                          {course.duration}
                        </span>
                      </div>

                      <p className="text-[12.5px] text-neutral-800 leading-snug">
                        {course.shortIntro}
                      </p>

                      {course.learningAreas && course.learningAreas.filter((i) => i.trim()).length > 0 && (
                        <ul
                          className={`grid gap-x-3 gap-y-1.5 pt-0.5 text-xs text-neutral-700 ${
                            course.learningAreas.filter((i) => i.trim()).length > 5
                              ? 'grid-cols-1 sm:grid-cols-2'
                              : 'grid-cols-1'
                          }`}
                        >
                          {course.learningAreas
                            .filter((i) => i.trim())
                            .map((item, lIdx) => (
                              <li key={`${item}-${lIdx}`} className="flex items-start gap-2 leading-snug">
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#C8102E] mt-1.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                        </ul>
                      )}

                      {course.subjects && course.subjects.filter((s) => s.trim()).length > 0 && (
                        <div className="pt-0.5">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-900">
                            {course.subjectsHeading || 'Course Subjects'}
                          </p>
                          <ol className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] sm:text-[11.5px] text-neutral-700">
                            {course.subjects
                              .filter((s) => s.trim())
                              .map((subject, sIdx) => {
                                const isComplimentary =
                                  course.complimentarySubject &&
                                  subject.trim().toLowerCase() ===
                                    course.complimentarySubject.trim().toLowerCase();

                                if (isComplimentary) {
                                  return (
                                    <li
                                      key={`${subject}-${sIdx}`}
                                      className="col-span-2 mt-0.5 rounded-md border border-[#C8102E]/35 bg-red-50/50 px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2 leading-snug"
                                    >
                                      <div className="flex items-baseline gap-1.5">
                                        <span className="font-bold text-[#C8102E] tabular-nums shrink-0">
                                          {sIdx + 1}.
                                        </span>
                                        <span className="font-bold text-neutral-900">
                                          {subject}
                                        </span>
                                        <span className="text-[10.5px] font-semibold text-neutral-600">
                                          (Included free)
                                        </span>
                                      </div>
                                      <span className="px-1.5 py-0.5 rounded bg-[#C8102E] text-[9.5px] font-bold uppercase tracking-wider text-white shrink-0">
                                        {course.complimentaryLabel || '+ COMPLIMENTARY'}
                                      </span>
                                    </li>
                                  );
                                }

                                return (
                                  <li key={`${subject}-${sIdx}`} className="flex items-start gap-1.5 leading-snug">
                                    <span className="font-bold text-[#C8102E] tabular-nums shrink-0">
                                      {sIdx + 1}.
                                    </span>
                                    <span>{subject}</span>
                                  </li>
                                );
                              })}
                          </ol>
                        </div>
                      )}

                      {course.syllabusSections && course.syllabusSections.length > 0 && (
                        <div className="space-y-1.5 pt-0.5">
                          {course.subjectsHeading && !course.subjects?.length && (
                            <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-900">
                              {course.subjectsHeading}
                            </p>
                          )}
                          {course.syllabusSections.map((section, secIdx) => {
                            const startNum = section.startNumber ?? 1;
                            const isHighlighted = Boolean(section.highlight);

                            return (
                              <div
                                key={`${section.title}-${secIdx}`}
                                className={`rounded-lg border px-3 py-2 ${
                                  isHighlighted
                                    ? 'border-[#C8102E]/40 bg-red-50/50'
                                    : 'border-neutral-200 bg-white'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#C8102E]">
                                    {section.title}
                                  </p>
                                  {isHighlighted && (
                                    <span className="px-1.5 py-0.5 rounded bg-[#C8102E] text-[9.5px] font-bold uppercase tracking-wider text-white shrink-0">
                                      Complimentary
                                    </span>
                                  )}
                                </div>
                                <ol className="mt-1 space-y-0.5 text-[11.5px] text-neutral-700">
                                  {section.items
                                    .filter((t) => t.trim())
                                    .map((topic, tIdx) => (
                                      <li key={`${topic}-${tIdx}`} className="flex items-start gap-1.5 leading-snug">
                                        <span className="font-bold text-[#C8102E] tabular-nums shrink-0">
                                          {startNum + tIdx}.
                                        </span>
                                        <span className={isHighlighted ? 'font-bold text-neutral-900' : ''}>
                                          {topic}
                                        </span>
                                      </li>
                                    ))}
                                </ol>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {course.highlightNote && (
                        <p className="mt-1 rounded-md border border-[#C8102E]/30 bg-red-50/50 px-3 py-2 text-xs font-bold text-[#C8102E] leading-snug">
                          {course.highlightNote}
                        </p>
                      )}

                      {course.footnote && (
                        <p className="text-[11.5px] font-semibold text-[#C8102E] leading-snug pt-0.5">
                          {course.footnote}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 mt-2 border-t border-neutral-200 flex items-center justify-between gap-2 shrink-0">
                      <span className="text-[11px] font-medium text-neutral-500 lg:hidden">
                        Tap card to return
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCourseForEnquiry(course.name);
                        }}
                        className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#C8102E] hover:bg-[#A30D25] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Enquire Now
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
