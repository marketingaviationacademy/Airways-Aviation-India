import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { MapPin } from 'lucide-react';
import { DEFAULT_CMS_CONTENT } from './data/defaultContent';
import type { CmsContent } from './types/academy';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { GlobalAchievementsSection } from './components/GlobalAchievementsSection';
import { RoadmapSection } from './components/RoadmapSection';
import { CoursesSection } from './components/CoursesSection';
import { FleetSection } from './components/FleetSection';
import { VideoTestimonialsSection } from './components/VideoTestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CmsDrawer } from './components/CmsDrawer';
import { EnquiryModal } from './components/EnquiryModal';
import { CampusLocationModal } from './components/CampusLocationModal';

const CAMPUS_POPUP_SESSION_KEY = 'aa_hyd_campus_popup_dismissed';

export default function App() {
  const [content, setContent] = useState<CmsContent>(DEFAULT_CMS_CONTENT);
  const [mapsApiKey, setMapsApiKey] = useState<string>(
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  );
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [preselectedCourse, setPreselectedCourse] = useState('');
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [campusLocationModalOpen, setCampusLocationModalOpen] = useState(false);
  const [cmsOpen, setCmsOpen] = useState(false);
  const [cmsTab, setCmsTab] = useState('enquiries');

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(CAMPUS_POPUP_SESSION_KEY) === '1') {
        return;
      }
    } catch {
      // Ignore sessionStorage restrictions and show once per mount
    }

    const timer = window.setTimeout(() => {
      setCampusLocationModalOpen(true);
    }, 250);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    fetch('/api/cms')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { content?: CmsContent | null } | null) => {
        if (data?.content) {
          setContent((prev) => ({ ...prev, ...data.content }));
        }
      })
      .catch(() => {});

    fetch('/api/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((cfg: { mapsApiKey?: string } | null) => {
        if (cfg?.mapsApiKey && !mapsApiKey) {
          setMapsApiKey(cfg.mapsApiKey);
        }
      })
      .catch(() => {});
  }, [mapsApiKey]);

  const openEnquiryModal = (courseName?: string) => {
    if (courseName) {
      setPreselectedCourse(courseName);
    }
    setEnquiryModalOpen(true);
  };

  const handleOpenCmsTab = (tab: string) => {
    setCmsTab(tab);
    setCmsOpen(true);
  };

  const handleSaveCms = async (next: CmsContent) => {
    const res = await fetch('/api/cms', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: next }),
    });
    if (!res.ok) {
      throw new Error('Failed to save CMS content');
    }
    setContent(next);
  };

  const handleResetCms = async () => {
    await fetch('/api/cms/reset', { method: 'POST' });
    setContent(DEFAULT_CMS_CONTENT);
  };

  const handleCloseCampusLocationModal = () => {
    try {
      window.sessionStorage.setItem(CAMPUS_POPUP_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setCampusLocationModalOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-neutral-900">
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar
          logoUrl={content.hero.logoUrl}
          onEnquireClick={() => openEnquiryModal()}
        />

        <main className="flex-1">
          {/* 1. Homepage */}
          <HeroSection
            hero={content.hero}
            onEnquireClick={() => openEnquiryModal()}
          />

          {/* 2. Global Achievements */}
          <GlobalAchievementsSection
            achievements={content.globalAchievements}
            note={content.globalAchievementsNote}
          />

          {/* 3. Your Pathway */}
          <RoadmapSection onEnquireCourse={(courseName) => openEnquiryModal(courseName)} />

          {/* 4. Courses We Offer */}
          <CoursesSection
            courses={content.courses}
            coursesNote={content.coursesNote}
            onSelectCourseForEnquiry={(courseName) => openEnquiryModal(courseName)}
          />

          {/* 5. Aircraft Fleet */}
          <FleetSection
            fleet={content.fleet}
            globalNote={content.fleetGlobalNote}
          />

          {/* 6. Student Testimonials (Vertical 9:16 Videos) */}
          <VideoTestimonialsSection
            videos={content.testimonialVideos}
            onOpenManageVideos={() => handleOpenCmsTab('videos')}
          />

          {/* 7. Contact Details */}
          <ContactSection
            contact={content.contact}
            courses={content.courses}
            preselectedCourse={preselectedCourse}
            mapsApiKey={mapsApiKey}
          />
        </main>

        <Footer
          contact={content.contact}
          logoUrl={content.hero.logoUrl}
          onOpenCms={() => handleOpenCmsTab('enquiries')}
        />

        {/* Floating Hyderabad Campus Locator Trigger */}
        {!campusLocationModalOpen && !enquiryModalOpen && !cmsOpen && (
          <button
            type="button"
            onClick={() => setCampusLocationModalOpen(true)}
            aria-label="Locate Our Campus – Airways Aviation Academy Hyderabad"
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-xs border border-neutral-300 hover:border-[#C8102E] text-neutral-900 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]"
          >
            <MapPin className="w-4 h-4 text-[#C8102E] shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold tracking-tight">
              Locate Our Campus
            </span>
          </button>
        )}

        <CampusLocationModal
          isOpen={campusLocationModalOpen && !enquiryModalOpen}
          contact={content.contact}
          onClose={handleCloseCampusLocationModal}
        />

        <EnquiryModal
          isOpen={enquiryModalOpen}
          courses={content.courses}
          preselectedCourse={preselectedCourse}
          onClose={() => setEnquiryModalOpen(false)}
        />

        <CmsDrawer
          isOpen={cmsOpen}
          initialTab={cmsTab}
          content={content}
          onClose={() => setCmsOpen(false)}
          onSaveContent={handleSaveCms}
          onResetContent={handleResetCms}
        />
      </div>
    </MotionConfig>
  );
}
