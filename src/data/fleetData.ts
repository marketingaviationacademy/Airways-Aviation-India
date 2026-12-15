import type { FleetAircraftItem } from '../types/academy';

export const FLEET_GLOBAL_NOTE =
  'Global group fleet exceeds 100 aircraft across international bases. Local training allocations and verified aircraft models are editable below.';

export const FLEET_DATA: FleetAircraftItem[] = [
  {
    id: 'single-engine-piston',
    modelName: 'Cessna 172 Single-Engine Trainer',
    scope: 'Training Platform',
    shortDescription:
      'Primary single-engine Cessna training aircraft supporting VFR circuits, instrument basics, and cross-country navigation.',
    trainingPurpose: 'Ab-initio flight manoeuvres, solo phases, and cross-country navigation.',
    specifications: [
      { label: 'Aircraft', value: 'Cessna 172 Skyhawk' },
      { label: 'Flight Deck', value: 'Garmin G1000 Dual-Display Cockpit' },
    ],
    exteriorImage: '/src/assets/images/commitment_flight_training_1794903190515.jpg',
    cockpitImage: '/src/assets/images/cessna_172_cockpit_1795677426014.jpg',
    isEditablePlaceholder: false,
  },
  {
    id: 'multi-engine-piston',
    modelName: 'Diamond DA42 Multi-Engine Trainer',
    scope: 'Multi-Engine Training',
    shortDescription:
      'Twin-engine Garmin G1000 aircraft built for multi-engine rating (MER), asymmetric drills, and IFR proficiency.',
    trainingPurpose: 'Multi-Engine Rating (MER), IFR procedures, and commercial flight checks.',
    specifications: [
      { label: 'Aircraft', value: 'Diamond DA42 Twin Star' },
      { label: 'Flight Deck', value: 'Garmin G1000 Dual-Display Glass Cockpit' },
    ],
    exteriorImage: '/src/assets/images/hero_aircraft_flight_1794825507022.jpg',
    cockpitImage: '/src/assets/images/da42_twin_cockpit_1794903190513.jpg',
    isEditablePlaceholder: false,
  },
  {
    id: 'global-fleet-apron',
    modelName: 'Standardised International Fleet',
    scope: 'Global Fleet',
    shortDescription:
      'Over 100 aircraft maintained across Airways Aviation international training locations.',
    trainingPurpose: 'Consistent progression from ground instruction to international flight lines.',
    specifications: [
      { label: 'Global Fleet', value: '100+ Aircraft Network-Wide' },
      { label: 'Simulators', value: '15+ Training Devices Globally' },
    ],
    exteriorImage: '/src/assets/images/metric_fleet_lineup_1794825508022.jpg',
    cockpitImage: '/src/assets/images/metric_flight_simulator_1794825509313.jpg',
    isEditablePlaceholder: true,
  },
];
