export type VehicleBrand =
  | 'Porsche'
  | 'Ferrari'
  | 'BMW'
  | 'Toyota'
  | 'Mercedes-Benz'
  | 'Audi'
  | 'Lamborghini'
  | 'Range Rover'
  | 'Lexus'
  | 'Rolls-Royce';

export type VehicleCategory =
  | 'Sports & Supercar'
  | 'Luxury Sedan'
  | 'SUV & 4x4'
  | 'Double-Cabin Pickup'
  | 'Electric Mobility'
  | 'Commercial & Utility';

export type FuelType = 'Petrol' | 'Hybrid' | 'Electric' | 'Diesel';

export type AvailabilityStatus = 'Available Now' | 'In Transit' | 'By Allocation';

export type InventoryVerification = 'Verified Showroom' | 'Curated Sample Showcase';

export interface ElectricSpecs {
  batteryCapacity: string;
  rangeWLTP: string;
  dcFastCharging: string;
  acHomeCharging: string;
  architecture: string;
}

export interface VehicleSpecs {
  engine: string;
  horsepower: string;
  torque: string;
  acceleration: string;
  topSpeed: string;
  transmission: string;
  drivetrain: string;
  seating: string;
  exteriorColor: string;
  interiorColor: string;
  electric?: ElectricSpecs;
}

export interface Vehicle {
  id: string;
  slug: string;
  brand: VehicleBrand;
  name: string;
  year: number;
  category: VehicleCategory;
  fuelType: FuelType;
  isElectricFocus?: boolean;
  isFeatured?: boolean;
  isHeroFlagship?: boolean;
  pricePKR: number;
  priceUSD: number;
  mileage: string;
  availability: AvailabilityStatus;
  inventoryType: InventoryVerification;
  locationLabel: string;
  tagline: string;
  description: string;
  images: {
    hero: string;
    exterior: string[];
    interior: string[];
  };
  specs: VehicleSpecs;
  highlights: string[];
}

const INTERIOR_PORSCHE_LEATHER =
  'https://images.unsplash.com/photo-1794979488803-f1a98c1a1340?auto=format&fit=crop&w=1400&q=85';
const INTERIOR_MODERN_DASH =
  'https://images.unsplash.com/photo-1748214311838-576a62d44c7d?auto=format&fit=crop&w=1400&q=85';
const INTERIOR_DIGITAL_COCKPIT =
  'https://images.unsplash.com/photo-1750210505977-3b151b0e14bf?auto=format&fit=crop&w=1400&q=85';

export const VEHICLES: Vehicle[] = [
  // ================= PORSCHE =================
  {
    id: 'por-911-gt3-rs',
    slug: 'porsche-911-gt3-rs',
    brand: 'Porsche',
    name: '911 GT3 RS',
    year: 2025,
    category: 'Sports & Supercar',
    fuelType: 'Petrol',
    isFeatured: true,
    isHeroFlagship: true,
    pricePKR: 168_000_000,
    priceUSD: 325_000,
    mileage: '1,150 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Lahore Flagship Vault (Verified Sample Chassis)',
    tagline: 'Naturally aspirated 9,000 RPM track telemetry with active DRS aerodynamics.',
    description:
      'Engineered with active swan-neck rear aero generating 860 kg of downforce at 285 km/h, the 992-generation 911 GT3 RS pairs motorsport-derived carbon fiber bodywork with a high-revving 4.0-liter flat-six.',
    images: {
      hero: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1786811870319-16bef2f27310?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_PORSCHE_LEATHER, INTERIOR_DIGITAL_COCKPIT],
    },
    specs: {
      engine: '4.0L Naturally Aspirated Flat-6',
      horsepower: '525 PS (518 hp)',
      torque: '465 Nm',
      acceleration: '3.2 s',
      topSpeed: '296 km/h',
      transmission: '7-Speed PDK Dual-Clutch',
      drivetrain: 'Rear-Wheel Drive',
      seating: '2 Seats (Carbon Bucket)',
      exteriorColor: 'Ice Grey Metallic / Exposed Carbon',
      interiorColor: 'Black Race-Tex & GT Silver Stitching',
    },
    highlights: [
      'Weissach Package carbon roof & anti-roll bars',
      'Porsche Ceramic Composite Brakes (PCCB)',
      'Front axle lift system for urban road clearance',
      'Steering wheel rotary PASM & PTV Plus dampers',
    ],
  },
  {
    id: 'por-911-carrera',
    slug: 'porsche-911-carrera',
    brand: 'Porsche',
    name: '911 Carrera',
    year: 2025,
    category: 'Sports & Supercar',
    fuelType: 'Petrol',
    isFeatured: true,
    pricePKR: 94_500_000,
    priceUSD: 148_000,
    mileage: '2,400 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Karachi Atelier',
    tagline: 'The timeless silhouette distilled for grand touring precision.',
    description:
      'Balancing daily composure with unmistakable twin-turbo flat-six balance, the 911 Carrera offers effortless grand touring poise with Sport Chrono launch capability.',
    images: {
      hero: 'https://images.unsplash.com/photo-1794979486392-e517081d2821?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1794979486392-e517081d2821?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1794979490653-e447b46f143d?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_PORSCHE_LEATHER, INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: '3.0L Twin-Turbocharged Flat-6',
      horsepower: '394 PS (388 hp)',
      torque: '450 Nm',
      acceleration: '3.9 s',
      topSpeed: '294 km/h',
      transmission: '8-Speed PDK',
      drivetrain: 'Rear-Wheel Drive',
      seating: '2+2 Coupe',
      exteriorColor: 'Agate Grey Metallic',
      interiorColor: 'Cognac Club Leather',
    },
    highlights: [
      'Sport Chrono Package with mode switch',
      'BOSE Surround Sound & Matrix LED headlamps',
      'Adaptive 14-way comfort seats with memory',
    ],
  },
  {
    id: 'por-cayenne',
    slug: 'porsche-cayenne',
    brand: 'Porsche',
    name: 'Cayenne E-Hybrid',
    year: 2025,
    category: 'SUV & 4x4',
    fuelType: 'Hybrid',
    pricePKR: 79_000_000,
    priceUSD: 132_000,
    mileage: '3,800 km',
    availability: 'Available Now',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Islamabad Lounge',
    tagline: 'Executive 4x4 command fused with plug-in hybrid torque.',
    description:
      'Redesigned twin-valve adaptive air suspension allows the Cayenne E-Hybrid to glide across executive boulevards while preserving unmistakable Porsche cornering poise.',
    images: {
      hero: 'https://images.unsplash.com/photo-1692491670426-ebe98287a02a?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1692491670426-ebe98287a02a?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1753332665845-7e23af68e1e1?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH, INTERIOR_PORSCHE_LEATHER],
    },
    specs: {
      engine: '3.0L V6 Turbo + Electric Motor',
      horsepower: '470 PS (463 hp)',
      torque: '650 Nm',
      acceleration: '4.9 s',
      topSpeed: '254 km/h',
      transmission: '8-Speed Tiptronic S',
      drivetrain: 'Active All-Wheel Drive (4x4)',
      seating: '5 Passengers',
      exteriorColor: 'Chromite Black Metallic',
      interiorColor: 'Black / Bordeaux Red Two-Tone Leather',
    },
    highlights: [
      'Up to 74 km pure electric city range (WLTP)',
      'Adaptive 2-chamber air suspension',
      'Panoramic glass roof & 4-zone climate control',
    ],
  },
  {
    id: 'por-panamera',
    slug: 'porsche-panamera',
    brand: 'Porsche',
    name: 'Panamera GTS',
    year: 2025,
    category: 'Luxury Sedan',
    fuelType: 'Petrol',
    pricePKR: 88_000_000,
    priceUSD: 156_000,
    mileage: '1,900 km',
    availability: 'In Transit',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Dubai Allocation Desk',
    tagline: 'Four-door executive silhouette powered by a twin-turbo V8.',
    description:
      'Combining executive rear cabin comfort with Porsche Active Ride stability, the Panamera GTS delivers long-distance velocity with grand touring refinement.',
    images: {
      hero: 'https://images.unsplash.com/photo-1753332665845-7e23af68e1e1?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1753332665845-7e23af68e1e1?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1753332665346-a5aadbe8ed51?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_PORSCHE_LEATHER, INTERIOR_DIGITAL_COCKPIT],
    },
    specs: {
      engine: '4.0L Twin-Turbo V8',
      horsepower: '500 PS (493 hp)',
      torque: '660 Nm',
      acceleration: '3.8 s',
      topSpeed: '302 km/h',
      transmission: '8-Speed PDK',
      drivetrain: 'All-Wheel Drive',
      seating: '4+1 Executive',
      exteriorColor: 'Volcano Grey Metallic',
      interiorColor: 'Black Leather with Race-Tex Headliner',
    },
    highlights: [
      'Rear-axle steering & Sport Exhaust',
      'Passenger display & Burmester 3D audio',
      'Soft-close doors and acoustic laminated glass',
    ],
  },
  {
    id: 'por-taycan',
    slug: 'porsche-taycan',
    brand: 'Porsche',
    name: 'Taycan Turbo S',
    year: 2025,
    category: 'Electric Mobility',
    fuelType: 'Electric',
    isElectricFocus: true,
    isFeatured: true,
    pricePKR: 112_000_000,
    priceUSD: 209_000,
    mileage: '420 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Lahore Flagship Vault',
    tagline: '800-volt electric benchmark delivering repeatable launch precision.',
    description:
      'Featuring a 105 kWh Performance Battery Plus and 320 kW peak DC charging, the updated Taycan Turbo S rockets to 100 km/h in 2.4 seconds while delivering serene silent cruising.',
    images: {
      hero: 'https://images.unsplash.com/photo-1792854345535-28f1e115d379?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1792854345535-28f1e115d379?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1664680766151-ce58b50b4213?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_DIGITAL_COCKPIT, INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: 'Dual Permanent-Magnet Synchronous Motors',
      horsepower: '952 PS (Overboost)',
      torque: '1,110 Nm',
      acceleration: '2.4 s',
      topSpeed: '260 km/h',
      transmission: '2-Speed Rear / Single-Speed Front',
      drivetrain: 'All-Wheel Drive',
      seating: '4+1 Grand Tourer',
      exteriorColor: 'Dolomite Silver Metallic',
      interiorColor: 'Slate Grey Olea Club Leather',
      electric: {
        batteryCapacity: '105 kWh Gross (97 kWh Net)',
        rangeWLTP: '630 km (WLTP Combined)',
        dcFastCharging: '10–80% in 18 mins (up to 320 kW)',
        acHomeCharging: '11 kW / 22 kW On-Board Charger',
        architecture: '800V High-Voltage Platform',
      },
    },
    highlights: [
      'Push-to-Pass +95 PS 10-second boost mode',
      'Porsche Active Ride hydraulic suspension',
      'Electrochromic panoramic glass roof',
    ],
  },

  // ================= FERRARI =================
  {
    id: 'fer-296-gtb',
    slug: 'ferrari-296-gtb',
    brand: 'Ferrari',
    name: '296 GTB',
    year: 2025,
    category: 'Sports & Supercar',
    fuelType: 'Hybrid',
    isFeatured: true,
    pricePKR: 195_000_000,
    priceUSD: 365_000,
    mileage: '890 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Dubai Allocation Desk',
    tagline: 'Maranello’s 120-degree V6 plug-in hybrid berlinetta redefining driving emotion.',
    description:
      'Affectionately dubbed the Piccolo V12 for its crystalline acoustic signature, the 296 GTB unleashes 830 CV through a crisp rear-wheel-drive chassis with razor-sharp transition control.',
    images: {
      hero: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_PORSCHE_LEATHER, INTERIOR_DIGITAL_COCKPIT],
    },
    specs: {
      engine: '3.0L 120° Twin-Turbo V6 + MGU-K Motor',
      horsepower: '830 CV (819 hp)',
      torque: '740 Nm',
      acceleration: '2.9 s',
      topSpeed: '330 km/h',
      transmission: '8-Speed F1 Dual-Clutch',
      drivetrain: 'Rear-Wheel Drive',
      seating: '2 Seats',
      exteriorColor: 'Rosso Corsa',
      interiorColor: 'Cuoio Saddle Leather & Carbon',
    },
    highlights: [
      'eDrive silent electric mode up to 25 km',
      'Assetto Fiorano carbon aero option eligible',
      'Scuderia Ferrari shields & carbon LED steering wheel',
    ],
  },
  {
    id: 'fer-roma',
    slug: 'ferrari-roma',
    brand: 'Ferrari',
    name: 'Roma',
    year: 2024,
    category: 'Sports & Supercar',
    fuelType: 'Petrol',
    pricePKR: 158_000_000,
    priceUSD: 278_000,
    mileage: '1,620 km',
    availability: 'By Allocation',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Geneva Concierge',
    tagline: 'La Nuova Dolce Vita expressed in timeless front-mid V8 proportions.',
    description:
      'Sculpted with pure monolithic surfacing devoid of cluttered vents, the Ferrari Roma elevates timeless Italian grand touring with an award-winning twin-turbo V8.',
    images: {
      hero: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_PORSCHE_LEATHER, INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: '3.9L Twin-Turbo V8',
      horsepower: '620 CV (612 hp)',
      torque: '760 Nm',
      acceleration: '3.4 s',
      topSpeed: '320 km/h',
      transmission: '8-Speed F1 Dual-Clutch',
      drivetrain: 'Rear-Wheel Drive',
      seating: '2+2 Grand Tourer',
      exteriorColor: 'Grigio Titanio Metallizzato',
      interiorColor: 'Sabbia & Nero Dual Cockpit',
    },
    highlights: [
      'Dual-cockpit symmetrical cabin architecture',
      '5-position Manettino including Race mode',
      'Magneride dual-mode adaptive dampers',
    ],
  },
  {
    id: 'fer-sf90-stradale',
    slug: 'ferrari-sf90-stradale',
    brand: 'Ferrari',
    name: 'SF90 Stradale',
    year: 2025,
    category: 'Sports & Supercar',
    fuelType: 'Hybrid',
    isFeatured: true,
    pricePKR: 295_000_000,
    priceUSD: 545_000,
    mileage: '380 km',
    availability: 'By Allocation',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Geneva / Dubai Private Vault',
    tagline: '1,000 CV tri-motor hybrid flagship marking a watershed in Maranello engineering.',
    description:
      'Combining a 780 CV twin-turbo V8 with three electric motors delivering torque vectoring on the front axle, the SF90 Stradale accelerates to 100 km/h in 2.5 seconds.',
    images: {
      hero: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_DIGITAL_COCKPIT, INTERIOR_PORSCHE_LEATHER],
    },
    specs: {
      engine: '4.0L Twin-Turbo V8 + 3 Electric Motors',
      horsepower: '1,000 CV (986 hp)',
      torque: '800 Nm (ICE)',
      acceleration: '2.5 s',
      topSpeed: '340 km/h',
      transmission: '8-Speed F1 Dual-Clutch',
      drivetrain: 'RAC-e All-Wheel Drive',
      seating: '2 Seats',
      exteriorColor: 'Rosso Imola',
      interiorColor: 'Nero Alcantara & Carbon Racing Seats',
    },
    highlights: [
      'Shut-off Gurney active rear aerodynamics',
      'Curved 16-inch HD instrument cluster',
      'eManettino with eDrive, Hybrid, Performance & Qualify',
    ],
  },

  // ================= BMW =================
  {
    id: 'bmw-m4-competition',
    slug: 'bmw-m4-competition',
    brand: 'BMW',
    name: 'M4 Competition xDrive',
    year: 2025,
    category: 'Sports & Supercar',
    fuelType: 'Petrol',
    isFeatured: true,
    pricePKR: 62_500_000,
    priceUSD: 94_000,
    mileage: '1,400 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Lahore Flagship Vault',
    tagline: 'TwinPower inline-six precision paired with rear-biased M xDrive grip.',
    description:
      'Powered by the forged S58 twin-turbo inline-six, the M4 Competition xDrive delivers savage acceleration and selectable 2WD drift dynamics wrapped in sculpted M Carbon trim.',
    images: {
      hero: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1685458454496-2a2e19c3d10a?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_DIGITAL_COCKPIT, INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: '3.0L Twin-Turbo Inline-6 (S58)',
      horsepower: '530 PS (523 hp)',
      torque: '650 Nm',
      acceleration: '3.5 s',
      topSpeed: '290 km/h (M Driver’s Pack)',
      transmission: '8-Speed M Steptronic',
      drivetrain: 'M xDrive AWD (Selectable 2WD)',
      seating: '4 Passengers',
      exteriorColor: 'Frozen Portimao Blue / Brooklyn Grey',
      interiorColor: 'Kyalami Orange / Black Merino',
    },
    highlights: [
      'M Carbon exterior & bucket seat package',
      'M Drive Professional lap & drift analyzer',
      'Laserlight adaptive headlamps',
    ],
  },
  {
    id: 'bmw-m5',
    slug: 'bmw-m5',
    brand: 'BMW',
    name: 'M5 Sedan',
    year: 2025,
    category: 'Luxury Sedan',
    fuelType: 'Hybrid',
    pricePKR: 78_000_000,
    priceUSD: 124_000,
    mileage: '950 km',
    availability: 'In Transit',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Karachi Atelier',
    tagline: 'Executive authority engineered with M Hybrid V8 force.',
    description:
      'The new-generation M5 fuses a high-revving 4.4-liter V8 with an electrified M eDrive powertrain, offering serene silent urban transit and 727 PS autobahn dominance.',
    images: {
      hero: 'https://images.unsplash.com/photo-1603189617530-6d32306f57c5?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1603189617530-6d32306f57c5?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1685458454496-2a2e19c3d10a?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH, INTERIOR_DIGITAL_COCKPIT],
    },
    specs: {
      engine: '4.4L Twin-Turbo V8 + Electric Motor',
      horsepower: '727 PS (717 hp)',
      torque: '1,000 Nm',
      acceleration: '3.5 s',
      topSpeed: '305 km/h',
      transmission: '8-Speed M Steptronic',
      drivetrain: 'M xDrive AWD',
      seating: '5 Passengers',
      exteriorColor: 'Isle of Man Green / Frozen Deep Grey',
      interiorColor: 'Silverstone / Black Extended Merino',
    },
    highlights: [
      'Bowers & Wilkins Diamond Surround Audio',
      'Integral Active Steering & M Carbon roof',
      '69 km electric-only zero-emission commute mode',
    ],
  },
  {
    id: 'bmw-x5',
    slug: 'bmw-x5',
    brand: 'BMW',
    name: 'X5 xDrive50e',
    year: 2025,
    category: 'SUV & 4x4',
    fuelType: 'Hybrid',
    pricePKR: 54_000_000,
    priceUSD: 82_000,
    mileage: '2,800 km',
    availability: 'Available Now',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Islamabad Lounge',
    tagline: 'Versatile luxury 4x4 command with long-range plug-in hybrid poise.',
    description:
      'Commanding Pakistani highways and Alpine passes alike, the X5 xDrive50e delivers near-100 km electric capability alongside a silky 3.0-liter inline-six.',
    images: {
      hero: 'https://images.unsplash.com/photo-1685458454496-2a2e19c3d10a?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1685458454496-2a2e19c3d10a?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH, INTERIOR_DIGITAL_COCKPIT],
    },
    specs: {
      engine: '3.0L Inline-6 Turbo + Electric Motor',
      horsepower: '490 PS (483 hp)',
      torque: '700 Nm',
      acceleration: '4.8 s',
      topSpeed: '250 km/h',
      transmission: '8-Speed Sport Steptronic',
      drivetrain: 'xDrive All-Wheel Drive (4x4)',
      seating: '5 Passengers',
      exteriorColor: 'Mineral White Metallic',
      interiorColor: 'Coffee Sensafin Quilted',
    },
    highlights: [
      'Two-axle adaptive air suspension',
      'Sky Lounge panoramic LED glass roof',
      'BMW Curved Display with Operating System 8.5',
    ],
  },
  {
    id: 'bmw-7-series',
    slug: 'bmw-7-series',
    brand: 'BMW',
    name: '7 Series (740i M Sport)',
    year: 2025,
    category: 'Luxury Sedan',
    fuelType: 'Hybrid',
    pricePKR: 76_000_000,
    priceUSD: 108_000,
    mileage: '1,100 km',
    availability: 'Available Now',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Karachi Atelier',
    tagline: 'First-class executive lounge with 31.3-inch 8K Theatre Screen.',
    description:
      'Built around passenger tranquility, the flagship 7 Series unites crystal Iconic Glow exterior architecture with Cashmere wool rear lounge seating.',
    images: {
      hero: 'https://images.unsplash.com/photo-1603189617530-6d32306f57c5?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1603189617530-6d32306f57c5?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH, INTERIOR_PORSCHE_LEATHER],
    },
    specs: {
      engine: '3.0L TwinPower Inline-6 + 48V Mild Hybrid',
      horsepower: '381 PS (375 hp)',
      torque: '540 Nm',
      acceleration: '5.4 s',
      topSpeed: '250 km/h',
      transmission: '8-Speed Steptronic',
      drivetrain: 'Rear / xDrive AWD',
      seating: '5 Passengers (Executive Lounge)',
      exteriorColor: 'Sapphire Black / Oxide Grey Two-Tone',
      interiorColor: 'Smoke White Merino & Cashmere Wool',
    },
    highlights: [
      'Automatic power doors & Executive Lounge recline',
      '31.3-inch BMW Theatre Screen with Bowers & Wilkins',
      'Interaction Bar ambient crystal lighting',
    ],
  },
  {
    id: 'bmw-i7-xdrive60',
    slug: 'bmw-i7-xdrive60',
    brand: 'BMW',
    name: 'i7 xDrive60',
    year: 2025,
    category: 'Electric Mobility',
    fuelType: 'Electric',
    isElectricFocus: true,
    pricePKR: 84_500_000,
    priceUSD: 132_000,
    mileage: '150 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Lahore Flagship Vault',
    tagline: 'Whisper-quiet all-electric flagship engineered for effortless chauffeur elegance.',
    description:
      'Delivering 625 km of WLTP zero-emission range and dual-motor AWD thrust, the BMW i7 pairs Hans Zimmer IconicSounds with diplomatic-grade acoustic insulation.',
    images: {
      hero: 'https://images.unsplash.com/photo-1664680766151-ce58b50b4213?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1664680766151-ce58b50b4213?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_DIGITAL_COCKPIT, INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: 'Dual BMW eDrive 5th-Gen Motors',
      horsepower: '544 PS (536 hp)',
      torque: '745 Nm',
      acceleration: '4.7 s',
      topSpeed: '240 km/h',
      transmission: 'Single-Speed Direct Drive',
      drivetrain: 'Electric All-Wheel Drive',
      seating: '5 Passengers',
      exteriorColor: 'Tanzanite Blue II Metallic',
      interiorColor: 'Tartufo Merino Leather',
      electric: {
        batteryCapacity: '105.7 kWh Gross (101.7 kWh Net)',
        rangeWLTP: '625 km (WLTP)',
        dcFastCharging: '10–80% in 34 mins (195 kW DC)',
        acHomeCharging: '22 kW 3-Phase AC Support',
        architecture: '400V CLAR Electric Architecture',
      },
    },
    highlights: [
      'Duty-advantaged EV luxury import profile in Pakistan',
      'Executive rear touchscreens in door armrests',
      'Adaptive regenerative braking & air suspension',
    ],
  },

  // ================= MERCEDES-BENZ =================
  {
    id: 'mb-s-class',
    slug: 'mercedes-benz-s-class',
    brand: 'Mercedes-Benz',
    name: 'S-Class (S 580 4MATIC)',
    year: 2025,
    category: 'Luxury Sedan',
    fuelType: 'Hybrid',
    isFeatured: true,
    pricePKR: 98_000_000,
    priceUSD: 135_000,
    mileage: '1,250 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Islamabad Lounge',
    tagline: 'The undisputed global benchmark of executive luxury and chauffeur poise.',
    description:
      'Equipped with E-ACTIVE BODY CONTROL and MBUX Rear Seat Entertainment, the S 580 4MATIC balances effortless twin-turbo V8 authority with cathedral-like cabin calm.',
    images: {
      hero: 'https://images.unsplash.com/photo-1577546311477-67ef792021b7?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1577546311477-67ef792021b7?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1559167628-9394a8576f33?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_DIGITAL_COCKPIT, INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: '4.0L Biturbo V8 + 48V EQ Boost',
      horsepower: '503 PS (496 hp)',
      torque: '700 Nm',
      acceleration: '4.4 s',
      topSpeed: '250 km/h',
      transmission: '9G-TRONIC 9-Speed Automatic',
      drivetrain: '4MATIC All-Wheel Drive',
      seating: '4+1 First-Class Rear Suite',
      exteriorColor: 'Obsidian Black Metallic',
      interiorColor: 'Macchiato Beige Exclusive Nappa',
    },
    highlights: [
      'Burmester High-End 4D Surround Sound',
      'Rear-axle steering up to 10 degrees',
      'Chauffeur package with calf rest & rear airbags',
    ],
  },
  {
    id: 'mb-e-class',
    slug: 'mercedes-benz-e-class',
    brand: 'Mercedes-Benz',
    name: 'E-Class (E 350 AMG Line)',
    year: 2025,
    category: 'Luxury Sedan',
    fuelType: 'Petrol',
    pricePKR: 46_500_000,
    priceUSD: 71_000,
    mileage: '2,100 km',
    availability: 'Available Now',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Lahore Flagship Vault',
    tagline: 'Intelligent executive sedan tailored for daily distinction.',
    description:
      'Featuring the MBUX Superscreen and refined mild-hybrid responsiveness, the W214 E-Class pairs timeless three-box elegance with next-generation driver assistance.',
    images: {
      hero: 'https://images.unsplash.com/photo-1559167628-9394a8576f33?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1559167628-9394a8576f33?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_DIGITAL_COCKPIT, INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: '2.0L Turbo Inline-4 + 48V Mild Hybrid',
      horsepower: '258 PS (255 hp)',
      torque: '400 Nm',
      acceleration: '6.1 s',
      topSpeed: '250 km/h',
      transmission: '9G-TRONIC Automatic',
      drivetrain: '4MATIC / Rear-Wheel Drive',
      seating: '5 Passengers',
      exteriorColor: 'Nautic Blue Metallic',
      interiorColor: 'Sienna Brown / Black Leather',
    },
    highlights: [
      'MBUX Superscreen glass cockpit',
      'DIGITAL LIGHT adaptive headlamps',
      'AIRMATIC suspension with continuous damping',
    ],
  },
  {
    id: 'mb-g-class',
    slug: 'mercedes-benz-g-class',
    brand: 'Mercedes-Benz',
    name: 'G-Class (AMG G 63)',
    year: 2025,
    category: 'SUV & 4x4',
    fuelType: 'Petrol',
    isFeatured: true,
    pricePKR: 154_000_000,
    priceUSD: 235_000,
    mileage: '780 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Lahore Flagship Vault',
    tagline: 'Hand-built twin-turbo V8 icon with three locking 4x4 differentials.',
    description:
      'Unmistakable bank-vault door latches, side-exit AMG performance exhaust, and genuine body-on-frame off-road hardware make the G 63 equally revered in Mayfair, Dubai, and Islamabad.',
    images: {
      hero: 'https://images.unsplash.com/photo-1709473559904-78a8048a2371?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1709473559904-78a8048a2371?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_PORSCHE_LEATHER, INTERIOR_DIGITAL_COCKPIT],
    },
    specs: {
      engine: '4.0L Handcrafted AMG Biturbo V8',
      horsepower: '585 PS (577 hp)',
      torque: '850 Nm',
      acceleration: '4.4 s',
      topSpeed: '240 km/h',
      transmission: 'AMG SPEEDSHIFT TCT 9G',
      drivetrain: 'Permanent 4x4 + 3 Differential Locks',
      seating: '5 Passengers',
      exteriorColor: 'MANUFAKTUR Night Black Magno',
      interiorColor: 'Bengal Red / Black Diamond Nappa',
    },
    highlights: [
      'AMG ACTIVE RIDE CONTROL hydraulic roll stabilization',
      '22-inch forged cross-spoke matte black wheels',
      '100% climbing gradient & 700 mm fording depth',
    ],
  },
  {
    id: 'mb-eqs-580',
    slug: 'mercedes-benz-eqs-580',
    brand: 'Mercedes-Benz',
    name: 'EQS 580 4MATIC',
    year: 2025,
    category: 'Electric Mobility',
    fuelType: 'Electric',
    isElectricFocus: true,
    pricePKR: 89_000_000,
    priceUSD: 138_000,
    mileage: '320 km',
    availability: 'Available Now',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Dubai Allocation Desk',
    tagline: 'One-bow aerodynamic silhouette with up to 770 km WLTP electric range.',
    description:
      'Sculpted in the wind tunnel to achieve a record-low 0.20 drag coefficient, the EQS 580 houses the 56-inch MBUX Hyperscreen and HEPA air filtration.',
    images: {
      hero: 'https://images.unsplash.com/photo-1672644087841-7c28b3e501ee?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1672644087841-7c28b3e501ee?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_DIGITAL_COCKPIT, INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: 'Dual Permanently Excited Electric Motors',
      horsepower: '523 PS (516 hp)',
      torque: '855 Nm',
      acceleration: '4.3 s',
      topSpeed: '210 km/h',
      transmission: 'Single-Speed Fixed Ratio',
      drivetrain: '4MATIC Electric AWD',
      seating: '5 Passengers',
      exteriorColor: 'High-Tech Silver / Obsidian Black',
      interiorColor: 'Neva Grey / Biscay Blue Nappa',
      electric: {
        batteryCapacity: '118 kWh Usable Lithium-Ion',
        rangeWLTP: '770 km (WLTP)',
        dcFastCharging: '10–80% in 31 mins (200 kW DC)',
        acHomeCharging: '22 kW AC Wallbox Compatible',
        architecture: 'Dedicated EVA2 Electric Platform',
      },
    },
    highlights: [
      '56-inch curved glass MBUX Hyperscreen',
      'ENERGIZING AIR CONTROL Plus HEPA filtration',
      '10-degree active rear-axle steering',
    ],
  },
  {
    id: 'mb-sprinter-executive',
    slug: 'mercedes-benz-sprinter-executive',
    brand: 'Mercedes-Benz',
    name: 'Sprinter Executive VIP Lounge',
    year: 2025,
    category: 'Commercial & Utility',
    fuelType: 'Diesel',
    pricePKR: 48_000_000,
    priceUSD: 112_000,
    mileage: '450 km',
    availability: 'By Allocation',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Lahore / Dubai Custom Conversion',
    tagline: 'Bespoke mobile boardroom and diplomatic utility transport.',
    description:
      'Engineered for executive delegations, golf retreats, and VIP diplomatic mobility, this high-roof Sprinter combines commercial durability with handcrafted Nappa captain chairs.',
    images: {
      hero: 'https://images.unsplash.com/photo-1540173326398-4df078dae14e?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1540173326398-4df078dae14e?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH, INTERIOR_PORSCHE_LEATHER],
    },
    specs: {
      engine: '2.0L Bi-Turbo Diesel (OM654)',
      horsepower: '190 PS',
      torque: '450 Nm',
      acceleration: '11.2 s',
      topSpeed: '165 km/h',
      transmission: '9G-TRONIC Commercial Automatic',
      drivetrain: 'Rear-Wheel / AWD Utility Option',
      seating: '7 VIP Captain Chairs + Crew',
      exteriorColor: 'Obsidian Black Metallic',
      interiorColor: 'Bespoke Champagne & Saddle Leather',
    },
    highlights: [
      'Dual 43-inch 4K conference displays & satellite Wi-Fi prep',
      'Acoustic thermal privacy partition',
      'Commercial-grade reinforced suspension & luggage vault',
    ],
  },

  // ================= TOYOTA =================
  {
    id: 'toy-land-cruiser',
    slug: 'toyota-land-cruiser-300',
    brand: 'Toyota',
    name: 'Land Cruiser 300 ZX',
    year: 2025,
    category: 'SUV & 4x4',
    fuelType: 'Petrol',
    isFeatured: true,
    pricePKR: 118_000_000,
    priceUSD: 115_000,
    mileage: '920 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Islamabad Lounge',
    tagline: 'Unbreakable TNGA-F ladder-frame authority built for northern passes and diplomatic convoys.',
    description:
      'Powered by a twin-turbo V6 that surpasses previous V8s in torque and efficiency, the Land Cruiser 300 ZX remains Pakistan’s gold standard for commanding all-terrain prestige.',
    images: {
      hero: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1669428800842-5f1d3645cef2?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH, INTERIOR_PORSCHE_LEATHER],
    },
    specs: {
      engine: '3.5L Twin-Turbo V6 (V35A-FTS)',
      horsepower: '415 PS (409 hp)',
      torque: '650 Nm',
      acceleration: '6.7 s',
      topSpeed: '210 km/h',
      transmission: '10-Speed Direct Shift Automatic',
      drivetrain: 'Full-Time 4WD + Crawl Control',
      seating: '7 Passengers',
      exteriorColor: 'Precious White Pearl / Attitude Black',
      interiorColor: 'Crimson / Black Semi-Aniline Leather',
    },
    highlights: [
      'Multi-Terrain Select & 4-Camera Multi-Terrain Monitor',
      'JBL 14-speaker Reference Sound & Cool Box',
      'Adaptive Variable Suspension (AVS) & Rear LSD',
    ],
  },
  {
    id: 'toy-prado',
    slug: 'toyota-land-cruiser-prado',
    brand: 'Toyota',
    name: 'Prado (J250 TX-L / First Edition)',
    year: 2025,
    category: 'SUV & 4x4',
    fuelType: 'Petrol',
    pricePKR: 68_500_000,
    priceUSD: 78_000,
    mileage: '1,600 km',
    availability: 'Available Now',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Lahore Flagship Vault',
    tagline: 'Heritage boxy geometry reborn on the flagship 300-series chassis.',
    description:
      'Returning to pure functional 4x4 proportions, the new Land Cruiser Prado J250 combines urban agility with stabilizer disconnect mechanics for Karakoram expeditions.',
    images: {
      hero: 'https://images.unsplash.com/photo-1669428800842-5f1d3645cef2?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1669428800842-5f1d3645cef2?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: '2.4L Turbocharged Inline-4 (i-FORCE)',
      horsepower: '281 PS',
      torque: '430 Nm',
      acceleration: '8.2 s',
      topSpeed: '185 km/h',
      transmission: '8-Speed Direct Shift',
      drivetrain: 'Full-Time 4x4 with Center & Rear Locks',
      seating: '7 Passengers',
      exteriorColor: 'Sand / Heritage Two-Tone',
      interiorColor: 'Chateau Leather',
    },
    highlights: [
      'Stabilizer Bar Disconnect Mechanism (SDM)',
      'Digital rear-view mirror & Head-Up Display',
      'High-clearance approach & departure bumpers',
    ],
  },
  {
    id: 'toy-fortuner',
    slug: 'toyota-fortuner-legender',
    brand: 'Toyota',
    name: 'Fortuner Legender 4x4',
    year: 2025,
    category: 'SUV & 4x4',
    fuelType: 'Diesel',
    pricePKR: 20_500_000,
    priceUSD: 52_000,
    mileage: '600 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Lahore · Islamabad · Karachi',
    tagline: 'Pakistan’s definitive 7-seat body-on-frame 4x4 all-rounder.',
    description:
      'Configured with the torquey 1GD-FTV 2.8L turbo-diesel and two-tone crimson/black interior, the Fortuner Legender thrives equally in metropolitan business districts and rugged mountain terrain.',
    images: {
      hero: 'https://images.unsplash.com/photo-1588291496559-15818e8f6fff?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1588291496559-15818e8f6fff?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: '2.8L 1GD-FTV Turbo Diesel',
      horsepower: '204 PS (201 hp)',
      torque: '500 Nm',
      acceleration: '9.8 s',
      topSpeed: '180 km/h',
      transmission: '6-Speed Sequential Automatic',
      drivetrain: 'Part-Time 4x4 with Low Range',
      seating: '7 Passengers',
      exteriorColor: 'Attitude Black / Pearl White Two-Tone',
      interiorColor: 'Black & Maroon Perforated Leather',
    },
    highlights: [
      'Dual-zone climate control & ventilated front seats',
      'Downhill Assist & Active Traction Control (A-TRC)',
      '360-degree Panoramic View Monitor',
    ],
  },
  {
    id: 'toy-hilux-revo',
    slug: 'toyota-hilux-revo-rocco',
    brand: 'Toyota',
    name: 'Hilux Revo Rocco 4x4',
    year: 2025,
    category: 'Double-Cabin Pickup',
    fuelType: 'Diesel',
    pricePKR: 15_800_000,
    priceUSD: 44_500,
    mileage: '350 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Lahore · Islamabad · Karachi',
    tagline: 'Commanding double-cabin 4x4 pickup for estate, overland, and security utility.',
    description:
      'Equipped with heavy-duty double-wishbone front suspension, rear differential lock, and 500 Nm diesel torque, the Hilux Revo Rocco is built for demanding commercial estates and northern expeditions.',
    images: {
      hero: 'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: '2.8L 1GD-FTV Intercooled Turbo Diesel',
      horsepower: '204 PS',
      torque: '500 Nm',
      acceleration: '10.1 s',
      topSpeed: '175 km/h',
      transmission: '6-Speed Automatic with Eco/Power Modes',
      drivetrain: '4x4 Transfer Case + Rear Diff Lock',
      seating: '5 Passengers (Double Cabin + Cargo Deck)',
      exteriorColor: 'Oxide Bronze / Attitude Black',
      interiorColor: 'Black Sport Leather & Metallic Accents',
    },
    highlights: [
      'Rocco matte black overfenders & bedliner sports bar',
      '3,500 kg braked towing & high-payload utility bed',
      'Dual-zone climate & Rear AC vents for rear passengers',
    ],
  },

  // ================= OTHER LUXURY & EXOTIC BRANDS =================
  {
    id: 'aud-rs-etron-gt',
    slug: 'audi-rs-e-tron-gt',
    brand: 'Audi',
    name: 'RS e-tron GT Performance',
    year: 2025,
    category: 'Electric Mobility',
    fuelType: 'Electric',
    isElectricFocus: true,
    pricePKR: 74_000_000,
    priceUSD: 168_000,
    mileage: '280 km',
    availability: 'Available Now',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Karachi Atelier',
    tagline: 'Sculpted quattro grand tourer delivering 925 PS of silent velocity.',
    description:
      'Sharing its J1 800-volt underpinnings with Stuttgart’s finest, the RS e-tron GT Performance adds carbon-ceramic stopping power and push-to-pass electric overboost.',
    images: {
      hero: 'https://images.unsplash.com/photo-1790700462244-8c33148e1d87?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1790700462244-8c33148e1d87?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_DIGITAL_COCKPIT, INTERIOR_MODERN_DASH],
    },
    specs: {
      engine: 'Dual Synchronous Electric Motors',
      horsepower: '925 PS (Launch Control)',
      torque: '1,027 Nm',
      acceleration: '2.5 s',
      topSpeed: '250 km/h',
      transmission: '2-Speed Planetary Rear Drive',
      drivetrain: 'Electric quattro AWD',
      seating: '4+1 Grand Tourer',
      exteriorColor: 'Bedford Green / Kemora Grey',
      interiorColor: 'Dinamica Microfiber & Matte Carbon',
      electric: {
        batteryCapacity: '105 kWh Gross (97 kWh Net)',
        rangeWLTP: '592 km (WLTP)',
        dcFastCharging: '10–80% in 18 mins (320 kW)',
        acHomeCharging: '11 kW / 22 kW AC',
        architecture: '800V J1 Performance Platform',
      },
    },
    highlights: [
      'Active air suspension with pitch/roll compensation',
      'Matte forged carbon roof & aero blades',
      'Bang & Olufsen 3D Premium Audio',
    ],
  },
  {
    id: 'aud-r8-v10',
    slug: 'audi-r8-v10-performance',
    brand: 'Audi',
    name: 'R8 V10 Performance Quattro',
    year: 2024,
    category: 'Sports & Supercar',
    fuelType: 'Petrol',
    pricePKR: 122_000_000,
    priceUSD: 215_000,
    mileage: '2,150 km',
    availability: 'By Allocation',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'London Mayfair Desk',
    tagline: 'Final-era 5.2-liter naturally aspirated V10 collector edition.',
    description:
      'One of the last pure naturally aspirated ten-cylinder supercars ever produced, offering everyday quattro traction and an unforgettable 8,700 RPM crescendo.',
    images: {
      hero: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1790700462244-8c33148e1d87?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_DIGITAL_COCKPIT, INTERIOR_PORSCHE_LEATHER],
    },
    specs: {
      engine: '5.2L Naturally Aspirated V10',
      horsepower: '620 PS (602 hp)',
      torque: '580 Nm',
      acceleration: '3.1 s',
      topSpeed: '331 km/h',
      transmission: '7-Speed S tronic Dual-Clutch',
      drivetrain: 'quattro All-Wheel Drive',
      seating: '2 Seats',
      exteriorColor: 'Suzuka Grey / Mythos Black Sideblades',
      interiorColor: 'Fine Nappa Diamond-Stitched Black',
    },
    highlights: [
      'Ceramic brake discs & carbon-fiber engine bay',
      'Audi Virtual Cockpit with Performance mode',
      'Collector-grade low-mileage provenance',
    ],
  },
  {
    id: 'lam-huracan-tecnica',
    slug: 'lamborghini-huracan-tecnica',
    brand: 'Lamborghini',
    name: 'Huracán Tecnica',
    year: 2024,
    category: 'Sports & Supercar',
    fuelType: 'Petrol',
    isFeatured: true,
    pricePKR: 182_000_000,
    priceUSD: 315_000,
    mileage: '1,100 km',
    availability: 'Available Now',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Dubai Allocation Desk',
    tagline: 'Bridge between Sant’Agata road refinement and STO track telemetry.',
    description:
      'Fitted with the 640 CV STO engine, rear-wheel steering, and hexagonal titanium exhausts, the Huracán Tecnica delivers pure analog Italian drama.',
    images: {
      hero: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_PORSCHE_LEATHER, INTERIOR_DIGITAL_COCKPIT],
    },
    specs: {
      engine: '5.2L Naturally Aspirated V10',
      horsepower: '640 CV (631 hp)',
      torque: '565 Nm',
      acceleration: '3.2 s',
      topSpeed: '325 km/h',
      transmission: '7-Speed LDF Dual-Clutch',
      drivetrain: 'Rear-Wheel Drive + Rear Steering',
      seating: '2 Seats',
      exteriorColor: 'Arancio Xanto / Grigio Titans',
      interiorColor: 'Nero Ade Alcantara & Contrast Stitching',
    },
    highlights: [
      'LDVI integrated vehicle dynamics controller',
      '35% higher rear downforce with 20% less drag than EVO',
      'Front lifting system & carbon-ceramic brakes',
    ],
  },
  {
    id: 'rr-autobiography',
    slug: 'range-rover-autobiography-lwb',
    brand: 'Range Rover',
    name: 'Autobiography LWB',
    year: 2025,
    category: 'SUV & 4x4',
    fuelType: 'Hybrid',
    isFeatured: true,
    pricePKR: 138_000_000,
    priceUSD: 185_000,
    mileage: '640 km',
    availability: 'Available Now',
    inventoryType: 'Verified Showroom',
    locationLabel: 'Islamabad Lounge',
    tagline: 'Modernist British sanctuary with all-terrain Terrain Response 2 command.',
    description:
      'Long-wheelbase Executive Class rear seating, Meridian Signature Active Noise Cancellation, and 4.4L V8 twin-turbo authority make the Autobiography the quintessential diplomatic flagship.',
    images: {
      hero: 'https://images.unsplash.com/photo-1773417889638-1ac69931f7c9?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1773417889638-1ac69931f7c9?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1671614415338-68728dd833ea?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1549632891-a0bea6d0355b?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH, INTERIOR_PORSCHE_LEATHER],
    },
    specs: {
      engine: '4.4L Twin-Turbo V8 Mild Hybrid',
      horsepower: '530 PS (523 hp)',
      torque: '750 Nm',
      acceleration: '4.7 s',
      topSpeed: '250 km/h',
      transmission: '8-Speed ZF Automatic',
      drivetrain: 'Intelligent All-Wheel Drive (4x4)',
      seating: '4 Executive Class / 5 Configurable',
      exteriorColor: 'Ostuni Pearl White / Santorini Black',
      interiorColor: 'Perlino Semi-Aniline Leather & Satin Walnut',
    },
    highlights: [
      '35-speaker Meridian Signature Active Noise Cancellation',
      'Powered deployable rear center club table & fridge',
      'Electronic Air Suspension with Dynamic Response Pro',
    ],
  },
  {
    id: 'lex-lx600',
    slug: 'lexus-lx-600-vip',
    brand: 'Lexus',
    name: 'LX 600 VIP Executive',
    year: 2025,
    category: 'SUV & 4x4',
    fuelType: 'Petrol',
    pricePKR: 126_000_000,
    priceUSD: 134_000,
    mileage: '1,300 km',
    availability: 'Available Now',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'Karachi Atelier',
    tagline: 'Takumi craftsmanship paired with legendary body-on-frame endurance.',
    description:
      'Featuring 4-seat VIP rear ottoman architecture, 25-speaker Mark Levinson Reference audio, and twin-turbo V6 composure, the LX 600 blends indestructible off-road capability with bespoke hospitality.',
    images: {
      hero: 'https://images.unsplash.com/photo-1603050087224-98d2e1e8930a?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1603050087224-98d2e1e8930a?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH, INTERIOR_PORSCHE_LEATHER],
    },
    specs: {
      engine: '3.5L Twin-Turbo V6',
      horsepower: '415 PS (409 hp)',
      torque: '650 Nm',
      acceleration: '6.9 s',
      topSpeed: '210 km/h',
      transmission: '10-Speed Direct-Shift Automatic',
      drivetrain: 'Full-Time 4WD + Active Height Control',
      seating: '4 VIP / 7 Standard',
      exteriorColor: 'Sonic Titanium',
      interiorColor: 'Sunflare Brown Semi-Aniline Leather',
    },
    highlights: [
      '48-degree reclining rear VIP massage lounge',
      '25-speaker Mark Levinson Reference 3D Surround',
      'Fingerprint engine authentication & Cool Box',
    ],
  },
  {
    id: 'rr-spectre',
    slug: 'rolls-royce-spectre',
    brand: 'Rolls-Royce',
    name: 'Spectre Ultra-Luxury Electric',
    year: 2025,
    category: 'Electric Mobility',
    fuelType: 'Electric',
    isElectricFocus: true,
    isFeatured: true,
    pricePKR: 265_000_000,
    priceUSD: 465_000,
    mileage: '190 km',
    availability: 'By Allocation',
    inventoryType: 'Curated Sample Showcase',
    locationLabel: 'London / Dubai Allocation Desk',
    tagline: 'First and foremost a Rolls-Royce; effortlessly, silently electric.',
    description:
      'Built on the all-aluminum Architecture of Luxury with Planar Suspension and Starlight Doors, Spectre fulfills Sir Henry Royce’s century-old vision of absolute vibration-free silence.',
    images: {
      hero: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1600&q=85',
      exterior: [
        'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1600&q=85',
      ],
      interior: [INTERIOR_MODERN_DASH, INTERIOR_PORSCHE_LEATHER],
    },
    specs: {
      engine: 'Dual Separately Excited Synchronous Motors',
      horsepower: '585 PS (577 hp)',
      torque: '900 Nm',
      acceleration: '4.5 s',
      topSpeed: '250 km/h',
      transmission: 'Single-Speed Direct Drive',
      drivetrain: 'All-Wheel Drive',
      seating: '4 Grand Tourer',
      exteriorColor: 'Tempest Grey / Black Diamond Two-Tone',
      interiorColor: 'Grace White & Cashmere Bespoke',
      electric: {
        batteryCapacity: '102 kWh Usable (700 kg Acoustic Subframe)',
        rangeWLTP: '530 km (WLTP)',
        dcFastCharging: '10–80% in 34 mins (195 kW)',
        acHomeCharging: '22 kW 3-Phase AC',
        architecture: 'All-Aluminum Architecture of Luxury 3.0',
      },
    },
    highlights: [
      '4,796 fiber-optic Starlight Doors & Illuminated Fascia',
      'Planar Suspension decoupling anti-roll bars on straights',
      'Illuminated Pantheon Grille & Spirit of Ecstasy aero-sculpted',
    ],
  },
];

export const ALL_BRANDS: VehicleBrand[] = [
  'Porsche',
  'Ferrari',
  'BMW',
  'Mercedes-Benz',
  'Toyota',
  'Audi',
  'Lamborghini',
  'Range Rover',
  'Lexus',
  'Rolls-Royce',
];

export const ALL_CATEGORIES: VehicleCategory[] = [
  'Sports & Supercar',
  'Luxury Sedan',
  'SUV & 4x4',
  'Double-Cabin Pickup',
  'Electric Mobility',
  'Commercial & Utility',
];

export const ALL_FUEL_TYPES: FuelType[] = ['Petrol', 'Hybrid', 'Electric', 'Diesel'];

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.slug === slug);
}

export function searchVehicles(query: string): Vehicle[] {
  const q = query.trim().toLowerCase();
  if (!q) return VEHICLES;
  const tokens = q.split(/\s+/).filter(Boolean);
  return VEHICLES.filter((v) => {
    const haystack = [
      v.brand,
      v.name,
      v.category,
      v.fuelType,
      String(v.year),
      v.tagline,
      v.specs.engine,
      v.availability,
      v.inventoryType,
    ]
      .join(' ')
      .toLowerCase();
    return tokens.every((tok) => haystack.includes(tok));
  });
}
