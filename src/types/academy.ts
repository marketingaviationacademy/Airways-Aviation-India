export interface HeroContent {
  headline: string;
  supportingText: string;
  backgroundImage: string;
  campusTag: string;
  logoUrl: string;
}

export interface AboutContent {
  title: string;
  subtitle: string;
  paragraphs: string[];
  campusHighlights: string[];
  image: string;
  imageCaption: string;
}

export interface GlobalAchievementItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  image: string;
  imageAlt: string;
}

export interface AcademyHighlightItem {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  category: string;
  image?: string;
}

export interface FleetAircraftItem {
  id: string;
  modelName: string;
  scope: 'Global Fleet' | 'Training Platform' | 'Multi-Engine Training';
  shortDescription: string;
  trainingPurpose: string;
  specifications: Array<{ label: string; value: string }>;
  exteriorImage: string;
  cockpitImage: string;
  isEditablePlaceholder?: boolean;
}

export interface CourseSyllabusSection {
  title: string;
  items: string[];
  startNumber?: number;
  highlight?: boolean;
}

export interface CourseProgramItem {
  id: string;
  courseNumber?: string;
  name: string;
  category: 'Admission Programme' | 'DGCA Ground Module';
  shortIntro: string;
  duration: string;
  eligibility: string;
  learningAreas: string[];
  subjectsHeading?: string;
  subjects?: string[];
  complimentarySubject?: string;
  complimentaryLabel?: string;
  syllabusSections?: CourseSyllabusSection[];
  highlightNote?: string;
  footnote?: string;
  overview: string;
  isEditablePlaceholder?: boolean;
}

export interface AlumniProfileItem {
  id: string;
  name: string;
  courseCompleted: string;
  organisation: string;
  designation: string;
  achievement: string;
  testimonial: string;
  photoUrl: string;
  isVerifiedPlaceholder: boolean;
}

export interface SuccessStoryItem {
  id: string;
  studentName: string;
  milestoneTitle: string;
  careerJourney: string;
  currentStatus: string;
  photoUrl: string;
  videoUrl: string;
  isVerifiedPlaceholder: boolean;
}

export interface GlobalLocationItem {
  id: string;
  country: string;
  city: string;
  classification: 'Hyderabad Academy' | 'Global Network Location (Editable)';
  coordinates: [number, number]; // [lng, lat]
  description: string;
  image: string;
  isEditablePlaceholder?: boolean;
}

export interface FacilityPhotoItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
}

export interface AcademyEventItem {
  id: string;
  title: string;
  eventType: string;
  dateLabel: string;
  caption: string;
  image: string;
  videoUrl?: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

export interface ContactInfo {
  academyName: string;
  addressLines: string[];
  phones: string[];
  email: string;
  website: string;
  instagramHandle: string;
  instagramUrl: string;
  whatsappNumber: string;
  coordinates: { lat: number; lng: number };
  placeId?: string;
  mapLocationLabel?: string;
}

export interface TestimonialVideoItem {
  id: string;
  videoUrl: string;
  studentName: string;
  description: string;
}

export interface CmsContent {
  hero: HeroContent;
  about: AboutContent;
  globalAchievementsNote: string;
  globalAchievements: GlobalAchievementItem[];
  highlights: AcademyHighlightItem[];
  fleetGlobalNote: string;
  fleet: FleetAircraftItem[];
  coursesNote: string;
  courses: CourseProgramItem[];
  alumniNote: string;
  alumni: AlumniProfileItem[];
  stories: SuccessStoryItem[];
  testimonialVideos: TestimonialVideoItem[];
  videoTestimonialUrl: string;
  globalPresenceNote: string;
  globalLocations: GlobalLocationItem[];
  facilities: FacilityPhotoItem[];
  events: AcademyEventItem[];
  whyChoose: WhyChooseItem[];
  contact: ContactInfo;
  webhookUrl?: string;
}

export interface EnquiryPayload {
  studentName: string;
  mobileNumber: string;
  email: string;
  dateOfBirth: string;
  qualification: string;
  courseInterested: string;
  message: string;
}

export interface EnquiryRecord extends EnquiryPayload {
  id: string;
  createdAt: string;
  webhookStatus: 'not_configured' | 'forwarded' | 'failed';
}
