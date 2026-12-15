import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Send, X } from 'lucide-react';
import type { CourseProgramItem, EnquiryRecord } from '../types/academy';

interface EnquiryModalProps {
  isOpen: boolean;
  courses: CourseProgramItem[];
  preselectedCourse: string;
  onClose: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  courses,
  preselectedCourse,
  onClose,
}) => {
  const [studentName, setStudentName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [qualification, setQualification] = useState('');
  const [courseInterested, setCourseInterested] = useState(
    preselectedCourse || courses[0]?.name || ''
  );

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<EnquiryRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    setSubmittedRecord(null);
    if (preselectedCourse) {
      setCourseInterested(preselectedCourse);
    } else if (courses[0]?.name) {
      setCourseInterested((prev) => prev || courses[0].name);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, preselectedCourse, courses, onClose]);

  const courseOptions = Array.from(
    new Set(courses.map((c) => c.name))
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedRecord(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName,
          mobileNumber,
          email,
          dateOfBirth: '',
          qualification,
          courseInterested,
          message: 'Submitted via Enquire Now Modal',
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        enquiry?: EnquiryRecord;
      };

      if (!response.ok || !data.ok || !data.enquiry) {
        setErrorMsg(data.error || 'Unable to submit enquiry. Please verify all fields.');
        return;
      }

      setSubmittedRecord(data.enquiry);
      setStudentName('');
      setMobileNumber('');
      setEmail('');
      setQualification('');
    } catch {
      setErrorMsg('Unable to connect to the admissions server. Please try again or call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="enquiry-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-heading"
          onClick={onClose}
        >
          <motion.div
            key="enquiry-card"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg bg-white rounded-lg border border-neutral-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-neutral-200 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#C8102E]">
                  Airways Aviation Academy – Hyderabad
                </p>
                <h2
                  id="enquiry-modal-heading"
                  className="mt-1 text-lg sm:text-xl font-bold text-neutral-900 leading-snug"
                >
                  START YOUR AVIATION JOURNEY
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-neutral-600">
                  Interested in pilot training? Connect with our team to explore your opportunities.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors cursor-pointer shrink-0"
                aria-label="Close enquiry modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              {errorMsg && (
                <div
                  role="alert"
                  className="mb-4 p-3.5 rounded border border-red-200 bg-red-50 flex items-start gap-2.5 text-xs sm:text-sm text-red-900"
                >
                  <AlertCircle className="w-4 h-4 text-[#C8102E] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {submittedRecord && (
                <div
                  role="status"
                  className="mb-4 p-4 rounded border border-emerald-200 bg-emerald-50 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-950"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold">
                      Enquiry Recorded (Ref: {submittedRecord.id})
                    </p>
                    <p className="mt-1 text-xs text-emerald-900">
                      Thank you, {submittedRecord.studentName}. Your enquiry for {submittedRecord.courseInterested} has been saved for our Hyderabad admissions team.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="modal-fullName"
                    className="block text-xs font-bold text-neutral-800 mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="modal-fullName"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-mobile"
                      className="block text-xs font-bold text-neutral-800 mb-1"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="modal-mobile"
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block text-xs font-bold text-neutral-800 mb-1"
                    >
                      Email Address *
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-qualification"
                    className="block text-xs font-bold text-neutral-800 mb-1"
                  >
                    Educational Qualification *
                  </label>
                  <select
                    id="modal-qualification"
                    required
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                  >
                    <option value="">Select qualification</option>
                    <option value="10th / Secondary">10th / Secondary</option>
                    <option value="10+2 (Physics & Mathematics)">10+2 (Physics & Mathematics)</option>
                    <option value="10+2 (Pursuing / Other Stream)">10+2 (Pursuing / Other Stream)</option>
                    <option value="Graduate / Engineering">Graduate / Engineering</option>
                    <option value="Postgraduate / Working Professional">Postgraduate / Working Professional</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-course"
                    className="block text-xs font-bold text-neutral-800 mb-1"
                  >
                    Course Interested In *
                  </label>
                  <select
                    id="modal-course"
                    required
                    value={courseInterested}
                    onChange={(e) => setCourseInterested(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                  >
                    {courseOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-xs font-bold text-neutral-700 hover:text-neutral-900 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#C8102E] hover:bg-[#A30D25] disabled:opacity-60 rounded transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    {submitting ? 'Submitting...' : 'Submit Enquiry'}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
