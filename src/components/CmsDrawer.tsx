import React, { useEffect, useState } from 'react';
import { Check, Download, Plus, RotateCcw, Save, Trash2, Upload, X } from 'lucide-react';
import type { CmsContent, EnquiryRecord } from '../types/academy';

interface CmsDrawerProps {
  isOpen: boolean;
  initialTab: string;
  content: CmsContent;
  onClose: () => void;
  onSaveContent: (next: CmsContent) => Promise<void>;
  onResetContent: () => Promise<void>;
}

const TABS = [
  { id: 'enquiries', label: 'Enquiries Inbox' },
  { id: 'videos', label: 'Testimonial Videos' },
  { id: 'achievements', label: 'Global Stats' },
  { id: 'courses', label: 'Courses' },
  { id: 'fleet', label: 'Aircraft Fleet' },
  { id: 'contact', label: 'Contact & Webhook' },
];

export const CmsDrawer: React.FC<CmsDrawerProps> = ({
  isOpen,
  initialTab,
  content,
  onClose,
  onSaveContent,
  onResetContent,
}) => {
  const [activeTab, setActiveTab] = useState(initialTab || 'enquiries');
  const [draft, setDraft] = useState<CmsContent>(content);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [uploadingSlotId, setUploadingSlotId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!isOpen || activeTab !== 'enquiries') return;
    setLoadingEnquiries(true);
    fetch('/api/enquiries')
      .then((res) => res.json())
      .then((data: { enquiries?: EnquiryRecord[] }) => {
        setEnquiries(data.enquiries || []);
      })
      .catch(() => {})
      .finally(() => setLoadingEnquiries(false));
  }, [isOpen, activeTab]);

  if (!isOpen) return null;

  const handleSave = async () => {
    setSaving(true);
    setSaveNotice(null);
    try {
      await onSaveContent(draft);
      setSaveNotice('Changes saved and published live.');
    } catch {
      setSaveNotice('Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleVideoFileUpload = async (slotId: string, file: File) => {
    setUploadingSlotId(slotId);
    setSaveNotice(null);
    try {
      const res = await fetch('/api/videos/upload', {
        method: 'POST',
        headers: {
          'Content-Type': file.type || 'application/octet-stream',
          'x-filename': file.name,
        },
        body: file,
      });
      const data = (await res.json()) as { ok?: boolean; url?: string; error?: string };
      if (!res.ok || !data.ok || !data.url) {
        setSaveNotice(data.error || 'Video upload failed.');
        return;
      }
      const nextVideos = (draft.testimonialVideos || []).map((v) =>
        v.id === slotId ? { ...v, videoUrl: data.url! } : v
      );
      const nextDraft = { ...draft, testimonialVideos: nextVideos };
      setDraft(nextDraft);
      await onSaveContent(nextDraft);
      setSaveNotice('Vertical 9:16 testimonial video uploaded and published.');
    } catch {
      setSaveNotice('Failed to upload video file. Ensure it is under 60MB (.mp4/.mov/.webm).');
    } finally {
      setUploadingSlotId(null);
    }
  };

  const handleExportCsv = () => {
    const header = [
      'Reference',
      'Date',
      'Student Name',
      'Mobile',
      'Email',
      'DOB',
      'Qualification',
      'Course',
      'Message',
      'Webhook Status',
    ];
    const rows = enquiries.map((e) => [
      e.id,
      e.createdAt,
      e.studentName,
      e.mobileNumber,
      e.email,
      e.dateOfBirth,
      e.qualification,
      e.courseInterested,
      e.message.replace(/\n/g, ' '),
      e.webhookStatus,
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `airways-hyderabad-enquiries.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Marketing Content & Enquiries Manager"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C8102E]">
              Marketing & Academic Management
            </p>
            <h2 className="text-lg font-bold text-neutral-900">
              Content & Enquiries Manager
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onResetContent}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-neutral-700 hover:text-neutral-900 border border-neutral-200 rounded cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Defaults
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#C8102E] hover:bg-[#A30D25] rounded cursor-pointer disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-neutral-500 hover:text-neutral-900 rounded cursor-pointer"
              aria-label="Close manager"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 py-2.5 border-b border-neutral-200 bg-neutral-50 flex items-center gap-1.5 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-[#C8102E] border border-neutral-200 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {saveNotice && (
          <div className="px-6 py-2.5 bg-emerald-50 border-b border-emerald-200 text-xs font-semibold text-emerald-900 flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            <span>{saveNotice}</span>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'enquiries' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-neutral-900">
                    Received Student Enquiries ({enquiries.length})
                  </h3>
                  <p className="text-xs text-neutral-600">
                    Submissions from the Hyderabad campus enquiry form.
                  </p>
                </div>
                {enquiries.length > 0 && (
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-neutral-800 bg-white border border-neutral-300 rounded hover:border-[#C8102E] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Download CSV
                  </button>
                )}
              </div>

              {loadingEnquiries ? (
                <p className="text-sm text-neutral-500">Loading enquiries...</p>
              ) : enquiries.length === 0 ? (
                <div className="p-8 rounded border border-dashed border-neutral-300 text-center text-sm text-neutral-500">
                  No student enquiries submitted yet. Submit the Contact & Enquiry form to test live recording.
                </div>
              ) : (
                <div className="space-y-3">
                  {enquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="p-4 rounded border border-neutral-200 bg-neutral-50 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-neutral-900">
                          {enq.studentName}
                        </span>
                        <span className="text-xs font-semibold text-[#C8102E]">
                          {enq.id} · {new Date(enq.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-700">
                        <span className="font-semibold">Course:</span> {enq.courseInterested} ·{' '}
                        <span className="font-semibold">Qualification:</span> {enq.qualification}
                      </p>
                      <p className="text-xs text-neutral-700">
                        <span className="font-semibold">Phone:</span> {enq.mobileNumber} ·{' '}
                        <span className="font-semibold">Email:</span> {enq.email} ·{' '}
                        <span className="font-semibold">DOB:</span> {enq.dateOfBirth}
                      </p>
                      {enq.message && (
                        <p className="text-xs text-neutral-600 pt-1">{enq.message}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-neutral-900">
                Global Achievement Metrics
              </h3>
              {draft.globalAchievements.map((item, idx) => (
                <div key={item.id} className="p-4 rounded border border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">Number</label>
                    <input
                      type="number"
                      value={item.value}
                      onChange={(e) => {
                        const updated = [...draft.globalAchievements];
                        updated[idx] = { ...item, value: Number(e.target.value) || 0 };
                        setDraft({ ...draft, globalAchievements: updated });
                      }}
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">Suffix</label>
                    <input
                      type="text"
                      value={item.suffix}
                      onChange={(e) => {
                        const updated = [...draft.globalAchievements];
                        updated[idx] = { ...item, suffix: e.target.value };
                        setDraft({ ...draft, globalAchievements: updated });
                      }}
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">Description</label>
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) => {
                        const updated = [...draft.globalAchievements];
                        updated[idx] = { ...item, label: e.target.value };
                        setDraft({ ...draft, globalAchievements: updated });
                      }}
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-neutral-900">
                  Courses & DGCA Ground Modules
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      courses: [
                        ...draft.courses,
                        {
                          id: `course-${Date.now()}`,
                          name: 'New Aviation Programme',
                          category: 'Admission Programme',
                          shortIntro: 'Programme summary.',
                          duration: 'Editable duration',
                          eligibility: '10+2 with Physics & Mathematics',
                          learningAreas: ['Core Aviation Module'],
                          overview: 'Detailed course overview.',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-neutral-900 rounded cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add Course
                </button>
              </div>
              {draft.courses.map((course, idx) => (
                <div key={course.id} className="p-4 rounded border border-neutral-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={course.name}
                      onChange={(e) => {
                        const next = [...draft.courses];
                        next[idx] = { ...course, name: e.target.value };
                        setDraft({ ...draft, courses: next });
                      }}
                      className="flex-1 px-3 py-2 text-sm font-bold border border-neutral-300 rounded"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          courses: draft.courses.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-2 text-neutral-500 hover:text-[#C8102E] cursor-pointer"
                      aria-label="Remove course"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={course.duration}
                      onChange={(e) => {
                        const next = [...draft.courses];
                        next[idx] = { ...course, duration: e.target.value };
                        setDraft({ ...draft, courses: next });
                      }}
                      placeholder="Duration"
                      className="px-3 py-2 text-xs border border-neutral-300 rounded"
                    />
                    <input
                      type="text"
                      value={course.eligibility}
                      onChange={(e) => {
                        const next = [...draft.courses];
                        next[idx] = { ...course, eligibility: e.target.value };
                        setDraft({ ...draft, courses: next });
                      }}
                      placeholder="Eligibility"
                      className="px-3 py-2 text-xs border border-neutral-300 rounded"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={course.shortIntro}
                    onChange={(e) => {
                      const next = [...draft.courses];
                      next[idx] = { ...course, shortIntro: e.target.value };
                      setDraft({ ...draft, courses: next });
                    }}
                    placeholder="Short intro on card back"
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded"
                  />

                  {course.subjects && (
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                        {course.subjectsHeading || 'Subjects (one per line)'}
                      </label>
                      <textarea
                        rows={Math.min(9, Math.max(3, course.subjects.length))}
                        value={course.subjects.join('\n')}
                        onChange={(e) => {
                          const next = [...draft.courses];
                          next[idx] = {
                            ...course,
                            subjects: e.target.value.split('\n'),
                            isEditablePlaceholder: false,
                          };
                          setDraft({ ...draft, courses: next });
                        }}
                        className="w-full px-3 py-2 text-xs border border-neutral-300 rounded font-mono"
                      />
                    </div>
                  )}

                  {course.learningAreas.length > 0 && (
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                        Bullet Points (one per line)
                      </label>
                      <textarea
                        rows={Math.min(7, Math.max(3, course.learningAreas.length))}
                        value={course.learningAreas.join('\n')}
                        onChange={(e) => {
                          const next = [...draft.courses];
                          next[idx] = {
                            ...course,
                            learningAreas: e.target.value.split('\n'),
                          };
                          setDraft({ ...draft, courses: next });
                        }}
                        className="w-full px-3 py-2 text-xs border border-neutral-300 rounded"
                      />
                    </div>
                  )}

                  {course.syllabusSections && course.syllabusSections.length > 0 && (
                    <div className="space-y-2">
                      {course.syllabusSections.map((sec, sIdx) => (
                        <div key={sIdx} className="p-3 rounded bg-neutral-50 border border-neutral-200 space-y-2">
                          <input
                            type="text"
                            value={sec.title}
                            onChange={(e) => {
                              const next = [...draft.courses];
                              const nextSections = [...(course.syllabusSections || [])];
                              nextSections[sIdx] = { ...sec, title: e.target.value };
                              next[idx] = { ...course, syllabusSections: nextSections, isEditablePlaceholder: false };
                              setDraft({ ...draft, courses: next });
                            }}
                            placeholder="Section Heading"
                            className="w-full px-2.5 py-1.5 text-xs font-bold border border-neutral-300 rounded bg-white"
                          />
                          <textarea
                            rows={Math.max(2, sec.items.length)}
                            value={sec.items.join('\n')}
                            onChange={(e) => {
                              const next = [...draft.courses];
                              const nextSections = [...(course.syllabusSections || [])];
                              nextSections[sIdx] = { ...sec, items: e.target.value.split('\n') };
                              next[idx] = { ...course, syllabusSections: nextSections, isEditablePlaceholder: false };
                              setDraft({ ...draft, courses: next });
                            }}
                            placeholder="Topics / modules (one per line)"
                            className="w-full px-2.5 py-1.5 text-xs border border-neutral-300 rounded bg-white"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'fleet' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-neutral-900">Aircraft Fleet Records</h3>
              {draft.fleet.map((item, idx) => (
                <div key={item.id} className="p-4 rounded border border-neutral-200 space-y-3">
                  <input
                    type="text"
                    value={item.modelName}
                    onChange={(e) => {
                      const next = [...draft.fleet];
                      next[idx] = { ...item, modelName: e.target.value };
                      setDraft({ ...draft, fleet: next });
                    }}
                    className="w-full px-3 py-2 text-sm font-bold border border-neutral-300 rounded"
                  />
                  <textarea
                    rows={2}
                    value={item.shortDescription}
                    onChange={(e) => {
                      const next = [...draft.fleet];
                      next[idx] = { ...item, shortDescription: e.target.value };
                      setDraft({ ...draft, fleet: next });
                    }}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded"
                  />
                  <input
                    type="text"
                    value={item.trainingPurpose}
                    onChange={(e) => {
                      const next = [...draft.fleet];
                      next[idx] = { ...item, trainingPurpose: e.target.value };
                      setDraft({ ...draft, fleet: next });
                    }}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'alumni' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-neutral-900">Verified Alumni Profiles</h3>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      alumni: [
                        ...draft.alumni,
                        {
                          id: `alumni-${Date.now()}`,
                          name: 'Graduate Name',
                          courseCompleted: 'CPL / DGCA Ground School',
                          organisation: 'Verified Airline / Organisation',
                          designation: 'First Officer',
                          achievement: 'Verified career milestone',
                          testimonial: 'Verified alumni quote',
                          photoUrl: '',
                          isVerifiedPlaceholder: false,
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-neutral-900 rounded cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add Alumni
                </button>
              </div>
              {draft.alumni.map((person, idx) => (
                <div key={person.id} className="p-4 rounded border border-neutral-200 space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={person.name}
                      onChange={(e) => {
                        const next = [...draft.alumni];
                        next[idx] = { ...person, name: e.target.value, isVerifiedPlaceholder: false };
                        setDraft({ ...draft, alumni: next });
                      }}
                      placeholder="Student Name"
                      className="px-3 py-2 text-xs font-bold border border-neutral-300 rounded"
                    />
                    <input
                      type="text"
                      value={person.designation}
                      onChange={(e) => {
                        const next = [...draft.alumni];
                        next[idx] = { ...person, designation: e.target.value };
                        setDraft({ ...draft, alumni: next });
                      }}
                      placeholder="Current Designation"
                      className="px-3 py-2 text-xs border border-neutral-300 rounded"
                    />
                    <input
                      type="text"
                      value={person.organisation}
                      onChange={(e) => {
                        const next = [...draft.alumni];
                        next[idx] = { ...person, organisation: e.target.value };
                        setDraft({ ...draft, alumni: next });
                      }}
                      placeholder="Airline / Organisation"
                      className="px-3 py-2 text-xs border border-neutral-300 rounded"
                    />
                    <input
                      type="text"
                      value={person.courseCompleted}
                      onChange={(e) => {
                        const next = [...draft.alumni];
                        next[idx] = { ...person, courseCompleted: e.target.value };
                        setDraft({ ...draft, alumni: next });
                      }}
                      placeholder="Course Completed"
                      className="px-3 py-2 text-xs border border-neutral-300 rounded"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={person.achievement}
                    onChange={(e) => {
                      const next = [...draft.alumni];
                      next[idx] = { ...person, achievement: e.target.value };
                      setDraft({ ...draft, alumni: next });
                    }}
                    placeholder="Verified Career Achievement"
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'videos' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-neutral-900">
                    Student Testimonial Videos (16:9)
                  </h3>
                  <p className="text-xs text-neutral-600">
                    Paste a YouTube / YouTube Shorts / embed URL or upload an MP4/MOV/WebM file. Click Save Changes after editing titles.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      testimonialVideos: [
                        ...(draft.testimonialVideos || []),
                        {
                          id: `video-${Date.now()}`,
                          videoUrl: '',
                          studentName: '',
                          description: '',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-neutral-900 rounded cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add Video Slot
                </button>
              </div>

              {(draft.testimonialVideos || []).map((video, idx) => (
                <div key={video.id} className="p-4 rounded border border-neutral-200 space-y-3 bg-neutral-50/50">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                      Video Slot {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-[#C8102E] hover:bg-[#A30D25] rounded cursor-pointer">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        {uploadingSlotId === video.id
                          ? 'Uploading...'
                          : video.videoUrl
                          ? 'Replace Video File'
                          : 'Upload Video File'}
                        <input
                          type="file"
                          accept="video/mp4,video/webm,video/quicktime,.mp4,.mov,.webm,.m4v"
                          className="sr-only"
                          disabled={uploadingSlotId === video.id}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              handleVideoFileUpload(video.id, file);
                            }
                            e.target.value = '';
                          }}
                        />
                      </label>
                      {(draft.testimonialVideos || []).length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              testimonialVideos: draft.testimonialVideos.filter(
                                (_, i) => i !== idx
                              ),
                            })
                          }
                          className="p-1.5 text-neutral-500 hover:text-[#C8102E] cursor-pointer"
                          aria-label="Remove video slot"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-700 mb-1">
                      Video Embed URL (YouTube, Shorts, or direct MP4/WebM URL)
                    </label>
                    <input
                      type="text"
                      value={video.videoUrl}
                      onChange={(e) => {
                        const next = [...(draft.testimonialVideos || [])];
                        next[idx] = { ...video, videoUrl: e.target.value };
                        setDraft({ ...draft, testimonialVideos: next });
                      }}
                      placeholder="https://www.youtube.com/embed/... or https://youtu.be/..."
                      className="w-full px-3 py-2 text-xs border border-neutral-300 rounded bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">
                        Student Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={video.studentName}
                        onChange={(e) => {
                          const next = [...(draft.testimonialVideos || [])];
                          next[idx] = { ...video, studentName: e.target.value };
                          setDraft({ ...draft, testimonialVideos: next });
                        }}
                        placeholder="Verified student name"
                        className="w-full px-3 py-2 text-xs border border-neutral-300 rounded bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 mb-1">
                        Short Description (Optional)
                      </label>
                      <input
                        type="text"
                        value={video.description}
                        onChange={(e) => {
                          const next = [...(draft.testimonialVideos || [])];
                          next[idx] = { ...video, description: e.target.value };
                          setDraft({ ...draft, testimonialVideos: next });
                        }}
                        placeholder="e.g., DGCA Ground School Graduate"
                        className="w-full px-3 py-2 text-xs border border-neutral-300 rounded bg-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'global' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-neutral-900">
                International Network Locations
              </h3>
              {draft.globalLocations.map((loc, idx) => (
                <div key={loc.id} className="p-4 rounded border border-neutral-200 space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={loc.country}
                      onChange={(e) => {
                        const next = [...draft.globalLocations];
                        next[idx] = { ...loc, country: e.target.value };
                        setDraft({ ...draft, globalLocations: next });
                      }}
                      className="px-3 py-2 text-xs font-bold border border-neutral-300 rounded"
                    />
                    <input
                      type="text"
                      value={loc.city}
                      onChange={(e) => {
                        const next = [...draft.globalLocations];
                        next[idx] = { ...loc, city: e.target.value };
                        setDraft({ ...draft, globalLocations: next });
                      }}
                      className="px-3 py-2 text-xs border border-neutral-300 rounded"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={loc.description}
                    onChange={(e) => {
                      const next = [...draft.globalLocations];
                      next[idx] = { ...loc, description: e.target.value };
                      setDraft({ ...draft, globalLocations: next });
                    }}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'events' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-neutral-900">
                  Academy Activities & Events
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      events: [
                        ...draft.events,
                        {
                          id: `evt-${Date.now()}`,
                          title: 'New Campus Seminar / Activity',
                          eventType: 'Workshop',
                          dateLabel: 'Upcoming Date',
                          caption: 'Event description.',
                          image: '/src/assets/images/campus_hyderabad_classroom_1794825509292.jpg',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-neutral-900 rounded cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Add Event
                </button>
              </div>
              {draft.events.map((evt, idx) => (
                <div key={evt.id} className="p-4 rounded border border-neutral-200 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={evt.title}
                      onChange={(e) => {
                        const next = [...draft.events];
                        next[idx] = { ...evt, title: e.target.value };
                        setDraft({ ...draft, events: next });
                      }}
                      className="flex-1 px-3 py-2 text-xs font-bold border border-neutral-300 rounded"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          events: draft.events.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-2 text-neutral-500 hover:text-[#C8102E] cursor-pointer"
                      aria-label="Remove event"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={evt.eventType}
                      onChange={(e) => {
                        const next = [...draft.events];
                        next[idx] = { ...evt, eventType: e.target.value };
                        setDraft({ ...draft, events: next });
                      }}
                      className="px-3 py-2 text-xs border border-neutral-300 rounded"
                    />
                    <input
                      type="text"
                      value={evt.dateLabel}
                      onChange={(e) => {
                        const next = [...draft.events];
                        next[idx] = { ...evt, dateLabel: e.target.value };
                        setDraft({ ...draft, events: next });
                      }}
                      className="px-3 py-2 text-xs border border-neutral-300 rounded"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={evt.caption}
                    onChange={(e) => {
                      const next = [...draft.events];
                      next[idx] = { ...evt, caption: e.target.value };
                      setDraft({ ...draft, events: next });
                    }}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-neutral-900">
                Contact Information, Logo & Enquiry Destination
              </h3>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Official Logo Image URL (optional override)
                </label>
                <input
                  type="url"
                  value={draft.hero.logoUrl}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, logoUrl: e.target.value } })
                  }
                  placeholder="https://.../airways-aviation-logo.png"
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Enquiry Forwarding Webhook URL (CRM / Zapier / Make / Sheet Webhook)
                </label>
                <input
                  type="url"
                  value={draft.webhookUrl || ''}
                  onChange={(e) => setDraft({ ...draft, webhookUrl: e.target.value })}
                  placeholder="https://hooks.example.com/admissions"
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Admissions Email
                </label>
                <input
                  type="email"
                  value={draft.contact.email}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, email: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
