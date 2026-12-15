import type { CmsContent } from '../types/academy';
import { GLOBAL_ACHIEVEMENTS_DATA, GLOBAL_ACHIEVEMENTS_NOTE } from './achievementsData';
import {
  ALUMNI_DATA,
  ALUMNI_NOTE,
  DEFAULT_CONTACT_INFO,
  EVENTS_DATA,
  FACILITIES_DATA,
  HIGHLIGHTS_DATA,
  STORIES_DATA,
  TESTIMONIAL_VIDEOS_DATA,
  WHY_CHOOSE_DATA,
} from './communityData';
import { COURSES_DATA, COURSES_NOTE } from './coursesData';
import { FLEET_DATA, FLEET_GLOBAL_NOTE } from './fleetData';
import { GLOBAL_LOCATIONS_DATA, GLOBAL_PRESENCE_NOTE } from './globalLocationsData';

export const DEFAULT_CMS_CONTENT: CmsContent = {
  hero: {
    headline: 'YOUR DREAM. OUR DIRECTION.',
    supportingText:
      'Structured pilot training and international aviation education at Airways Aviation Academy – Hyderabad.',
    backgroundImage: '/src/assets/images/hero_aircraft_flight_1794825507022.jpg',
    campusTag: 'Hyderabad Academy · India',
    logoUrl: '/assets/aistudio/airways-aviation-academy_637de75fef046_f0564dbd.png',
  },
  about: {
    title: 'International Standard in Pilot Education',
    subtitle: 'Airways Aviation Academy – Hyderabad, India',
    paragraphs: [
      'Airways Aviation is an international aviation training organisation backed by more than 45 years of global experience preparing commercial pilots, cabin crew, and aviation specialists.',
      'Our Banjara Hills, Hyderabad academy delivers structured DGCA Ground School and Aviation Foundation instruction, connecting aspiring cadets with international flight training pathways.',
    ],
    campusHighlights: [],
    image: '/src/assets/images/campus_hyderabad_classroom_1794825509292.jpg',
    imageCaption: 'Airways Aviation Academy Ground School — Hyderabad.',
  },
  globalAchievementsNote: GLOBAL_ACHIEVEMENTS_NOTE,
  globalAchievements: GLOBAL_ACHIEVEMENTS_DATA,
  highlights: HIGHLIGHTS_DATA,
  fleetGlobalNote: FLEET_GLOBAL_NOTE,
  fleet: FLEET_DATA,
  coursesNote: COURSES_NOTE,
  courses: COURSES_DATA,
  alumniNote: ALUMNI_NOTE,
  alumni: ALUMNI_DATA,
  stories: STORIES_DATA,
  testimonialVideos: TESTIMONIAL_VIDEOS_DATA,
  videoTestimonialUrl: '',
  globalPresenceNote: GLOBAL_PRESENCE_NOTE,
  globalLocations: GLOBAL_LOCATIONS_DATA,
  facilities: FACILITIES_DATA,
  events: EVENTS_DATA,
  whyChoose: WHY_CHOOSE_DATA,
  contact: DEFAULT_CONTACT_INFO,
  webhookUrl: '',
};
