export interface FerradoService {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'Advisory' | 'Technical' | 'Acquisition' | 'Ownership';
  description: string;
  highlights: string[];
  turnaround: string;
  marketAvailability: 'Pakistan & International' | 'Pakistan Flagship & Verified Partners';
  image: string;
}

export const FERRADO_SERVICES: FerradoService[] = [
  {
    id: 'srv-inspection',
    slug: 'vehicle-inspection',
    title: 'Vehicle Inspection',
    subtitle: '220-Point Forensic & Telemetry Audit',
    category: 'Technical',
    description:
      'Before any automobile enters the FERRADO vault or changes hands privately, our master diagnostics team conducts micrometer paint-depth mapping, ECU over-rev telemetry checks, battery state-of-health verification, and undercarriage laser alignment.',
    highlights: [
      'Paint-depth micrometer scan across every body panel',
      'OBD-II & factory diagnostic log review (DME / hybrid HV battery health)',
      'Chassis provenance & chassis-number documentation audit',
      'Signed digital inspection dossier prior to acquisition',
    ],
    turnaround: '24–48 Hours',
    marketAvailability: 'Pakistan & International',
    image:
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'srv-maintenance',
    slug: 'maintenance-consultation',
    title: 'Maintenance Consultation',
    subtitle: 'Factory Schedule & Preservation Planning',
    category: 'Technical',
    description:
      'Tailored preservation roadmaps for naturally aspirated exotics, plug-in hybrid hypercars, high-voltage EVs, and overland 4x4 platforms operating in South Asian or global climates.',
    highlights: [
      'High-ambient thermal & fuel-octane calibration guidance',
      'PPF, acoustic glass, and ceramic preservation advisory',
      'Authorized specialist workshop coordination',
      'Annual seasonal storage & trickle-charge protocols',
    ],
    turnaround: 'Same-Day Advisory',
    marketAvailability: 'Pakistan & International',
    image:
      'https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'srv-sourcing',
    slug: 'vehicle-sourcing',
    title: 'Vehicle Sourcing',
    subtitle: 'Private Global & Domestic Allocation Search',
    category: 'Acquisition',
    description:
      'Can not locate a specific Porsche PTS specification, Ferrari Atelier build, or armored-ready Land Cruiser? Our sourcing desk locates verified units from vetted partner inventories subject to formal contractual clearance.',
    highlights: [
      'Right-hand & left-hand specification sourcing',
      'Direct build-slot & pre-owned provenance verification',
      'Transparent itemized cost breakdown before commitment',
      'Subject to verified commercial & customs arrangements',
    ],
    turnaround: '5–15 Business Days',
    marketAvailability: 'Pakistan & International',
    image:
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'srv-trade-in',
    slug: 'trade-in-assistance',
    title: 'Trade-In Assistance',
    subtitle: 'Seamless Collection Transition & Valuation',
    category: 'Acquisition',
    description:
      'Upgrade or rebalance your garage effortlessly. FERRADO evaluates existing luxury sedans, performance coupes, and flagship 4x4s against transparent market benchmarks for direct equity credit.',
    highlights: [
      'Confidential on-site or digital appraisal within 24 hours',
      'Direct value offset toward incoming FERRADO inventory',
      'Consignment showcase option for rare collector builds',
      'Structured ownership & title transfer coordination',
    ],
    turnaround: '24–72 Hours',
    marketAvailability: 'Pakistan Flagship & Verified Partners',
    image:
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'srv-financing',
    slug: 'financing-inquiry',
    title: 'Financing Inquiry',
    subtitle: 'Bespoke Capital & Leasing Introductions',
    category: 'Acquisition',
    description:
      'Private introductions to regulated financial institutions offering tailored auto finance, Shariah-compliant Ijarah structures in Pakistan, or international private banking liquidity solutions.',
    highlights: [
      'Conventional & Islamic auto-finance structure guidance',
      'Corporate fleet & executive leasing options',
      'Transparent tenure, down-payment, and documentation overview',
      'Financing remains subject to lender approval & local regulations',
    ],
    turnaround: '2–5 Business Days',
    marketAvailability: 'Pakistan & International',
    image:
      'https://images.unsplash.com/photo-1577546311477-67ef792021b7?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'srv-after-sales',
    slug: 'after-sales-support',
    title: 'After-Sales Support',
    subtitle: 'Concierge Care Beyond Handover',
    category: 'Ownership',
    description:
      'Dedicated ownership liaison from day one: enclosed flatbed recovery scheduling, genuine OEM parts procurement, recall monitoring, and periodic concierge wellness checks.',
    highlights: [
      'Enclosed climate-safe transport scheduling',
      'OEM replacement component & tire logistics',
      'Dedicated relationship manager for service bookings',
      'Comprehensive warranty & extended protection guidance',
    ],
    turnaround: 'Priority Concierge',
    marketAvailability: 'Pakistan & International',
    image:
      'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'srv-consultation',
    slug: 'vehicle-consultation',
    title: 'Vehicle Consultation',
    subtitle: 'Private Specification & Collection Advisory',
    category: 'Advisory',
    description:
      'One-on-one consultation with a FERRADO specialist comparing drivetrain dynamics, Pakistan vs. international spec suitability, EV home-charger readiness, and long-term collector desirability.',
    highlights: [
      'Side-by-side bespoke portfolio comparisons',
      'Electric vs. hybrid vs. ICE suitability assessment',
      'Executive & utility 4x4 fleet planning (Land Cruiser, Hilux, X5)',
      'Private in-lounge or video consultation appointments',
    ],
    turnaround: 'By Appointment',
    marketAvailability: 'Pakistan & International',
    image:
      'https://images.unsplash.com/photo-1794979488803-f1a98c1a1340?auto=format&fit=crop&w=1400&q=85',
  },
];
