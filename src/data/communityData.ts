import type {
  AcademyEventItem,
  AcademyHighlightItem,
  AlumniProfileItem,
  ContactInfo,
  FacilityPhotoItem,
  SuccessStoryItem,
  TestimonialVideoItem,
  WhyChooseItem,
} from '../types/academy';

export const TESTIMONIAL_VIDEOS_DATA: TestimonialVideoItem[] = [
  {
    id: 'video-slot-1',
    videoUrl: 'https://www.youtube.com/embed/wIhx-27g8sk',
    studentName: 'Student Testimonial 01',
    description: 'Airways Aviation Academy – Hyderabad',
  },
  {
    id: 'video-slot-2',
    videoUrl: 'https://www.youtube.com/embed/YoiXUQDlxjU',
    studentName: 'Student Testimonial 02',
    description: 'Airways Aviation Academy – Hyderabad',
  },
  {
    id: 'video-slot-3',
    videoUrl: 'https://www.youtube.com/embed/Nikz3X4IEak',
    studentName: 'Student Testimonial 03',
    description: 'Airways Aviation Academy – Hyderabad',
  },
];

export const HIGHLIGHTS_DATA: AcademyHighlightItem[] = [
  {
    id: 'hl-structured-training',
    indexLabel: '01',
    title: 'Structured Pilot Training',
    description: 'A clear learning pathway towards professional pilot training.',
    category: 'Training Pathway',
    image: '/src/assets/images/commitment_pilot_pathway_1794903189831.jpg',
  },
  {
    id: 'hl-ground-school',
    indexLabel: '02',
    title: 'Dedicated Ground School',
    description: 'Aviation-focused theoretical learning.',
    category: 'Academic Core',
    image: '/src/assets/images/campus_hyderabad_classroom_1794825509292.jpg',
  },
  {
    id: 'hl-flight-exposure',
    indexLabel: '03',
    title: 'Flight Training Exposure',
    description: 'Practical aviation learning and flight training opportunities.',
    category: 'Flight Operations',
    image: '/src/assets/images/commitment_flight_training_1794903190515.jpg',
  },
  {
    id: 'hl-multi-engine',
    indexLabel: '04',
    title: 'Multi-Engine Training',
    description: 'Exposure to multi-engine aircraft training.',
    category: 'Diamond DA42 Flight Deck',
    image: '/src/assets/images/da42_twin_cockpit_1794903190513.jpg',
  },
  {
    id: 'hl-career-guidance',
    indexLabel: '05',
    title: 'Career Guidance',
    description: 'Guidance throughout the aviation training journey.',
    category: 'Mentorship',
    image: '/src/assets/images/commitment_career_mentorship_1794903190403.jpg',
  },
  {
    id: 'hl-international',
    indexLabel: '06',
    title: 'International Learning Environment',
    description: 'Exposure to a global aviation training network.',
    category: 'Global Network',
    image: '/src/assets/images/commitment_international_network_1794903190808.jpg',
  },
];

export const ALUMNI_NOTE =
  'Verified graduate profiles and confirmed aviation placements, editable directly by the marketing team.';

export const ALUMNI_DATA: AlumniProfileItem[] = [
  {
    id: 'alumni-slot-1',
    name: 'Verified Alumni Profile — Slot 01',
    courseCompleted: 'CPL / DGCA Ground School',
    organisation: 'Verified Airline (Editable)',
    designation: 'First Officer (Editable)',
    achievement: 'Editable verified milestone and placement record.',
    testimonial: '',
    photoUrl: '',
    isVerifiedPlaceholder: true,
  },
  {
    id: 'alumni-slot-2',
    name: 'Verified Alumni Profile — Slot 02',
    courseCompleted: 'DGCA Ground School & RTR',
    organisation: 'Verified Aviation Employer (Editable)',
    designation: 'Flight Crew (Editable)',
    achievement: 'Editable verified exam and rating milestone.',
    testimonial: '',
    photoUrl: '',
    isVerifiedPlaceholder: true,
  },
  {
    id: 'alumni-slot-3',
    name: 'Verified Alumni Profile — Slot 03',
    courseCompleted: 'Foundation & CPL Pathway',
    organisation: 'Verified Aviation Organisation (Editable)',
    designation: 'Commercial Pilot (Editable)',
    achievement: 'Editable verified graduate profile and career summary.',
    testimonial: '',
    photoUrl: '',
    isVerifiedPlaceholder: true,
  },
  {
    id: 'alumni-slot-4',
    name: 'Verified Alumni Profile — Slot 04',
    courseCompleted: 'DGCA Ground School',
    organisation: 'Verified Aviation Organisation (Editable)',
    designation: 'Aviation Professional (Editable)',
    achievement: 'Editable verified alumni achievement slot.',
    testimonial: '',
    photoUrl: '',
    isVerifiedPlaceholder: true,
  },
];

export const STORIES_DATA: SuccessStoryItem[] = [
  {
    id: 'story-1',
    studentName: 'Verified Cadet Milestone — Slot 01',
    milestoneTitle: 'DGCA Ground Examination Clearance',
    careerJourney: 'Structured classroom progression across Navigation, Meteorology, and Regulations.',
    currentStatus: 'Confirmed Milestone (Editable)',
    photoUrl: '/src/assets/images/cessna_172_cockpit_1795677426014.jpg',
    videoUrl: '',
    isVerifiedPlaceholder: true,
  },
  {
    id: 'story-2',
    studentName: 'Verified Cadet Milestone — Slot 02',
    milestoneTitle: 'Commercial Pilot Licence Progression',
    careerJourney: 'Solo consolidation, cross-country hours, and commercial flight skill checks.',
    currentStatus: 'CPL Attainment (Editable)',
    photoUrl: '/src/assets/images/metric_glass_cockpit_1794825508212.jpg',
    videoUrl: '',
    isVerifiedPlaceholder: true,
  },
  {
    id: 'story-3',
    studentName: 'Verified Cadet Milestone — Slot 03',
    milestoneTitle: 'Airline & Operations Readiness',
    careerJourney: 'Simulator proficiency, RTR licensing, and entry into commercial aviation.',
    currentStatus: 'Industry Transition (Editable)',
    photoUrl: '/src/assets/images/metric_aviation_crew_1794825507656.jpg',
    videoUrl: '',
    isVerifiedPlaceholder: true,
  },
];

export const FACILITIES_DATA: FacilityPhotoItem[] = [
  {
    id: 'fac-classroom',
    title: 'Hyderabad Ground School Classroom',
    category: 'Banjara Hills Campus',
    caption: 'Structured instructional space with aeronautical route displays.',
    image: '/src/assets/images/campus_hyderabad_classroom_1794825509292.jpg',
  },
  {
    id: 'fac-simulator',
    title: 'Flight Simulation Bay',
    category: 'Simulation Environment',
    caption: 'Enclosed flight deck simulator supporting IFR and procedural checks.',
    image: '/src/assets/images/metric_flight_simulator_1794825509313.jpg',
  },
  {
    id: 'fac-briefing',
    title: 'Cessna 172 Cockpit Pre-Flight Briefing',
    category: 'Instructor Guidance',
    caption: 'Checklist discipline and cockpit familiarisation led by experienced instructors.',
    image: '/src/assets/images/cessna_172_cockpit_1795677426014.jpg',
  },
  {
    id: 'fac-cockpit',
    title: 'Glass-Cockpit Avionics',
    category: 'Flight Deck',
    caption: 'Digital flight instrumentation preparing cadets for modern airliners.',
    image: '/src/assets/images/metric_glass_cockpit_1794825508212.jpg',
  },
  {
    id: 'fac-apron',
    title: 'International Flight Line',
    category: 'Global Operations',
    caption: 'Standardised training aircraft parked along international academy aprons.',
    image: '/src/assets/images/metric_fleet_lineup_1794825508022.jpg',
  },
  {
    id: 'fac-operations',
    title: 'Crew & Ramp Readiness',
    category: 'Aviation Standards',
    caption: 'Airside discipline across flight crew, cabin, and maintenance operations.',
    image: '/src/assets/images/metric_aviation_crew_1794825507656.jpg',
  },
];

export const EVENTS_DATA: AcademyEventItem[] = [
  {
    id: 'evt-seminar',
    title: 'Aviation Career Awareness Seminar',
    eventType: 'Seminar',
    dateLabel: 'Hyderabad Campus',
    caption: 'Orientation on DGCA licensing, medicals, and CPL pathways.',
    image: '/src/assets/images/campus_hyderabad_classroom_1794825509292.jpg',
  },
  {
    id: 'evt-workshop',
    title: 'Navigation & Flight Planning Workshop',
    eventType: 'Workshop',
    dateLabel: 'Academic Session',
    caption: 'Chart plotting, CRP-5 drills, and weather briefing practice.',
    image: '/src/assets/images/cessna_172_cockpit_1795677426014.jpg',
  },
  {
    id: 'evt-sim-session',
    title: 'Instrument Approach Familiarisation',
    eventType: 'Simulation',
    dateLabel: 'Training Bay',
    caption: 'Guided ILS procedures and cockpit resource management.',
    image: '/src/assets/images/metric_flight_simulator_1794825509313.jpg',
  },
  {
    id: 'evt-apron-visit',
    title: 'Aircraft Walk-Around Exposure',
    eventType: 'Flight Line',
    dateLabel: 'Field Activity',
    caption: 'Pre-flight inspection and cockpit ergonomics orientation.',
    image: '/src/assets/images/metric_fleet_lineup_1794825508022.jpg',
  },
];

export const WHY_CHOOSE_DATA: WhyChooseItem[] = [];

export const DEFAULT_CONTACT_INFO: ContactInfo = {
  academyName: 'Airways Aviation Academy – Hyderabad',
  addressLines: [
    'Unit #B3, Second Floor,',
    'Spaces & More Business Park,',
    'Banjara Hills,',
    'Hyderabad – 500 034.',
  ],
  phones: ['+91 83413 02965', '+91 97030 00737'],
  email: 'india@airwaysaviation.com',
  website: 'https://airwaysaviation.com/country/india/',
  instagramHandle: '@airwaysaviation.in',
  instagramUrl: 'https://www.instagram.com/airwaysaviation.in/',
  whatsappNumber: '918341302965',
  coordinates: { lat: 17.4252741, lng: 78.4234044 },
  placeId: 'ChIJA8HHpaaRyzsR86QIKSbk1ms',
  mapLocationLabel: 'Road No. 2, Banjara Hills, Hyderabad, Telangana, India (Near Annapurna Studios)',
};
