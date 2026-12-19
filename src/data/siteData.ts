export type PageRoute = 'home' | 'about' | 'services' | 'clients' | 'blogs' | 'contact';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'Condition Monitoring' | 'Corrective' | 'NDT & Metallurgy';
  shortDescription: string;
  detailedExplanation: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  applications: string[];
  benefits: string[];
  technicalCapabilities: string[];
}

export interface ReasonItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ProgramStep {
  number: string;
  title: string;
  description: string;
}

export interface CoveredMachine {
  id: string;
  name: string;
  scope: string;
}

export interface ClientItem {
  id: string;
  name: string;
  location: string;
  state: 'Maharashtra' | 'Karnataka';
  sector: 'Sugar & Co-Gen' | 'Power Generation' | 'Agro & Allied';
}

export interface IndustryItem {
  id: string;
  title: string;
  description: string;
  criticalAssets: string;
  image: string;
  imageAlt: string;
}

export interface KeyMetric {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  detail: string;
  isStaticText?: string;
}

export interface MonitoringAssetProfile {
  id: string;
  name: string;
  type: string;
  location: string;
  rpm: number;
  overallVibration: number; // mm/s RMS
  bearingTempC: number;
  status: 'Good' | 'Warning' | 'Alert';
  bearingCondition: 'Good' | 'Monitor' | 'Wear Detected';
  dominantPeakHz: number;
  dominantPeakLabel: string;
  faultSummary: string;
  fftData: { freq: number; amplitude: number }[];
  trendData: { day: string; overall: number; x: number; y: number; z: number }[];
  waveformHarmonics: { freq: number; amp: number }[];
}

export interface EquipmentAlert {
  id: string;
  asset: string;
  issue: string;
  severity: 'Alert' | 'Warning' | 'Nominal';
  metric: string;
  time: string;
  action: string;
}

export const CONTACT_INFO = {
  companyName: 'OMEGA CONSULTANTS',
  companyDisplay: 'Omega Consultants',
  tagline: 'Vibration Condition Monitoring, Balancing & NDT Specialists',
  contactPerson: 'Sandiep Ramname',
  contactRole: 'Proprietor',
  phonePrimary: '+91 98235 58775',
  phonePrimaryHref: 'tel:+919823558775',
  phoneSecondary: '+91 86687 84304',
  phoneSecondaryHref: 'tel:+918668784304',
  landline: '0231-2623333',
  landlineHref: 'tel:02312623333',
  whatsappNumber: '919823558775',
  email: 'omega.vibration@gmail.com',
  emailHref: 'mailto:omega.vibration@gmail.com',
  addressLine1: "'SWAR', 836/18, Plot No. 6, Parijat Colony,",
  addressLine2: 'Hanuman Nagar, Panchgaon Road,',
  addressLine3: 'Kolhapur - 416 007, Maharashtra, India',
  fullAddress:
    "'SWAR', 836/18, Plot No. 6, Parijat Colony, Hanuman Nagar, Panchgaon Road, Kolhapur - 416 007, Maharashtra, India",
  mapsShareUrl:
    'https://www.google.com/maps/search/?api=1&query=Parijat+Colony+Hanuman+Nagar+Panchgaon+Road+Kolhapur+416007',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Hanuman+Nagar+Panchgaon+Road+Kolhapur+416007+Maharashtra&z=14&output=embed',
  region: 'Kolhapur, Maharashtra — Serving Maharashtra, Karnataka & India',
  logoSrc: '/assets/aistudio/Omega_Consultants_Logo-final.jpg_88cf1ea0.jpeg',
  brochurePdf: '/assets/aistudio/INTRO-GHATGE-PATIL-26-27_e8c5c73a.pdf',
};

export const HERO_MEDIA = {
  motorImage: '/src/assets/images/hero_industrial_motor_1795326766194.jpg',
  motorAlt:
    'Industrial electric motor coupled to rotating machinery with mounted vibration monitoring sensor',
};

export const KEY_METRICS: KeyMetric[] = [
  {
    value: 34,
    suffix: '+',
    label: 'Valued Plant Clients',
    detail: 'Major sugar, co-gen & power facilities served across MH & KA',
  },
  {
    value: 7,
    suffix: '',
    label: 'Core Technical Services',
    detail: 'Vibration, balancing, alignment, NDT, stress relieving & thickness',
  },
  {
    value: 2,
    suffix: '',
    label: 'Industrial Belts',
    detail: 'Dedicated field coverage across Maharashtra & Karnataka',
    isStaticText: 'MH · KA',
  },
  {
    value: 3,
    suffix: '',
    label: 'Global Severity Standards',
    detail: 'Condition assessments per VDI, ISO & BS criteria',
    isStaticText: 'VDI · ISO · BS',
  },
];

export const PROGRAM_STEPS: ProgramStep[] = [
  {
    number: '01',
    title: 'Critical Machine Identification',
    description:
      'Cataloging powerhouse drives, mill turbines, fans, gearboxes, and process-critical rotating equipment.',
  },
  {
    number: '02',
    title: 'Existing Condition Assessment',
    description:
      'Evaluating current machine health against VDI, ISO, and BS vibration severity criteria.',
  },
  {
    number: '03',
    title: 'Baseline Signature Setup',
    description:
      'Establishing reference vibration signatures when equipment is optimal or immediately post-overhaul.',
  },
  {
    number: '04',
    title: 'Alarm & Maintenance Limits',
    description:
      'Defining clear alert thresholds to detect developing wear early and schedule maintenance proactively.',
  },
  {
    number: '05',
    title: 'Periodic Data Measurement',
    description:
      'Collecting vibration and operating process parameters on scheduled annual or seasonal routes.',
  },
  {
    number: '06',
    title: 'Baseline Deviation Comparison',
    description:
      'Comparing periodic trends against baseline signatures to catch emerging deterioration.',
  },
  {
    number: '07',
    title: 'Frequency Spectrum Analysis',
    description:
      'Isolating exact mechanical root causes across shafts, couplings, bearings, and gear teeth.',
  },
  {
    number: '08',
    title: 'In-Situ Balancing & Rectification',
    description:
      'Performing on-site dynamic balancing, laser alignment, and corrective fault rectification.',
  },
];

export const MACHINES_COVERED: CoveredMachine[] = [
  {
    id: 'powerhouse',
    name: 'Powerhouse Rotating Machinery',
    scope: 'Turbines, boiler feed pumps, alternators, cooling pumps & auxiliary drives',
  },
  {
    id: 'mill-turbines',
    name: 'Mill Turbines & High-Speed Couplings',
    scope: 'Steam mill turbines, high-speed reducers & gearbox coupling trains',
  },
  {
    id: 'fans-centrifuges',
    name: 'ID, FD, SA Fans, Blowers & Centrifugal Baskets',
    scope: 'Boiler draft fans, induced blowers & high-speed sugar centrifugal baskets',
  },
  {
    id: 'fiberizers',
    name: 'Fiberizer & Shredder Units',
    scope: 'Heavy-duty rotating hammers, rotor shafts & pillow-block bearings',
  },
  {
    id: 'cane-cutters',
    name: 'Cane Levelers, Cutters & Choppers',
    scope: 'Primary cane preparation rotors subjected to cyclic impact loads',
  },
  {
    id: 'planetary-gearboxes',
    name: 'Planetary Gearboxes',
    scope: 'Specialized vibration analysis, mesh evaluation & localized tooth fault detection',
  },
];

export const ONSITE_BENEFITS = [
  {
    title: 'No Removal of Rotors & Couplings',
    description:
      'Dynamic balancing and laser checks happen directly on installed machinery, minimizing crane handling and risk of accidental damage.',
  },
  {
    title: 'Significantly Reduced Downtime',
    description:
      'Complete balancing runs, phase diagnostics, and alignment corrections during short planned shutdown windows.',
  },
  {
    title: 'Avoids Reassembly Misalignment',
    description:
      'Because rotors remain undisturbed in their operating bearings, reassembly-induced coupling and shaft errors are eliminated.',
  },
  {
    title: 'No Off-Site Rotor Transportation',
    description:
      'Saves time, heavy rigging manpower, and freight risk on high-value fans, turbine rotors, and centrifugal baskets.',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'vibration-analysis',
    number: '01',
    title: 'Vibration Analysis & Fault Diagnosis',
    category: 'Condition Monitoring',
    shortDescription:
      'Tracks the onset and progression of rotating machinery faults early using baseline signatures, FFT frequency spectra, and VDI, ISO & BS standards.',
    detailedExplanation:
      'Our condition monitoring program—available under annual or seasonal contracts—identifies critical assets, establishes post-overhaul baselines, defines alarm limits, and performs periodic spectrum analysis. Early detection allows your maintenance team to plan interventions before breakdowns interrupt crushing or power generation.',
    image: '/src/assets/images/service_vibration_analysis_1795326765648.jpg',
    imageAlt:
      'Condition monitoring engineer collecting triaxial vibration measurements on an industrial motor bearing housing',
    highlights: [
      'Baseline Signatures',
      'Frequency Spectrum Analysis',
      'VDI / ISO / BS Limits',
      'Annual & Seasonal Contracts',
    ],
    applications: [
      'All rotating machinery in the Powerhouse',
      'Mill turbines with high-speed gearbox couplings',
      'Fiberizers, shredders, cane levelers, cutters & choppers',
      'ID, FD, SA fans, blowers, and high-speed centrifugal baskets',
    ],
    benefits: [
      'Detects developing faults at their earliest measurable stage',
      'Sets clear Alarm and Maintenance Limits for proactive planning',
      'Reduces unplanned breakdowns and extends critical equipment life',
      'Standardized reporting graded to VDI, ISO, and BS severity criteria',
    ],
    technicalCapabilities: [
      'Periodic vibration & operating process parameter trending',
      'Comparison against healthy post-overhaul baseline signatures',
      'Detailed FFT frequency spectrum evaluation for root causes',
      'Multi-asset condition monitoring schedules for seasonal plants',
    ],
  },
  {
    id: 'in-situ-balancing',
    number: '02',
    title: 'In-Situ Dynamic Balancing',
    category: 'Corrective',
    shortDescription:
      'Precision on-site dynamic balancing for rotors, ID/FD/SA fans, blowers, and centrifugal baskets—without dismantling or off-site transport.',
    detailedExplanation:
      'Dust accumulation, blade erosion, and process wear cause rotor unbalance that destroys bearings and foundations. Omega Consultants performs single-plane and dual-plane dynamic balancing directly on installed machinery at operating speed, saving crane work, transport risk, and days of production downtime.',
    image: '/src/assets/images/service_fan_balancing_1795326764542.jpg',
    imageAlt:
      'Large industrial centrifugal blower impeller prepared for on-site dynamic balancing',
    highlights: [
      'No Rotor Removal',
      'Fans & Blowers',
      'Centrifugal Baskets',
      'Fault Rectification',
    ],
    applications: [
      'ID, FD, and SA boiler draft fans and exhaust blowers',
      'Sugar mill centrifugal baskets and rotor assemblies',
      'Fiberizer, shredder, cutter, and chopper rotors',
      'Industrial turbines, impellers, and high-speed pulleys',
    ],
    benefits: [
      'Eliminates removal of rotors & couplings and handling risks',
      'Dramatically reduces machine shutdown duration',
      'Avoids reassembly-induced shaft misalignment errors',
      'Eliminates off-site transportation time, manpower & freight cost',
    ],
    technicalCapabilities: [
      'Single-plane and dual-plane in-situ field balancing',
      'Accurate phase & amplitude trial-weight vector computation',
      'Pre-balance check for looseness and structural integrity',
      'Post-correction vibration verification to ISO balance grades',
    ],
  },
  {
    id: 'laser-alignment',
    number: '03',
    title: 'Laser Shaft Alignment',
    category: 'Corrective',
    shortDescription:
      'Precise laser positioning of coupled machine shafts to cut radial wear, vibration, energy consumption, and premature bearing or seal failure.',
    detailedExplanation:
      'Laser alignment of shafts ensures coaxial positioning between driver and driven units using high-accuracy optical laser technology. By eliminating angular and parallel offset across couplings, plants achieve quieter operation, lower power draw, and significantly longer component service life.',
    image: '/src/assets/images/service_laser_alignment_1795326763026.jpg',
    imageAlt:
      'Precision optical laser shaft alignment heads mounted across an industrial motor-to-pump coupling',
    highlights: [
      'Coupled Shaft Precision',
      'Wear & Energy Reduction',
      'Soft Foot Verification',
      'Post-Overhaul Alignment',
    ],
    applications: [
      'Mill turbines coupled to high-speed gearboxes',
      'Motor-to-pump, boiler feed pump, and blower trains',
      'Powerhouse alternator and turbine shaft lines',
      'Post-maintenance reassembly and baseplate resets',
    ],
    benefits: [
      'Reduces abnormal radial and axial loads on bearings & seals',
      'Minimizes machine vibration levels and mechanical heating',
      'Lowers electrical energy losses from misaligned couplings',
      'Prevents costly reassembly misalignment after overhauls',
    ],
    technicalCapabilities: [
      'Digital laser horizontal and vertical shaft alignment',
      'Foundation soft foot and mounting stability inspection',
      'Coupling angular and parallel offset documentation',
      'Before-and-after alignment accuracy verification reports',
    ],
  },
  {
    id: 'gearbox-resonance',
    number: '04',
    title: 'Gearbox, Rocking & Resonance Analysis',
    category: 'Condition Monitoring',
    shortDescription:
      'Specialized planetary gearbox tooth fault detection, foundation rocking identification, and natural frequency testing to prevent structural failure.',
    detailedExplanation:
      'Beyond routine checks, Omega Consultants delivers deep mechanical diagnostics for complex drivetrain failures—catching broken or chipped gear teeth in planetary and high-speed gearboxes, identifying improper machine foundations causing rocking instability, and pinpointing natural frequencies responsible for destructive resonance.',
    image: '/src/assets/images/service_troubleshooting_1795326764008.jpg',
    imageAlt:
      'Engineer inspecting vibration waveforms on a diagnostic laptop beside a heavy industrial gearbox',
    highlights: [
      'Planetary Gearboxes',
      'Broken/Chipped Teeth',
      'Rocking Detection',
      'Natural Frequency ID',
    ],
    applications: [
      'Planetary gearboxes and sugar mill drive reducers',
      'High-speed turbine gearbox couplings',
      'Unstable motor, fan, and pump structural baseplates',
      'Resonating piping, pedestals, and machine foundations',
    ],
    benefits: [
      'Prevents catastrophic gearbox seizure during peak crushing season',
      'Exposes weak or distorted foundations before anchor bolts shear',
      'Resolves chronic speed-related resonance and structural fatigue',
      'Direct corrective recommendations for permanent engineering fixes',
    ],
    technicalCapabilities: [
      'Planetary & helical gear mesh sideband and impact analysis',
      'Localized fault detection (broken, cracked, or chipped teeth)',
      'Foundation rocking and phase-difference stability diagnostics',
      'Natural frequency identification and resonance bump testing',
    ],
  },
  {
    id: 'ndt-testing',
    number: '05',
    title: 'NDT Services (UT / MPI / DP)',
    category: 'NDT & Metallurgy',
    shortDescription:
      'Comprehensive Non-Destructive Testing including Ultrasonic Testing (UT), Magnetic Particle Inspection (MPI), and Dye Penetrant Testing (DP).',
    detailedExplanation:
      'Ensure structural integrity of critical shafts, rollers, welded joints, castings, and pressure vessels without causing damage. Our experienced NDT team performs on-site Ultrasonic Testing (UT) for internal flaws, Magnetic Particle Inspection (MPI) for surface/sub-surface cracks on ferromagnetic parts, and Dye Penetrant Testing (DP) for fine surface discontinuities.',
    image: '/src/assets/images/industry_steel_1795326762050.jpg',
    imageAlt:
      'Heavy industrial steel bay representing non-destructive testing of shafts, welds, and structural components',
    highlights: [
      'Ultrasonic Testing (UT)',
      'Magnetic Particle (MPI)',
      'Dye Penetrant (DP)',
      'Crack & Flaw Detection',
    ],
    applications: [
      'Mill roller shafts, gear teeth, and coupling flanges',
      'Critical butt welds, structural frames, and heavy castings',
      'Turbine blades, fan hubs, and high-stress rotating shafts',
      'Pressure vessel nozzles, headers, and industrial piping',
    ],
    benefits: [
      'Detects hidden internal and surface cracks before sudden fracture',
      '100% non-destructive evaluation preserves usable components',
      'Supports safe overhaul sign-off and insurance/audit compliance',
      'Fast on-site inspection turnaround during seasonal shutdowns',
    ],
    technicalCapabilities: [
      'Ultrasonic Testing (UT) for internal voids, laminations & inclusions',
      'Magnetic Particle Inspection (MPI) for ferromagnetic crack detection',
      'Dye Penetrant Testing (DP) for surface-breaking weld & casting flaws',
      'Clear inspection findings mapping flaw location and severity',
    ],
  },
  {
    id: 'stress-relieving-boiler',
    number: '06',
    title: 'Stress Relieving & Boiler Thickness',
    category: 'NDT & Metallurgy',
    shortDescription:
      'On-site thermal stress relieving services and precision ultrasonic thickness measurements for boiler and boiling house pressure parts.',
    detailedExplanation:
      'High-temperature welding repairs and continuous steam operation induce residual thermal stress and progressive wall-thinning erosion. We provide controlled stress relieving services alongside systematic thickness measurements of boiler tubes, headers, drums, and boiling house pressure parts to maintain safe operating margins.',
    image: '/src/assets/images/industry_power_1795326762159.jpg',
    imageAlt:
      'Industrial power plant boilers and steam infrastructure requiring pressure part thickness inspection',
    highlights: [
      'Stress Relieving Services',
      'Boiler Pressure Parts',
      'Boiling House Piping',
      'Wall Thickness Mapping',
    ],
    applications: [
      'Industrial steam boilers, economizers, superheaters & water-walls',
      'Boiling house pressure vessels, evaporators & vacuum pans',
      'High-pressure steam headers, bends, and welded pipe joints',
      'Post-weld heat treatment and overhaul integrity surveys',
    ],
    benefits: [
      'Relieves harmful residual weld stresses to prevent stress-corrosion cracking',
      'Monitors erosion and corrosion thinning across pressure boundaries',
      'Enables timely tube and plate replacement during off-season overhauls',
      'Improves safety reliability for continuous co-generation operations',
    ],
    technicalCapabilities: [
      'Controlled on-site post-weld stress relieving services',
      'Digital ultrasonic wall-thickness mapping on pressure parts',
      'Remaining-thickness comparison against baseline drawings',
      'Documented grid inspection sheets for maintenance records',
    ],
  },
];

export const SIX_REASONS: ReasonItem[] = [
  {
    id: 'early-detection',
    number: '01',
    title: 'Early Fault Tracking',
    description:
      'We track the onset and progression of developing faults from their earliest stage—not just reacting after damage becomes audible.',
  },
  {
    id: 'global-standards',
    number: '02',
    title: 'VDI, ISO & BS Standards',
    description:
      'Every vibration severity grading and mechanical condition assessment is bench-marked against recognized VDI, ISO, and BS criteria.',
  },
  {
    id: 'onsite-capability',
    number: '03',
    title: 'In-Situ Execution',
    description:
      'Dynamic balancing and laser alignment performed on-site without dismantling rotors, saving crane rigs, time, and transport risk.',
  },
  {
    id: 'single-window-ndt',
    number: '04',
    title: 'Integrated PdM + NDT',
    description:
      'Vibration analysis combined with UT, MPI, DP, stress relieving, and boiler thickness checks under one dependable partner.',
  },
  {
    id: 'sugar-power-depth',
    number: '05',
    title: 'Proven Regional Track Record',
    description:
      'Trusted by 34+ sugar, co-generation, and power plants across Maharashtra and Karnataka including multi-unit groups.',
  },
  {
    id: 'flexible-contracts',
    number: '06',
    title: 'Annual & Seasonal Programs',
    description:
      'Structured monitoring contracts tailored around continuous powerhouse runs, off-season overhauls, and crushing seasons.',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'sugar-cogen',
    title: 'Sugar & Co-Generation',
    description: 'Zero unplanned stops through peak crushing and export seasons.',
    criticalAssets: 'Mill turbines · Planetary gearboxes · Fiberizers · Centrifugal baskets',
    image: '/src/assets/images/industry_manufacturing_1795326765072.jpg',
    imageAlt: 'Continuous industrial processing plant floor for sugar and co-generation equipment',
  },
  {
    id: 'power',
    title: 'Power Plants',
    description: 'Safeguard powerhouse turbines, draft fans, and boiler integrity.',
    criticalAssets: 'Steam turbines · Boiler feed pumps · ID/FD/SA fans · Boiler pressure parts',
    image: '/src/assets/images/industry_power_1795326762159.jpg',
    imageAlt: 'Power generation station with boilers, cooling towers, and turbine bay',
  },
  {
    id: 'heavy-engineering',
    title: 'Heavy Engineering & Foundries',
    description: 'Protect critical shafts, welds, and castings with precision NDT.',
    criticalAssets: 'UT/MPI/DP weld checks · Overhead drives · Heavy gearboxes · Stress relieving',
    image: '/src/assets/images/industry_steel_1795326762050.jpg',
    imageAlt: 'Heavy engineering and steel facility with cranes and industrial coils',
  },
  {
    id: 'cement-process',
    title: 'Cement & Process Industry',
    description: 'Keep high-inertia fans, kilns, and heavy reducers balanced.',
    criticalAssets: 'Exhaust fans · Kiln drives · Raw mills · Resonance bump testing',
    image: '/src/assets/images/industry_cement_1795326765839.jpg',
    imageAlt: 'Cement and heavy process facility with rotary kilns and storage silos',
  },
];

export const VALUABLE_CLIENTS: ClientItem[] = [
  // Karnataka State (13)
  { id: 'ka-01', name: 'Indian Cane Power Ltd.', location: 'Mudhol', state: 'Karnataka', sector: 'Sugar & Co-Gen' },
  { id: 'ka-02', name: 'Indian Cane Power Ltd.', location: 'Alagwadi', state: 'Karnataka', sector: 'Sugar & Co-Gen' },
  { id: 'ka-03', name: 'Indian Cane Power Ltd.', location: 'Indi', state: 'Karnataka', sector: 'Sugar & Co-Gen' },
  { id: 'ka-04', name: 'Athani Sugars Ltd.', location: 'Kempwad', state: 'Karnataka', sector: 'Sugar & Co-Gen' },
  { id: 'ka-05', name: 'Sangamnath Sugars Ltd.', location: 'Sindgi', state: 'Karnataka', sector: 'Sugar & Co-Gen' },
  { id: 'ka-06', name: 'Shree Renuka Sugars Ltd. — Athani Unit', location: 'Athani', state: 'Karnataka', sector: 'Sugar & Co-Gen' },
  { id: 'ka-07', name: 'Shree Renuka Sugars Ltd. — Havalga Unit', location: 'Havalga', state: 'Karnataka', sector: 'Sugar & Co-Gen' },
  { id: 'ka-08', name: 'Shree Renuka Sugars Ltd. — Gokak Unit', location: 'Gokak', state: 'Karnataka', sector: 'Sugar & Co-Gen' },
  { id: 'ka-09', name: 'Shree Renuka Sugars Ltd. — Raibagh Unit', location: 'Raibagh', state: 'Karnataka', sector: 'Sugar & Co-Gen' },
  { id: 'ka-10', name: 'Vyankateshwara Power Project', location: 'Bedkihal', state: 'Karnataka', sector: 'Power Generation' },
  { id: 'ka-11', name: 'Manali Sugars Ltd.', location: 'Sindgi', state: 'Karnataka', sector: 'Sugar & Co-Gen' },
  { id: 'ka-12', name: 'G M Sugars Ltd.', location: 'Sangur', state: 'Karnataka', sector: 'Sugar & Co-Gen' },
  { id: 'ka-13', name: 'The Krishna Sa.Sa.Ka. Ltd.', location: 'Sankonatti', state: 'Karnataka', sector: 'Sugar & Co-Gen' },

  // Maharashtra State (21)
  { id: 'mh-01', name: 'Sharayu Agro Ltd.', location: 'Satara', state: 'Maharashtra', sector: 'Agro & Allied' },
  { id: 'mh-02', name: 'The Sanjivani (Takli) Sa.Sa.Ka. Ltd.', location: 'Kopergaon', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-03', name: 'Shree Vighnahar SSK', location: 'Narayangaon', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-04', name: 'Sarsenapati Santaji Ghorpade Sugar Factory', location: 'Belewadi-Kalamma', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-05', name: 'Kallappanna Awade Jawahar Shetkari Sa.Sa. Ltd.', location: 'Hupari', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-06', name: 'Bhimashankar Sugars Ltd.', location: 'Ambegaon', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-07', name: 'Dalmia Bharat Sugar Factory', location: 'Asurle', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-08', name: 'Athani Sugars Ltd. (Rayat SSK)', location: 'Karad', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-09', name: 'Athani Sugars Ltd. (Udaysingrao Patil SSK)', location: 'Bambwade', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-10', name: 'Athani Sugars Ltd. (Indiara Mahila SSK)', location: 'Tambale', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-11', name: 'Jawahar Shetkari SSK', location: 'Phaltan', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-12', name: 'Sahakar Maharshi Shankarrao Mohite Patil SSK', location: 'Akluj', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-13', name: 'Chhtrapati SSK', location: 'Majalgaon', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-14', name: 'The Malegaon SSK', location: 'Malegaon', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-15', name: 'Shri Chhtrapati SSK', location: 'Bhavani Nagar', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-16', name: 'Shri Chhtrapati Shahu SSK', location: 'Kagal', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-17', name: 'Appasaheb Nalavde Gadhinglaj Ta.Sa.Sa.Ka. Ltd.', location: 'Harli', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-18', name: 'Parag Agro Foods & Allied Products Ltd.', location: 'Ravadewadi', state: 'Maharashtra', sector: 'Agro & Allied' },
  { id: 'mh-19', name: 'Dr. Patangrao Kadam Sonhira Sa.Sa.Ka. Ltd.', location: 'Maharashtra', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-20', name: 'Shree Bhogavati Sa.Sa.Ka. Ltd.', location: 'Maharashtra', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
  { id: 'mh-21', name: 'Annapurna Sugars Ltd.', location: 'Kenavade', state: 'Maharashtra', sector: 'Sugar & Co-Gen' },
];

// Deterministic FFT generator (0 - 1000 Hz)
function buildFftSpectrum(peaks: { freq: number; amp: number; width?: number }[]) {
  const points: { freq: number; amplitude: number }[] = [];
  for (let f = 0; f <= 1000; f += 12.5) {
    let val = 0.25 + Math.abs(Math.sin(f * 0.19) * 0.28) + Math.abs(Math.cos(f * 0.07) * 0.16);
    for (const p of peaks) {
      const w = p.width ?? 18;
      const dist = Math.abs(f - p.freq);
      if (dist < w * 3) {
        val += p.amp * Math.exp(-(dist * dist) / (2 * (w * 0.55) * (w * 0.55)));
      }
    }
    points.push({
      freq: Math.round(f),
      amplitude: Number(val.toFixed(2)),
    });
  }
  return points;
}

export const MONITORING_ASSETS: MonitoringAssetProfile[] = [
  {
    id: 'turbine-01',
    name: 'Turbine-01 · Mill Turbine Drive',
    type: 'Steam Mill Turbine (High-Speed Coupling)',
    location: 'Mill House Drive Bay',
    rpm: 3000,
    overallVibration: 1.78,
    bearingTempC: 56,
    status: 'Good',
    bearingCondition: 'Good',
    dominantPeakHz: 50,
    dominantPeakLabel: '1X Synchronous · 50.0 Hz',
    faultSummary:
      'Smooth operating baseline inside VDI/ISO Zone A acceptable limits. Post-laser-alignment coupling signature confirmed nominal.',
    fftData: buildFftSpectrum([
      { freq: 50, amp: 8.2, width: 16 },
      { freq: 100, amp: 1.5, width: 16 },
      { freq: 300, amp: 1.2, width: 18 },
      { freq: 650, amp: 0.9, width: 16 },
    ]),
    trendData: [
      { day: 'Day 1', overall: 1.58, x: 1.05, y: 0.88, z: 0.62 },
      { day: 'Day 5', overall: 1.62, x: 1.1, y: 0.9, z: 0.64 },
      { day: '7d', overall: 1.66, x: 1.12, y: 0.92, z: 0.66 },
      { day: 'Day 11', overall: 1.64, x: 1.1, y: 0.91, z: 0.65 },
      { day: '14d', overall: 1.71, x: 1.16, y: 0.95, z: 0.68 },
      { day: '21d', overall: 1.75, x: 1.2, y: 0.98, z: 0.7 },
      { day: '28d', overall: 1.78, x: 1.22, y: 1.0, z: 0.72 },
    ],
    waveformHarmonics: [
      { freq: 1, amp: 2.9 },
      { freq: 2.2, amp: 0.65 },
      { freq: 4.5, amp: 0.3 },
    ],
  },
  {
    id: 'fan-01',
    name: 'Fan-01 · Boiler ID / FD Fan',
    type: 'Induced Draft Centrifugal Fan',
    location: 'Powerhouse Boiler House',
    rpm: 988,
    overallVibration: 6.18,
    bearingTempC: 67,
    status: 'Warning',
    bearingCondition: 'Monitor',
    dominantPeakHz: 162.5,
    dominantPeakLabel: '1X Rotor Unbalance · 162.5 Hz',
    faultSummary:
      'Strong dominant radial 1X vibration peak indicative of impeller blade buildup or wear. In-situ dynamic balancing recommended without rotor removal.',
    fftData: buildFftSpectrum([
      { freq: 162.5, amp: 10.6, width: 18 },
      { freq: 325, amp: 2.1, width: 16 },
      { freq: 487.5, amp: 1.4, width: 16 },
    ]),
    trendData: [
      { day: 'Day 1', overall: 2.6, x: 2.2, y: 1.2, z: 0.85 },
      { day: 'Day 5', overall: 3.1, x: 2.65, y: 1.38, z: 0.94 },
      { day: '7d', overall: 3.74, x: 3.22, y: 1.62, z: 1.05 },
      { day: 'Day 11', overall: 4.3, x: 3.76, y: 1.85, z: 1.18 },
      { day: '14d', overall: 4.92, x: 4.35, y: 2.08, z: 1.29 },
      { day: '21d', overall: 5.58, x: 4.96, y: 2.34, z: 1.44 },
      { day: '28d', overall: 6.18, x: 5.52, y: 2.61, z: 1.58 },
    ],
    waveformHarmonics: [
      { freq: 1, amp: 6.8 },
      { freq: 2, amp: 1.1 },
      { freq: 3, amp: 0.45 },
    ],
  },
  {
    id: 'gearbox-02',
    name: 'Gearbox-02 · Planetary Gearbox',
    type: 'Planetary Mill Drive Reducer',
    location: 'Crushing Mill Stage 2',
    rpm: 1480,
    overallVibration: 8.85,
    bearingTempC: 84,
    status: 'Alert',
    bearingCondition: 'Wear Detected',
    dominantPeakHz: 638,
    dominantPeakLabel: 'Gear Mesh Sideband · 638.0 Hz',
    faultSummary:
      'Elevated gear-mesh frequency with modulation sidebands pointing to localized chipped gear tooth wear. Schedule inspection & MPI check on tooth flanks.',
    fftData: buildFftSpectrum([
      { freq: 150, amp: 3.2, width: 16 },
      { freq: 325, amp: 5.4, width: 20 },
      { freq: 638, amp: 11.4, width: 22 },
      { freq: 812, amp: 6.8, width: 20 },
      { freq: 925, amp: 4.1, width: 18 },
    ]),
    trendData: [
      { day: 'Day 1', overall: 3.12, x: 2.1, y: 1.85, z: 1.4 },
      { day: 'Day 5', overall: 3.85, x: 2.5, y: 2.2, z: 1.65 },
      { day: '7d', overall: 4.62, x: 3.05, y: 2.72, z: 1.98 },
      { day: 'Day 11', overall: 5.48, x: 3.7, y: 3.28, z: 2.4 },
      { day: '14d', overall: 6.54, x: 4.45, y: 3.92, z: 2.86 },
      { day: '21d', overall: 7.72, x: 5.3, y: 4.74, z: 3.45 },
      { day: '28d', overall: 8.85, x: 6.18, y: 5.52, z: 4.02 },
    ],
    waveformHarmonics: [
      { freq: 1, amp: 5.6 },
      { freq: 3.2, amp: 3.8 },
      { freq: 7.5, amp: 2.9 },
    ],
  },
  {
    id: 'centrifuge-04',
    name: 'Centrifuge-04 · Centrifugal Basket',
    type: 'High-Speed Batch Centrifuge',
    location: 'Boiling House Section',
    rpm: 1492,
    overallVibration: 5.24,
    bearingTempC: 69,
    status: 'Warning',
    bearingCondition: 'Monitor',
    dominantPeakHz: 200,
    dominantPeakLabel: '2X Alignment / Rocking · 200.0 Hz',
    faultSummary:
      'Elevated 2X harmonics and baseplate phase shift indicate developing coupling misalignment and foundation rocking. Perform laser alignment & foundation check.',
    fftData: buildFftSpectrum([
      { freq: 100, amp: 4.1, width: 16 },
      { freq: 200, amp: 9.8, width: 18 },
      { freq: 300, amp: 4.6, width: 16 },
      { freq: 450, amp: 2.2, width: 20 },
    ]),
    trendData: [
      { day: 'Day 1', overall: 2.35, x: 1.6, y: 1.4, z: 1.1 },
      { day: 'Day 5', overall: 2.74, x: 1.85, y: 1.65, z: 1.32 },
      { day: '7d', overall: 3.15, x: 2.1, y: 1.9, z: 1.64 },
      { day: 'Day 11', overall: 3.68, x: 2.48, y: 2.15, z: 1.95 },
      { day: '14d', overall: 4.22, x: 2.84, y: 2.52, z: 2.38 },
      { day: '21d', overall: 4.8, x: 3.25, y: 2.8, z: 2.68 },
      { day: '28d', overall: 5.24, x: 3.62, y: 3.05, z: 3.02 },
    ],
    waveformHarmonics: [
      { freq: 1, amp: 4.4 },
      { freq: 2, amp: 3.6 },
      { freq: 4, amp: 1.1 },
    ],
  },
];

export const ILLUSTRATIVE_ALERTS: EquipmentAlert[] = [
  {
    id: 'al-1',
    asset: 'Gearbox-02',
    issue: 'Planetary Gear Mesh Sidebands / Tooth Fault',
    severity: 'Alert',
    metric: '8.85 mm/s RMS',
    time: '14:20',
    action: 'Internal tooth inspection & MPI crack check',
  },
  {
    id: 'al-2',
    asset: 'Fan-01',
    issue: '1X Radial Impeller Unbalance Peak',
    severity: 'Warning',
    metric: '6.18 mm/s RMS',
    time: '12:45',
    action: 'In-situ dynamic balancing (no removal)',
  },
  {
    id: 'al-3',
    asset: 'Centrifuge-04',
    issue: '2X Misalignment & Foundation Rocking',
    severity: 'Warning',
    metric: '5.24 mm/s RMS',
    time: '11:32',
    action: 'Laser shaft alignment & base check',
  },
  {
    id: 'al-4',
    asset: 'Turbine-01',
    issue: 'Post-Alignment Nominal Baseline',
    severity: 'Nominal',
    metric: '1.78 mm/s RMS',
    time: '09:15',
    action: 'Continue periodic monitoring route',
  },
];
