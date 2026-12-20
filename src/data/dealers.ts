import type { MarketRegion } from '../config/currency';

export interface DealerLocation {
  id: string;
  name: string;
  city: string;
  country: string;
  market: MarketRegion;
  tier: 'Flagship Showroom' | 'Private Lounge' | 'International Allocation Desk';
  addressPlaceholder: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  hours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  servicesOffered: string[];
  isPlaceholderNotice: string;
}

export const DEALER_LOCATIONS: DealerLocation[] = [
  {
    id: 'pk-lahore',
    name: 'FERRADO Flagship Gallery — Lahore',
    city: 'Lahore',
    country: 'Pakistan',
    market: 'PK',
    tier: 'Flagship Showroom',
    addressPlaceholder:
      'Address Placeholder: Gulberg Main Boulevard Luxury Automotive Corridor, Lahore, Punjab, Pakistan',
    phonePlaceholder: '+92 (0) 42 0000 0001 (Placeholder)',
    emailPlaceholder: 'lahore@ferrado.example (Placeholder)',
    hours: {
      weekdays: '10:00 AM – 8:00 PM PKT',
      saturday: '11:00 AM – 8:00 PM PKT',
      sunday: 'Private Appointments Only',
    },
    coordinates: { lat: 31.512, lng: 74.351 },
    servicesOffered: [
      'Verified Showroom Viewing',
      'Private Commissioning Suite',
      '220-Point Inspection Bay',
      'PKR Trade-In Appraisal',
    ],
    isPlaceholderNotice:
      'Placeholder showroom address and contact numbers shown for demonstration. Replace with verified corporate premises and registered phone lines prior to public launch.',
  },
  {
    id: 'pk-islamabad',
    name: 'FERRADO Diplomatic & Executive Lounge — Islamabad',
    city: 'Islamabad',
    country: 'Pakistan',
    market: 'PK',
    tier: 'Private Lounge',
    addressPlaceholder:
      'Address Placeholder: Blue Area / F-6 Executive Enclave, Islamabad Capital Territory, Pakistan',
    phonePlaceholder: '+92 (0) 51 0000 0002 (Placeholder)',
    emailPlaceholder: 'islamabad@ferrado.example (Placeholder)',
    hours: {
      weekdays: '10:00 AM – 7:30 PM PKT',
      saturday: '11:00 AM – 6:30 PM PKT',
      sunday: 'Closed',
    },
    coordinates: { lat: 33.712, lng: 73.058 },
    servicesOffered: [
      '4x4 & Armored-Ready Fleet Advisory',
      'Executive SUV Showcase',
      'Electric Charging Readiness Briefing',
    ],
    isPlaceholderNotice:
      'Placeholder showroom address and contact numbers shown for demonstration.',
  },
  {
    id: 'pk-karachi',
    name: 'FERRADO Coastal Atelier — Karachi',
    city: 'Karachi',
    country: 'Pakistan',
    market: 'PK',
    tier: 'Private Lounge',
    addressPlaceholder:
      'Address Placeholder: Clifton Block 4 / Marine Promenade, Karachi, Sindh, Pakistan',
    phonePlaceholder: '+92 (0) 21 0000 0003 (Placeholder)',
    emailPlaceholder: 'karachi@ferrado.example (Placeholder)',
    hours: {
      weekdays: '10:30 AM – 8:00 PM PKT',
      saturday: '11:30 AM – 7:30 PM PKT',
      sunday: 'Private Appointments Only',
    },
    coordinates: { lat: 24.8138, lng: 67.0299 },
    servicesOffered: [
      'Collector Coupe Viewing',
      'After-Sales Concierge',
      'Documentation Consultation',
    ],
    isPlaceholderNotice:
      'Placeholder showroom address and contact numbers shown for demonstration.',
  },
  {
    id: 'intl-dubai',
    name: 'FERRADO International Desk — Dubai',
    city: 'Dubai',
    country: 'United Arab Emirates',
    market: 'INTL',
    tier: 'International Allocation Desk',
    addressPlaceholder:
      'Address Placeholder: DIFC / Sheikh Zayed Automotive Pavilion, Dubai, UAE',
    phonePlaceholder: '+971 4 000 0001 (Placeholder)',
    emailPlaceholder: 'dubai@ferrado.example (Placeholder)',
    hours: {
      weekdays: '9:30 AM – 8:00 PM GST',
      saturday: '10:00 AM – 6:00 PM GST',
      sunday: 'By Appointment',
    },
    coordinates: { lat: 25.2116, lng: 55.2816 },
    servicesOffered: [
      'GCC & International Spec Sourcing',
      'USD Valuation & Escrow Consultation',
      'Pre-Shipment Technical Dossier',
    ],
    isPlaceholderNotice:
      'Placeholder international desk location and telephone shown. International logistics, customs clearance, and registration depend on verified commercial contracts.',
  },
  {
    id: 'intl-geneva',
    name: 'FERRADO European Concierge — Geneva',
    city: 'Geneva',
    country: 'Switzerland',
    market: 'INTL',
    tier: 'International Allocation Desk',
    addressPlaceholder:
      'Address Placeholder: Rue du Rhône Luxury Concierge Suite, Geneva, Switzerland',
    phonePlaceholder: '+41 22 000 0002 (Placeholder)',
    emailPlaceholder: 'geneva@ferrado.example (Placeholder)',
    hours: {
      weekdays: '9:00 AM – 6:30 PM CET',
      saturday: '10:00 AM – 4:00 PM CET',
      sunday: 'Closed',
    },
    coordinates: { lat: 46.2044, lng: 6.1432 },
    servicesOffered: [
      'European Marque Allocation Advisory',
      'Collector Provenance Verification',
      'Bespoke Commissioning',
    ],
    isPlaceholderNotice:
      'Placeholder international concierge address and phone line shown for demonstration.',
  },
  {
    id: 'intl-london',
    name: 'FERRADO Mayfair Advisory — London',
    city: 'London',
    country: 'United Kingdom',
    market: 'INTL',
    tier: 'International Allocation Desk',
    addressPlaceholder:
      'Address Placeholder: Mayfair Curzon Corridor, London, United Kingdom',
    phonePlaceholder: '+44 20 0000 0003 (Placeholder)',
    emailPlaceholder: 'london@ferrado.example (Placeholder)',
    hours: {
      weekdays: '9:30 AM – 6:30 PM GMT',
      saturday: '10:00 AM – 5:00 PM GMT',
      sunday: 'Closed',
    },
    coordinates: { lat: 51.5094, lng: -0.1492 },
    servicesOffered: [
      'Right-Hand Drive UK & Commonwealth Spec Sourcing',
      'Private Client Inspections',
      'EV Portfolio Advisory',
    ],
    isPlaceholderNotice:
      'Placeholder international concierge address and phone line shown for demonstration.',
  },
];
