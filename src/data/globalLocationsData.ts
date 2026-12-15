import type { GlobalLocationItem } from '../types/academy';

export const GLOBAL_PRESENCE_NOTE =
  'Click any highlighted region to view our Hyderabad campus or editable international network locations.';

export const GLOBAL_LOCATIONS_DATA: GlobalLocationItem[] = [
  {
    id: 'hyderabad-india',
    country: 'India',
    city: 'Hyderabad (Banjara Hills)',
    classification: 'Hyderabad Academy',
    coordinates: [78.4347, 17.4156],
    description:
      'Dedicated DGCA Ground School classrooms, student briefings, and admissions counselling in Banjara Hills, Hyderabad.',
    image: '/src/assets/images/campus_hyderabad_classroom_1794825509292.jpg',
    isEditablePlaceholder: false,
  },
  {
    id: 'australia-hub',
    country: 'Australia',
    city: 'International Training Network (Editable)',
    classification: 'Global Network Location (Editable)',
    coordinates: [153.4, -28.0],
    description:
      'International flight training network location. Campus specifics editable via Content Manager.',
    image: '/src/assets/images/metric_fleet_lineup_1794825508022.jpg',
    isEditablePlaceholder: true,
  },
  {
    id: 'europe-france',
    country: 'France',
    city: 'European Training Network (Editable)',
    classification: 'Global Network Location (Editable)',
    coordinates: [3.8767, 43.6108],
    description:
      'European training network hub. Specific base and EASA details editable via Content Manager.',
    image: '/src/assets/images/metric_sky_aircraft_1794825506533.jpg',
    isEditablePlaceholder: true,
  },
  {
    id: 'europe-spain',
    country: 'Spain',
    city: 'Iberian Training Network (Editable)',
    classification: 'Global Network Location (Editable)',
    coordinates: [-0.3763, 39.4699],
    description:
      'European flight operations hub. Verified campus particulars editable via Content Manager.',
    image: '/src/assets/images/hero_aircraft_flight_1794825507022.jpg',
    isEditablePlaceholder: true,
  },
  {
    id: 'uk-network',
    country: 'United Kingdom',
    city: 'UK Aviation Network (Editable)',
    classification: 'Global Network Location (Editable)',
    coordinates: [-1.31, 51.83],
    description:
      'UK theoretical and aviation training location within the global network.',
    image: '/src/assets/images/metric_flight_simulator_1794825509313.jpg',
    isEditablePlaceholder: true,
  },
  {
    id: 'middle-east-network',
    country: 'United Arab Emirates',
    city: 'Middle East Network (Editable)',
    classification: 'Global Network Location (Editable)',
    coordinates: [55.2708, 25.2048],
    description:
      'Regional aviation pathway office supporting students across the Middle East and South Asia.',
    image: '/src/assets/images/metric_aviation_crew_1794825507656.jpg',
    isEditablePlaceholder: true,
  },
];
