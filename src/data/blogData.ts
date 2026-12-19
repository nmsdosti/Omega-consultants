export type FaqCategory =
  | 'All'
  | 'Condition Monitoring'
  | 'Balancing & Alignment'
  | 'NDT & Boiler Testing'
  | 'Contracts & Coverage';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  relatedService: string;
  readTime: string;
  publishedDate: string;
  publishedIso: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  keywords: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'Condition Monitoring',
  'Balancing & Alignment',
  'NDT & Boiler Testing',
  'Contracts & Coverage',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-omega-cmp',
    category: 'Condition Monitoring',
    question: 'What does an Omega Consultants Condition Monitoring Program include?',
    answer:
      'Our annual or seasonal program covers identification of critical machinery, assessment against VDI, ISO, or BS vibration severity standards, baseline signature creation, alarm limit setup, periodic vibration and process parameter collection, frequency spectrum analysis, and corrective in-situ dynamic balancing.',
  },
  {
    id: 'machines-covered',
    category: 'Condition Monitoring',
    question: 'Which rotating equipment in sugar and power plants do you monitor?',
    answer:
      'We monitor all rotating machinery in the Powerhouse, mill turbines with high-speed gearbox couplings, ID/FD/SA fans, blowers, centrifugal baskets, fiberizer and shredder units, cane levelers/cutters/choppers, and planetary gearboxes.',
  },
  {
    id: 'in-situ-balancing-benefits',
    category: 'Balancing & Alignment',
    question: 'Why choose in-situ dynamic balancing over off-site workshop balancing?',
    answer:
      'In-situ dynamic balancing requires no removal of rotors or couplings, significantly reduces machine downtime, avoids reassembly-induced shaft misalignment, and eliminates the time, manpower, and handling risk of transporting heavy rotors to off-site workshops.',
  },
  {
    id: 'laser-alignment-value',
    category: 'Balancing & Alignment',
    question: 'How does precision laser shaft alignment improve machinery performance?',
    answer:
      'Laser shaft alignment ensures coaxial positioning between coupled shafts using optical laser technology—cutting radial and axial bearing wear, lowering vibration levels, and reducing electrical energy losses across turbines, pumps, fans, and gearbox drives.',
  },
  {
    id: 'planetary-gearbox-rocking',
    category: 'Condition Monitoring',
    question: 'Can you diagnose chipped gear teeth, rocking foundations, and resonance?',
    answer:
      'Yes. We perform specialized gearbox fault diagnosis to detect both general wear and localized defects such as broken or chipped teeth, rocking detection to expose improper foundations, and natural frequency identification to prevent destructive resonance failures.',
  },
  {
    id: 'ndt-services-offered',
    category: 'NDT & Boiler Testing',
    question: 'What NDT and pressure-part inspection services does Omega Consultants provide?',
    answer:
      'Our technical services include Ultrasonic Testing (UT), Magnetic Particle Inspection (MPI), Dye Penetrant Testing (DP), on-site stress relieving services, and ultrasonic thickness measurements of boiler and boiling house pressure parts.',
  },
  {
    id: 'contract-options',
    category: 'Contracts & Coverage',
    question: 'Do you offer both seasonal contracts and one-time emergency diagnostics?',
    answer:
      'Yes. We support industrial facilities under annual or seasonal condition monitoring contracts as well as on-demand troubleshooting, post-overhaul laser alignment, in-situ balancing, and shutdown NDT inspections.',
  },
  {
    id: 'service-area',
    category: 'Contracts & Coverage',
    question: 'Which regions does Omega Consultants serve?',
    answer:
      'Headquartered in Kolhapur, Maharashtra, Omega Consultants actively serves 34+ sugar, co-generation, agro, and power facilities across Maharashtra and Karnataka, and supports industrial plants throughout India.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'condition-monitoring-program-sugar-power-plants',
    title: 'How a Structured Condition Monitoring Program Prevents Mid-Season Sugar Mill Breakdowns',
    seoTitle: 'Condition Monitoring Program for Sugar & Power Plants | Omega Consultants',
    metaDescription:
      'Learn how baseline vibration signatures, VDI/ISO/BS severity limits, and periodic spectrum analysis keep mill turbines, fans, and planetary gearboxes running.',
    category: 'Vibration Analysis',
    relatedService: 'Vibration Analysis & Fault Diagnosis',
    readTime: '6 min read',
    publishedDate: 'November 2026',
    publishedIso: '2026-11-20',
    image: '/src/assets/images/service_vibration_analysis_1795326765648.jpg',
    imageAlt:
      'Engineer measuring triaxial vibration on critical industrial rotating equipment',
    excerpt:
      'From establishing post-overhaul baselines to setting alarm limits across powerhouse turbines, fiberizers, and planetary gearboxes before crushing starts.',
    keywords: [
      'condition monitoring sugar factory',
      'VDI ISO BS vibration severity',
      'baseline vibration signature',
      'planetary gearbox monitoring',
    ],
    keyTakeaways: [
      'Baseline vibration signatures captured post-overhaul provide the true healthy reference for each specific machine.',
      'Defining clear Alarm and Maintenance Limits turns raw readings into scheduled shutdown work instead of emergency stops.',
      'Tracking fault progression across the season protects powerhouse turbines, ID/FD fans, shredders, and planetary reducers.',
    ],
    sections: [
      {
        heading: 'Why Reactive Repairs Cost More During Peak Season',
        paragraphs: [
          'In sugar mills, co-generation facilities, and continuous powerhouses, an unexpected bearing failure or chipped gear tooth during peak season halts crushing, disrupts steam export, and strains maintenance crews.',
          'Omega Consultants tracks the onset and progression of developing faults from their earliest stage. Using VDI, ISO, and BS vibration severity criteria, maintenance teams gain weeks of advance warning rather than discovering damage after severe overheating or noise.',
        ],
      },
      {
        heading: 'Core Steps of an Annual or Seasonal Monitoring Program',
        paragraphs: [
          'A disciplined reliability contract follows repeatable checkpoints across every critical asset:',
        ],
        bullets: [
          'Critical Machine Identification: Prioritizing powerhouse drives, mill turbines, ID/FD/SA fans, centrifugal baskets, fiberizers, and cane cutters.',
          'Baseline & Limit Setting: Recording optimal post-overhaul vibration signatures and defining actionable alarm thresholds.',
          'Periodic Spectrum Comparison: Evaluating frequency spectrum deviations to isolate unbalance, misalignment, looseness, or gear-tooth defects.',
          'Corrective Action Execution: Closing the loop with on-site dynamic balancing or precision laser shaft alignment.',
        ],
      },
    ],
  },
  {
    slug: 'in-situ-dynamic-balancing-fans-centrifugal-baskets',
    title: 'In-Situ Dynamic Balancing: Balancing Fans, Blowers & Centrifugal Baskets Without Removal',
    seoTitle: 'In-Situ Dynamic Balancing Guide | Omega Consultants',
    metaDescription:
      'Save downtime and avoid transport damage with on-site dynamic balancing for ID, FD, SA fans, blowers, and high-speed centrifugal baskets.',
    category: 'In-Situ Dynamic Balancing',
    relatedService: 'In-Situ Dynamic Balancing',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    publishedIso: '2026-11-11',
    image: '/src/assets/images/service_fan_balancing_1795326764542.jpg',
    imageAlt:
      'Large industrial centrifugal blower impeller prepared for on-site dynamic balancing',
    excerpt:
      'Why balancing rotating impellers and centrifugal baskets in their own bearings eliminates reassembly misalignment and cuts shutdown time dramatically.',
    keywords: [
      'in-situ dynamic balancing',
      'ID FD SA fan balancing',
      'centrifugal basket balancing',
      'Kolhapur balancing services',
    ],
    keyTakeaways: [
      'No removal of rotors or couplings avoids rigging hazards and accidental handling damage.',
      'Balancing at operating speed accounts for real structural stiffness, bearing clearances, and aerodynamic behavior.',
      'Eliminating off-site rotor transportation saves both skilled manpower and valuable production days.',
    ],
    sections: [
      {
        heading: 'The Operational Cost of Dismantling Heavy Rotors',
        paragraphs: [
          'Boiler ID/FD/SA fans, exhaust blowers, and sugar centrifugal baskets accumulate wear and deposits over operating cycles. Removing these heavy rotors to ship to an off-site balancing machine requires cranes, disassembly crews, transport risk, and prolonged downtime.',
          'With in-situ dynamic balancing, correction weights are calculated and applied directly on the assembled machine inside its operating bearings.',
        ],
      },
      {
        heading: 'Four Proven Advantages of On-Site Balancing',
        paragraphs: [
          'Every in-situ job delivers immediate maintenance and reliability benefits:',
        ],
        bullets: [
          'Zero Rotor & Coupling Removal: Minimizes handling hazards and preserves bearing fits.',
          'Faster Turnaround: Substantially cuts shutdown duration compared to workshop balancing.',
          'No Reassembly Misalignment: Leaves shafts and couplings undisturbed once aligned.',
          'Lower Total Cost: Eliminates external transportation, freight, and extra rigging manpower.',
        ],
      },
    ],
  },
  {
    slug: 'laser-shaft-alignment-reducing-wear-energy-loss',
    title: 'Precision Laser Shaft Alignment: Reducing Wear, Vibration & Energy Loss on Coupled Drives',
    seoTitle: 'Laser Shaft Alignment Benefits | Omega Consultants',
    metaDescription:
      'Discover how precision optical laser alignment lowers vibration, protects bearings and seals, and reduces electrical energy loss across rotating drives.',
    category: 'Laser Shaft Alignment',
    relatedService: 'Laser Shaft Alignment',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    publishedIso: '2026-11-04',
    image: '/src/assets/images/service_laser_alignment_1795326763026.jpg',
    imageAlt:
      'Laser shaft alignment sensor units mounted on an industrial motor and pump coupling',
    excerpt:
      'Even slight angular or parallel offsets shorten bearing and coupling life dramatically—here is why optical laser alignment pays back immediately.',
    keywords: [
      'laser shaft alignment Kolhapur',
      'mill turbine gearbox alignment',
      'coupled shaft alignment',
      'energy loss misalignment',
    ],
    keyTakeaways: [
      'Misaligned shafts impose cyclic bending forces on bearings, seals, and flexible couplings every revolution.',
      'Laser alignment delivers repeatable precision beyond straightedges or manual feeler gauges.',
      'Verifying alignment immediately post-overhaul prevents early season failures on turbines and feed pumps.',
    ],
    sections: [
      {
        heading: 'Why Accurate Shaft Positioning Matters',
        paragraphs: [
          'Coupled machine shafts—whether on powerhouse boiler feed pumps, ID fans, or mill turbine high-speed gearboxes—experience elevated radial and axial forces when misaligned. Over time, these loads cause accelerated bearing fatigue, oil seal leakage, coupling failure, and measurable electrical energy waste.',
          'Using precision laser alignment technology, Omega Consultants measures exact parallel and angular offsets and guides controlled positioning until shafts run true within tight industrial tolerances.',
        ],
      },
    ],
  },
  {
    slug: 'planetary-gearbox-fault-diagnosis-resonance-rocking',
    title: 'Planetary Gearbox Diagnostics, Foundation Rocking & Natural Frequency Identification',
    seoTitle: 'Planetary Gearbox & Resonance Testing | Omega Consultants',
    metaDescription:
      'How specialized vibration diagnostics detect chipped gear teeth, improper foundation rocking, and structural resonance before catastrophic damage.',
    category: 'Gearbox & Resonance',
    relatedService: 'Gearbox, Rocking & Resonance Analysis',
    readTime: '6 min read',
    publishedDate: 'October 2026',
    publishedIso: '2026-10-24',
    image: '/src/assets/images/service_troubleshooting_1795326764008.jpg',
    imageAlt:
      'Diagnostic analysis of industrial gearbox vibration waveforms and frequencies',
    excerpt:
      'Uncovering localized gear tooth defects, weak foundations causing machine rocking, and structural resonance issues on high-torque drives.',
    keywords: [
      'planetary gearbox vibration analysis',
      'chipped gear tooth detection',
      'rocking detection foundation',
      'natural frequency identification',
    ],
    keyTakeaways: [
      'Localized gear faults such as broken or chipped teeth produce distinct impacts and modulation sidebands in vibration spectra.',
      'Rocking detection identifies weak or uneven foundations before chronic looseness damages bearings and shafts.',
      'Natural frequency identification is essential to eliminate destructive resonance in frames, pedestals, and piping.',
    ],
    sections: [
      {
        heading: 'Diagnosing Complex High-Torque Drivetrains',
        paragraphs: [
          'Planetary gearboxes and high-speed mill couplings transmit immense torque under cyclic crushing loads. Routine overall velocity readings often miss early gear-tooth pitting or localized chipping until severe wear occurs.',
          'Targeted frequency spectrum evaluation isolates both general wear and localized tooth defects, enabling timely planned intervention rather than emergency gearbox replacement.',
        ],
      },
      {
        heading: 'Stopping Rocking & Resonance Failures',
        paragraphs: [
          'When machinery vibrates chronically despite balancing and alignment, the root cause often lies in foundation instability ("rocking") or structural resonance coinciding with running speed. Natural frequency testing and phase-based rocking checks reveal the exact mechanical weakness so structural repairs solve the issue permanently.',
        ],
      },
    ],
  },
  {
    slug: 'ndt-testing-ut-mpi-dp-industrial-equipment',
    title: 'NDT Inspection Essentials: When to Use UT, MPI & DP on Critical Rotating & Pressure Parts',
    seoTitle: 'NDT Services Guide: UT, MPI & DP Testing | Omega Consultants',
    metaDescription:
      'A practical guide to selecting Ultrasonic Testing (UT), Magnetic Particle Inspection (MPI), and Dye Penetrant Testing (DP) during industrial plant overhauls.',
    category: 'NDT Services',
    relatedService: 'NDT Services (UT / MPI / DP)',
    readTime: '5 min read',
    publishedDate: 'October 2026',
    publishedIso: '2026-10-15',
    image: '/src/assets/images/industry_steel_1795326762050.jpg',
    imageAlt:
      'Heavy steel industrial equipment inspected with non-destructive testing methods',
    excerpt:
      'Choosing the right non-destructive testing technique—internal UT, ferromagnetic MPI, or surface DP—to catch hidden cracks before overhaul startup.',
    keywords: [
      'ultrasonic testing UT',
      'magnetic particle inspection MPI',
      'dye penetrant testing DP',
      'NDT Kolhapur Maharashtra',
    ],
    keyTakeaways: [
      'Ultrasonic Testing (UT) reveals deep internal defects, laminations, and voids inside shafts, welds, and castings.',
      'Magnetic Particle Inspection (MPI) quickly locates surface and near-surface cracks on ferromagnetic gear teeth and roller shafts.',
      'Dye Penetrant Testing (DP) detects fine surface-breaking porosity and hairline cracks on both ferrous and non-ferrous parts.',
    ],
    sections: [
      {
        heading: 'Matching the Right NDT Method to the Component',
        paragraphs: [
          'During seasonal maintenance overhauls, visual inspection alone cannot verify the internal integrity of heavily loaded shafts, welded joints, or boiler components. Combining complementary Non-Destructive Testing (NDT) techniques ensures hidden discontinuities are caught early without harming the part.',
        ],
        bullets: [
          'Ultrasonic Testing (UT): Ideal for detecting internal flaws in thick shafts, forgings, and full-penetration welds.',
          'Magnetic Particle Inspection (MPI): Fast and sensitive crack detection on ferromagnetic steel gears, flanges, and hubs.',
          'Dye Penetrant Testing (DP): Highlights tight surface-breaking cracks, laps, and weld porosity cleanly across smooth surfaces.',
        ],
      },
    ],
  },
  {
    slug: 'boiler-pressure-parts-thickness-stress-relieving',
    title: 'Boiler & Boiling House Pressure Part Integrity: Thickness Mapping & Stress Relieving',
    seoTitle: 'Boiler Thickness Measurement & Stress Relieving | Omega Consultants',
    metaDescription:
      'Maintain safe steam pressure margins with ultrasonic thickness measurements of boiler and boiling house pressure parts and controlled stress relieving.',
    category: 'Boiler & Stress Relieving',
    relatedService: 'Stress Relieving & Boiler Thickness',
    readTime: '5 min read',
    publishedDate: 'October 2026',
    publishedIso: '2026-10-05',
    image: '/src/assets/images/industry_power_1795326762159.jpg',
    imageAlt:
      'Industrial powerhouse boilers and pressure piping inspected for remaining wall thickness',
    excerpt:
      'How periodic thickness surveys and proper post-weld stress relieving extend the safe service life of boilers, headers, and boiling house vessels.',
    keywords: [
      'boiler thickness measurement',
      'boiling house pressure parts',
      'stress relieving services Maharashtra',
      'powerhouse NDT inspection',
    ],
    keyTakeaways: [
      'Periodic ultrasonic thickness surveys map localized erosion and corrosion before tube ruptures occur.',
      'Controlled post-weld stress relieving minimizes locked-in thermal stress and reduces the risk of cracking in service.',
      'Documented off-season thickness grids let plants budget and schedule pressure-part replacements well ahead of startup.',
    ],
    sections: [
      {
        heading: 'Protecting Steam & Pressure Boundaries',
        paragraphs: [
          'Boiler tubes, headers, drums, and boiling house pressure vessels endure high thermal stress, steam velocity, and corrosive environments throughout operating seasons. Systematic ultrasonic thickness measurements verify safe remaining wall margins against design specifications.',
          'When weld repairs or modifications are required on thick sections or alloy piping, controlled stress relieving ensures mechanical toughness and dimensional stability before returning equipment to pressure service.',
        ],
      },
    ],
  },
];
