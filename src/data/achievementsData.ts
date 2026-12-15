import type { GlobalAchievementItem } from '../types/academy';

export const GLOBAL_ACHIEVEMENTS_NOTE =
  'Figures reflect Airways Aviation Group’s international legacy across all operating academies, distinct from the Hyderabad campus alone.';

export const GLOBAL_ACHIEVEMENTS_DATA: GlobalAchievementItem[] = [
  {
    id: 'years-experience',
    value: 45,
    suffix: '+',
    label: 'Years of Experience.',
    image: '/src/assets/images/metric_sky_aircraft_1794825506533.jpg',
    imageAlt: 'Training aircraft flying above clouds representing 45+ years of aviation experience',
  },
  {
    id: 'commercial-pilots',
    value: 12000,
    suffix: '+',
    label: 'Trained Commercial Airline Pilots.',
    image: '/src/assets/images/metric_glass_cockpit_1794825508212.jpg',
    imageAlt: 'Modern glass cockpit flight instruments representing 12,000+ trained airline pilots',
  },
  {
    id: 'cabin-ground-maintenance',
    value: 30000,
    suffix: '+',
    label: 'Cabin, Ground & Maintenance Graduates.',
    image: '/src/assets/images/metric_aviation_crew_1794825507656.jpg',
    imageAlt: 'Aviation cabin crew, pilots, and maintenance engineers on airport apron',
  },
  {
    id: 'aircraft-fleet',
    value: 100,
    suffix: '+',
    label: 'Aircraft in Fleet.',
    image: '/src/assets/images/metric_fleet_lineup_1794825508022.jpg',
    imageAlt: 'Lineup of training aircraft parked along airport tarmac',
  },
  {
    id: 'training-locations',
    value: 10,
    suffix: '+',
    label: 'Training & School Locations.',
    image: '/src/assets/images/metric_instructor_briefing_1794825507839.jpg',
    imageAlt: 'Flight instructor and student pilot inside dual-control cockpit',
  },
  {
    id: 'simulators',
    value: 15,
    suffix: '+',
    label: 'Simulators.',
    image: '/src/assets/images/metric_flight_simulator_1794825509313.jpg',
    imageAlt: 'Professional commercial flight simulator bay with runway visual',
  },
];
