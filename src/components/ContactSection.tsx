import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Globe,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import type { ContactInfo, CourseProgramItem, EnquiryRecord } from '../types/academy';
import { CampusGoogleMap } from './CampusGoogleMap';

interface ContactSectionProps {
  contact: ContactInfo;
  courses: CourseProgramItem[];
  preselectedCourse: string;
  mapsApiKey: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  contact,
  courses,
  preselectedCourse,
  mapsApiKey,
}) => {
  const [studentName, setStudentName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [qualification, setQualification] = useState('');
  const [courseInterested, setCourseInterested] = useState(
    preselectedCourse || courses[0]?.name || ''
  );
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<EnquiryRecord | null>(null);

  useEffect(() => {
    if (preselectedCourse) {
      setCourseInterested(preselectedCourse);
    }
  }, [preselectedCourse]);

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
          dateOfBirth,
          qualification,
          courseInterested,
          message,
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
      setDateOfBirth('');
      setQualification('');
      setMessage('');
    } catch {
      setErrorMsg('Network error reaching the admissions server. Please call or WhatsApp directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const fullAddress = contact.addressLines.join(' ');
  const whatsappLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello Airways Aviation Academy Hyderabad, I would like to enquire about ${
      courseInterested || 'pilot training programmes'
    }.`
  )}`;
  const mapsDirectionsUrl = contact.placeId
    ? `https://www.google.com/maps/dir/?api=1&destination=${contact.coordinates.lat},${contact.coordinates.lng}&destination_place_id=${encodeURIComponent(
        contact.placeId
      )}`
    : `https://www.google.com/maps/dir/?api=1&destination=${contact.coordinates.lat},${contact.coordinates.lng}`;

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C8102E] mb-3">
            Admissions & Campus Visit
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            CONTACT US
          </h2>
          <p className="mt-2.5 text-[15px] text-neutral-600">
            Connect with our Banjara Hills, Hyderabad admissions team for course guidance or campus visits.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Hyderabad Campus Details + Actions + Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-lg border border-neutral-200 p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="text-lg font-bold text-neutral-900">
                  {contact.academyName}
                </h3>
              </div>

              <div className="flex items-start gap-3 text-sm text-neutral-700">
                <MapPin className="w-4 h-4 text-[#C8102E] mt-1 shrink-0" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {contact.addressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="flex items-start gap-3 text-sm text-neutral-700">
                <Phone className="w-4 h-4 text-[#C8102E] mt-1 shrink-0" aria-hidden="true" />
                <div className="space-y-1">
                  {contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="block font-semibold text-neutral-900 hover:text-[#C8102E] transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-neutral-700">
                <Mail className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${contact.email}`}
                  className="font-semibold text-neutral-900 hover:text-[#C8102E] transition-colors"
                >
                  {contact.email}
                </a>
              </div>

              <div className="flex items-center gap-3 text-sm text-neutral-700">
                <Globe className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
                <a
                  href={contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-neutral-900 hover:text-[#C8102E] transition-colors break-all"
                >
                  <span>{contact.website}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-3 text-sm text-neutral-700">
                <Instagram className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-neutral-900 hover:text-[#C8102E] transition-colors"
                >
                  {contact.instagramHandle}
                </a>
              </div>

              {/* Direct Quick Action Buttons */}
              <div className="pt-4 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold text-white bg-neutral-900 hover:bg-neutral-800 rounded transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>

                <a
                  href={`tel:${contact.phones[0]?.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  Call Now
                </a>

                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-bold text-[#C8102E] bg-white border border-[#C8102E]/40 hover:border-[#C8102E] rounded transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  Get Directions
                </a>
              </div>
            </div>

            {/* Hyderabad Campus Interactive Google Map */}
            <CampusGoogleMap
              apiKey={mapsApiKey}
              academyName={contact.academyName}
              address={fullAddress}
              locationLabel={contact.mapLocationLabel}
              coordinates={contact.coordinates}
              placeId={contact.placeId}
              directionsUrl={mapsDirectionsUrl}
            />
          </div>

          {/* Right Column: Student Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-neutral-200 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-neutral-900">
              Submit Student Admissions Enquiry
            </h3>
            <p className="mt-1.5 text-sm text-neutral-600">
              Complete the form below to register your enquiry directly with our Hyderabad admissions office.
            </p>

            {errorMsg && (
              <div
                role="alert"
                className="mt-5 p-4 rounded border border-red-200 bg-red-50 flex items-start gap-3 text-sm text-red-900"
              >
                <AlertCircle className="w-4 h-4 text-[#C8102E] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            {submittedRecord && (
              <div
                role="status"
                className="mt-5 p-4 rounded border border-emerald-200 bg-emerald-50 flex items-start gap-3 text-sm text-emerald-950"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold">
                    Enquiry Recorded (Reference: {submittedRecord.id})
                  </p>
                  <p className="mt-1 text-xs text-emerald-900">
                    Saved for {submittedRecord.studentName} ({submittedRecord.courseInterested}).{' '}
                    {submittedRecord.webhookStatus === 'forwarded'
                      ? 'Forwarded to configured admissions destination.'
                      : 'Stored in the Hyderabad academy enquiry inbox for admissions review.'}
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="studentName"
                    className="block text-xs font-bold text-neutral-800 mb-1.5"
                  >
                    Student Name *
                  </label>
                  <input
                    id="studentName"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Full name as per academic records"
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="block text-xs font-bold text-neutral-800 mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="mobileNumber"
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold text-neutral-800 mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dateOfBirth"
                    className="block text-xs font-bold text-neutral-800 mb-1.5"
                  >
                    Date of Birth *
                  </label>
                  <input
                    id="dateOfBirth"
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="qualification"
                    className="block text-xs font-bold text-neutral-800 mb-1.5"
                  >
                    Educational Qualification *
                  </label>
                  <select
                    id="qualification"
                    required
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                  >
                    <option value="">Select qualification</option>
                    <option value="10+2 (Physics & Mathematics)">10+2 (Physics & Mathematics)</option>
                    <option value="10+2 (Pursuing / Other Stream)">10+2 (Pursuing / Other Stream)</option>
                    <option value="Graduate / Engineering">Graduate / Engineering</option>
                    <option value="Postgraduate / Working Professional">Postgraduate / Working Professional</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="courseInterested"
                    className="block text-xs font-bold text-neutral-800 mb-1.5"
                  >
                    Course Interested In *
                  </label>
                  <select
                    id="courseInterested"
                    required
                    value={courseInterested}
                    onChange={(e) => setCourseInterested(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                  >
                    {courses.map((course) => (
                      <option key={course.id} value={course.name}>
                        {course.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-bold text-neutral-800 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share preferred batch timing, questions regarding DGCA Class 1/2 medicals, or campus visit request."
                  className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded bg-white text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-1 focus:ring-[#C8102E]"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#C8102E] hover:bg-[#A30D25] disabled:opacity-60 rounded transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                </button>

                <p className="text-xs text-neutral-500">
                  Direct enquiries are stored securely for Hyderabad admissions follow-up.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
