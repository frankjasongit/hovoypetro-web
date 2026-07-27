export const siteUrl = 'https://hovoypetro.com'
export const siteName = 'HovoyPetro'
export const primaryEmail = 'sales@hovoypetro.com'
export const secondaryEmail = 'chinahovoy@yahoo.com'

/* ------------------------------------------------------------------ */
/*  Shared types                                                       */
/* ------------------------------------------------------------------ */

export type ProductPage = {
  slug: string
  category: 'corrosion-monitoring' | 'chemical-injection' | 'well-completion'
  title: string
  metaTitle: string
  metaDescription: string
  heroEyebrow: string
  heroTitle: string
  summary: string
  intro: string
  features: string[]
  specs: Array<{ label: string; value: string }>
  materials: string[]
  standards: string[]
  applications: string[]
  relatedSlugs: string[]
  relatedResourceSlugs?: string[]
  image?: {
    src: string
    alt: string
    caption: string
  }
}

export type ResourcePage = {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  summary: string
  sections: Array<{ heading: string; body: string }>
  relatedProductSlugs?: string[]
}

export type IndustryPage = {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  summary: string
  challenges: string[]
  solutions: string[]
  relatedProductSlugs: string[]
}

export type FaqItem = {
  question: string
  answer: string
}

export const corrosionCouponDetails = {
  types: [
    {
      index: '01',
      name: 'Strip / Weight-Loss',
      purpose: 'General corrosion-rate trending in pipelines, vessels, and bypass loops.',
      configuration: 'One-hole, two-hole, flat, or ladder-mounted',
    },
    {
      index: '02',
      name: 'Disc / Flush',
      purpose: 'Flush exposure where intrusion into the process stream must be minimized.',
      configuration: 'Circular disc with insulated center mounting',
    },
    {
      index: '03',
      name: 'Cylindrical',
      purpose: 'Higher exposed area in compact holders and selected high-velocity services.',
      configuration: 'Solid or hollow cylindrical geometry',
    },
    {
      index: '04',
      name: 'Erosion / Specialty',
      purpose: 'Directional flow, erosion-corrosion, biofilm, or project-specific studies.',
      configuration: 'Geometry and mounting pattern defined by the test plan',
    },
  ],
  selectionSteps: [
    {
      index: '01',
      title: 'Match the monitored alloy',
      body: 'Select a coupon chemistry representative of the pipe, vessel, weld, or alloy under evaluation.',
    },
    {
      index: '02',
      title: 'Set the exposure geometry',
      body: 'Choose strip, disc, cylindrical, or specialty geometry for the holder and flow condition.',
    },
    {
      index: '03',
      title: 'Define the prepared surface',
      body: 'Specify finish, dimensions, insulation, and any orientation or edge requirements.',
    },
    {
      index: '04',
      title: 'Preserve traceability',
      body: 'Record initial mass, dimensions, material identity, serial number, and exposure dates.',
    },
  ],
  quoteInputs: [
    'Coupon type or holder interface',
    'Material grade and source requirement',
    'Dimensions, hole pattern, and quantity',
    'Surface finish and insulation',
    'Identification and reporting requirements',
    'Process medium and operating conditions',
  ],
  deliverables: [
    'Unique serial identification',
    'Initial mass and dimensional record',
    'Material certificate when specified',
    'Surface-finish and preparation record',
    'Individual moisture-barrier packaging',
  ],
}

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export const navLinks = [
  {
    label: 'Well Completion',
    to: '/well-completion',
    description: 'Dissolvable bridge and frac plugs for intervention-free well completion.',
    children: [
      {
        label: 'Dissolvable Bridge Plug',
        to: '/well-completion/dissolvable-bridge-plug',
        description: 'Temporary zonal isolation with controlled magnesium-alloy dissolution.',
      },
      {
        label: 'Dissolvable Frac Plug',
        to: '/well-completion/dissolvable-frac-plug',
        description: 'Plug-and-perf stage isolation without milling or drill-out.',
      },
      {
        label: 'Frac Plug vs Bridge Plug',
        to: '/resources/frac-plug-vs-bridge-plug',
        description: 'Compare terminology, configurations, and application intent.',
      },
    ],
  },
  {
    label: 'Corrosion Monitoring',
    to: '/corrosion-monitoring',
    description: 'Corrosion monitoring hardware for ASTM G1 and NACE SP0775 measurement programs.',
    children: [
      {
        label: 'Corrosion Coupons',
        to: '/corrosion-monitoring/corrosion-coupons',
        description: 'Weight loss, disc, strip, and custom alloys with EN 10204 3.1 MTCs.',
      },
      {
        label: 'Access Fittings',
        to: '/corrosion-monitoring/access-fittings',
        description: 'Full-opening fittings for under-pressure installation and retrieval.',
      },
      {
        label: 'Coupon Holders',
        to: '/corrosion-monitoring/coupon-holders',
        description: 'Single and multi-coupon racks with adjustable insertion depth.',
      },
      {
        label: 'Retrieval Tools',
        to: '/corrosion-monitoring/retrieval-tools',
        description: 'Mechanical and hydraulic tools for live-system retrieval.',
      },
    ],
  },
  {
    label: 'Chemical Injection',
    to: '/chemical-injection',
    description: 'Precision injection quills engineered for reliable chemical dosing and dispersion.',
    children: [
      {
        label: 'Fixed Quill',
        to: '/chemical-injection/fixed-quill',
        description: 'Economical fixed quills for stable, shutdown-permitted systems.',
      },
      {
        label: 'Retractable Quill',
        to: '/chemical-injection/retractable-quill',
        description: 'Live insertion and maintenance under full operating pressure.',
      },
      {
        label: 'Spray Quill',
        to: '/chemical-injection/spray-quill',
        description: 'Multi-port atomization for large-diameter pipes and vessels.',
      },
    ],
  },
  {
    label: 'Industries',
    to: '/industries',
    description: 'Industry-specific corrosion monitoring and injection solutions.',
    children: [
      {
        label: 'Oil & Gas',
        to: '/industries/oil-gas',
        description: 'Upstream, midstream, and downstream corrosion control.',
      },
      {
        label: 'Water Treatment',
        to: '/industries/water-treatment',
        description: 'Cooling water, desalination, and municipal networks.',
      },
      {
        label: 'Petrochemical',
        to: '/industries/petrochemical',
        description: 'High-temperature refinery and process corrosion.',
      },
    ],
  },
  {
    label: 'Resources',
    to: '/resources',
    description: 'Technical guides and standards references for field teams.',
    children: [
      {
        label: 'Coupon Selection Guide',
        to: '/resources/corrosion-coupon-selection-guide',
        description: 'Material, geometry, and exposure best practices.',
      },
      {
        label: 'Quill Selection Guide',
        to: '/resources/injection-quill-selection-guide',
        description: 'Sizing, materials, and tip configuration guidance.',
      },
      {
        label: 'ASTM G1 Guide',
        to: '/resources/astm-g1-guide',
        description: 'Cleaning, evaluation, and corrosion rate calculation.',
      },
      {
        label: 'Frac Plug vs Bridge Plug',
        to: '/resources/frac-plug-vs-bridge-plug',
        description: 'Application and configuration differences for dissolvable plugs.',
      },
    ],
  },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

/* ------------------------------------------------------------------ */
/*  Product pages                                                      */
/* ------------------------------------------------------------------ */

export const productPages: ProductPage[] = [
  /* ---------- Corrosion Coupons ---------- */
  {
    slug: 'corrosion-coupons',
    category: 'corrosion-monitoring',
    title: 'Corrosion Coupons',
    metaTitle: 'Corrosion Coupons — Weight Loss, Strip, Disc & Custom | HovoyPetro',
    metaDescription: 'HovoyPetro supplies corrosion coupons for ASTM G1 and NACE SP0775 monitoring programs. Strip, disc, cylindrical, and custom types in carbon steel, stainless steel, and nickel alloys.',
    heroEyebrow: 'Corrosion Monitoring',
    heroTitle: 'Corrosion Coupons',
    summary: 'Material-matched specimens prepared for repeatable weight-loss monitoring in pipelines, vessels, and process systems.',
    intro: 'Corrosion coupons establish a direct weight-loss measurement over a defined exposure period. The coupon material, geometry, prepared surface, mounting method, and exposure record all affect how the result should be interpreted. HovoyPetro supplies standard and custom specimens for monitoring programs aligned with ASTM G1 and NACE SP0775.',
    features: [
      'Full range: weight loss, strip, disc (flush), cylindrical, and erosion coupons',
      'Materials: carbon steel, SS304, SS316L, duplex 2205, Hastelloy C276, Alloy 20, Monel 400, and custom alloys',
      'Surface finish options: 120-grit standard, up to 600-grit for precision applications',
      'Identification: stamped serial numbers for traceability',
      'Supplied with mill test report (MTC) per EN 10204 3.1',
      'Custom dimensions, hole patterns, and special geometries available',
    ],
    specs: [
      { label: 'Coupon Types', value: 'Weight loss (flat/strip), disc (flush), cylindrical, erosion, biofilm' },
      { label: 'Standard Dimensions', value: 'Strip: 75×12×1.5 mm / 3"×0.5"×0.06". Disc: 25 mm dia. Custom on request.' },
      { label: 'Surface Finish', value: '120-grit (standard), 240, 320, 600-grit' },
      { label: 'Operating Limits', value: 'Defined by coupon alloy, holder, insulation, and actual process conditions' },
      { label: 'Identification', value: 'Stamped serial number or laser engraved' },
      { label: 'Packaging', value: 'VCI anti-corrosion paper, individually wrapped' },
    ],
    materials: ['Carbon Steel (A36 / 1018 / 1020)', 'Stainless Steel 304 / 316 / 316L', 'Duplex 2205', 'Hastelloy C276', 'Alloy 20', 'Monel 400', 'Inconel 625', 'Custom alloys on request'],
    standards: ['ASTM G1-25 — Preparing, Cleaning, and Evaluating Corrosion Test Specimens', 'ASTM G16-13 (2024) — Applying Statistics to Analysis of Corrosion Data', 'NACE SP0775-2023 — Preparation, Installation, Analysis, and Interpretation of Corrosion Coupons', 'NACE TM0169-2021 / ASTM G31-21 (2025) — Laboratory Immersion Corrosion Testing'],
    applications: ['Oil and gas production pipelines', 'Water injection and disposal systems', 'Refinery process units', 'Water treatment and desalination plants', 'Chemical processing plants', 'Power generation cooling water circuits'],
    relatedSlugs: ['access-fittings', 'coupon-holders', 'retrieval-tools'],
    relatedResourceSlugs: ['corrosion-coupon-selection-guide', 'astm-g1-guide'],
  },
  {
    slug: 'access-fittings',
    category: 'corrosion-monitoring',
    title: 'Access Fittings',
    metaTitle: 'Corrosion Coupon Access Fittings — Mechanical & Retrievable | HovoyPetro',
    metaDescription: 'Full-opening access fittings for corrosion coupon installation and under-pressure retrieval. ANSI 150# to 1500# ratings. 2-inch standard bore with custom options.',
    heroEyebrow: 'Corrosion Monitoring',
    heroTitle: 'Access Fittings',
    summary: 'Pressure-rated fittings that allow safe installation and retrieval of corrosion coupons and probes without shutting down the process.',
    intro: 'Access fittings provide a permanent connection point on a pipeline or vessel for installing and retrieving corrosion monitoring devices under full operating pressure. HovoyPetro access fittings feature a full 2-inch bore, precision-machined sealing surfaces, and are available in all standard ANSI pressure classes from 150# to 1500#.',
    features: [
      'Full 2-inch bore for standard coupon holder insertion',
      'Mechanical or hydraulic retrieval under full line pressure',
      'Rated from ANSI 150# (20 bar) to 1500# (260 bar)',
      'Body materials: carbon steel, SS316, alloy steel',
      'Flanged, welded, or threaded connections',
      'Compatible with all major coupon holder systems',
    ],
    specs: [
      { label: 'Bore Size', value: '2" full-opening (50.8 mm) standard. Custom sizes available.' },
      { label: 'Pressure Rating', value: 'ANSI 150#, 300#, 600#, 900#, 1500#' },
      { label: 'Temperature Range', value: '-29 °C to 345 °C (per material and pressure class)' },
      { label: 'Body Material', value: 'ASTM A105 (CS), ASTM A182 F316 (SS), ASTM A182 F22 (alloy)' },
      { label: 'Connection', value: 'Flanged (RF/RTJ), socket weld, butt weld, threaded (NPT/BSP)' },
      { label: 'Sealing', value: 'Metal-to-metal primary seal, O-ring secondary seal' },
    ],
    materials: ['Carbon Steel A105', 'Stainless Steel 316 / 316L', 'Alloy Steel F11 / F22', 'Duplex 2205', 'Custom on request'],
    standards: ['ASME B16.5 — Pipe Flanges and Flanged Fittings', 'NACE MR0175 / ISO 15156 — Sour Service', 'ASME VIII Div 1 — Pressure Vessel Code'],
    applications: ['Oil and gas pipelines', 'Refinery process piping', 'Water injection systems', 'Offshore platforms', 'Gas gathering systems'],
    relatedSlugs: ['corrosion-coupons', 'coupon-holders', 'retrieval-tools'],
  },
  {
    slug: 'coupon-holders',
    category: 'corrosion-monitoring',
    title: 'Coupon Holders & Racks',
    metaTitle: 'Corrosion Coupon Holders & Racks — Single & Multi-Coupon | HovoyPetro',
    metaDescription: 'Single and multi-coupon holders and racks for corrosion monitoring. Designed for insertion through 2-inch access fittings under operating pressure.',
    heroEyebrow: 'Corrosion Monitoring',
    heroTitle: 'Coupon Holders & Racks',
    summary: 'Holders and racks that securely position corrosion coupons in the process flow for accurate, repeatable corrosion measurement.',
    intro: 'Coupon holders insert through standard 2-inch access fittings to position corrosion coupons at the desired depth and orientation within a pipeline or vessel. HovoyPetro holders are available in single-coupon and multi-coupon rack configurations, with options for flush-mount, bypass, and retractable insertion.',
    features: [
      'Single-coupon and multi-coupon (up to 6 positions) rack designs',
      'Fits through standard 2-inch full-opening access fittings',
      'Adjustable insertion depth',
      'Insulated coupon option to prevent galvanic effects',
      'Retractable design for under-pressure retrieval',
      'All wetted parts: SS316 standard, exotic alloys on request',
    ],
    specs: [
      { label: 'Holder Types', value: 'Single coupon, multi-rack (2/4/6 position), flush mount, bypass' },
      { label: 'Insertion Diameter', value: '25.4 mm (1") standard through 2" access fitting' },
      { label: 'Material', value: 'SS316 standard. Hastelloy, Monel, Alloy 20 on request.' },
      { label: 'Max Pressure', value: 'Per access fitting rating — up to ANSI 1500# (260 bar)' },
      { label: 'Insulation', value: 'PTFE sleeve isolation available to prevent galvanic coupling' },
    ],
    materials: ['Stainless Steel 316 / 316L', 'Hastelloy C276', 'Monel 400', 'PTFE insulation sleeves'],
    standards: ['NACE SP0775', 'Compatible with ASTM G4 test assemblies'],
    applications: ['Pipeline corrosion monitoring', 'Process vessel monitoring', 'Water system monitoring', 'Multi-point corrosion surveys'],
    relatedSlugs: ['corrosion-coupons', 'access-fittings', 'retrieval-tools'],
  },
  {
    slug: 'retrieval-tools',
    category: 'corrosion-monitoring',
    title: 'Retrieval Tools',
    metaTitle: 'Corrosion Coupon Retrieval Tools — Under-Pressure Retrieval | HovoyPetro',
    metaDescription: 'Mechanical and hydraulic retrieval tools for safe coupon and probe extraction under full operating pressure. Compatible with 2-inch access fittings.',
    heroEyebrow: 'Corrosion Monitoring',
    heroTitle: 'Retrieval Tools',
    summary: 'Purpose-built tools for safe insertion and retrieval of coupon holders and probes through access fittings without process shutdown.',
    intro: 'Retrieval tools allow operators to insert and remove corrosion coupon holders and probes through access fittings while the pipeline or vessel remains under full operating pressure. This eliminates the need for costly shutdowns during routine corrosion monitoring programs.',
    features: [
      'Mechanical and hydraulic retrieval options',
      'Rated for pressures up to ANSI 1500# (260 bar)',
      'Quick-connect coupling for fast holder engagement',
      'Safety locking mechanism prevents accidental release',
      'Lightweight portable design for field use',
      'Compatible with all HovoyPetro access fittings and holders',
    ],
    specs: [
      { label: 'Types', value: 'Mechanical (hand-operated), hydraulic (for high-pressure)' },
      { label: 'Working Pressure', value: 'Up to 260 bar (ANSI 1500#)' },
      { label: 'Bore', value: '2" full-opening standard' },
      { label: 'Connection', value: 'Quick-connect to access fitting valve cap' },
      { label: 'Body Material', value: 'SS316 standard' },
    ],
    materials: ['Stainless Steel 316', 'Carbon Steel with SS internals'],
    standards: ['ASME B31.3 — Process Piping', 'NACE SP0775'],
    applications: ['Live pipeline coupon retrieval', 'Offshore platform monitoring', 'Refinery turnaround support', 'Water injection well monitoring'],
    relatedSlugs: ['access-fittings', 'coupon-holders', 'corrosion-coupons'],
  },

  /* ---------- Chemical Injection ---------- */
  {
    slug: 'fixed-quill',
    category: 'chemical-injection',
    title: 'Fixed Chemical Injection Quill',
    metaTitle: 'Fixed Chemical Injection Quill — SS316 / Hastelloy C276 | HovoyPetro',
    metaDescription: 'Fixed chemical injection quills for permanent installation in pipelines and vessels. Available in SS316, Hastelloy C276, and Alloy 20. NPT and flanged connections.',
    heroEyebrow: 'Chemical Injection',
    heroTitle: 'Fixed Injection Quill',
    summary: 'Permanent-mount injection quills for continuous chemical dosing into pipelines and process vessels.',
    intro: 'Fixed injection quills are permanently installed through a pipe fitting or nozzle to deliver chemical treatment — such as corrosion inhibitors, scale inhibitors, biocides, or oxygen scavengers — directly into the process flow. HovoyPetro fixed quills are available in multiple materials and connection types, with custom lengths and tip configurations to optimize chemical dispersion.',
    features: [
      'Single-point or multi-port injection tip designs',
      'Materials: SS316L, Hastelloy C276, Alloy 20, Monel 400, PVC',
      'Connection: NPT, BSP, flanged, socket weld',
      'Custom lengths from 150 mm to 3000 mm',
      'Integrated check valve option to prevent backflow',
      'Optional spray nozzle tip for improved dispersion',
    ],
    specs: [
      { label: 'Tube OD', value: '6 mm, 10 mm, 12 mm, 1/4", 3/8", 1/2" standard' },
      { label: 'Connection', value: 'NPT, BSP, ANSI flange, socket weld' },
      { label: 'Max Pressure', value: 'Up to 345 bar (5000 psi) depending on size and material' },
      { label: 'Temperature', value: '-29 °C to 315 °C (per material)' },
      { label: 'Tip Types', value: 'Open-end, single-port, multi-port, spray nozzle' },
      { label: 'Length', value: 'Custom: 150 mm to 3000 mm. Standard: pipe centerline reach.' },
    ],
    materials: ['Stainless Steel 316 / 316L', 'Hastelloy C276', 'Alloy 20', 'Monel 400', 'Inconel 625', 'PVC / CPVC (low-pressure)'],
    standards: ['ASME B31.3 — Process Piping', 'NACE MR0175 / ISO 15156 — Sour Service (upon request)'],
    applications: ['Corrosion inhibitor injection', 'Scale inhibitor dosing', 'Biocide and chlorine injection', 'pH adjustment chemical dosing', 'Oxygen scavenger injection', 'Methanol injection for hydrate prevention'],
    relatedSlugs: ['retractable-quill', 'spray-quill'],
  },
  {
    slug: 'retractable-quill',
    category: 'chemical-injection',
    title: 'Retractable Chemical Injection Quill',
    metaTitle: 'Retractable Chemical Injection Quill — Under-Pressure Insertion | HovoyPetro',
    metaDescription: 'Retractable injection quills for under-pressure insertion and removal. Ideal for offshore and remote applications where shutdowns are costly.',
    heroEyebrow: 'Chemical Injection',
    heroTitle: 'Retractable Injection Quill',
    summary: 'Injection quills that can be inserted, repositioned, or removed under full operating pressure — eliminating process shutdowns for maintenance.',
    intro: 'Retractable injection quills allow operators to insert, adjust, or remove the quill tube from a live pipeline without shutting down the process. This is critical for offshore platforms, remote wellheads, and high-uptime facilities where shutdowns are expensive or hazardous. HovoyPetro retractable quills feature a pressure-sealed gland, calibrated depth markings, and locking mechanisms for safe operation.',
    features: [
      'Full insertion and removal under operating pressure',
      'Pressure-rated packing gland with adjustable compression',
      'Calibrated depth markings for precise positioning',
      'Locking collar prevents accidental movement',
      'Optional integrated check valve',
      'Materials: SS316L, Hastelloy C276, exotic alloys on request',
    ],
    specs: [
      { label: 'Tube OD', value: '10 mm, 12 mm, 1/4", 3/8" standard' },
      { label: 'Working Pressure', value: 'Up to 345 bar (5000 psi)' },
      { label: 'Temperature', value: '-29 °C to 260 °C' },
      { label: 'Connection', value: '1" or 2" NPT/flanged access point' },
      { label: 'Stroke Length', value: 'Up to 600 mm (custom available)' },
      { label: 'Packing', value: 'PTFE / Graphite, field-adjustable compression' },
    ],
    materials: ['Stainless Steel 316L', 'Hastelloy C276', 'Alloy 20', 'Duplex 2205'],
    standards: ['ASME B31.3', 'NACE MR0175 / ISO 15156 (sour service options)'],
    applications: ['Offshore platform chemical dosing', 'Remote wellhead inhibitor injection', 'High-pressure gas pipeline treatment', 'Subsea production system chemical injection'],
    relatedSlugs: ['fixed-quill', 'spray-quill'],
  },
  {
    slug: 'spray-quill',
    category: 'chemical-injection',
    title: 'Spray Injection Quill',
    metaTitle: 'Spray Injection Quill — Multi-Port Atomization | HovoyPetro',
    metaDescription: 'Spray injection quills with multi-port atomization for superior chemical dispersion in large-diameter pipes and vessels. SS316 and Hastelloy options.',
    heroEyebrow: 'Chemical Injection',
    heroTitle: 'Spray Injection Quill',
    summary: 'Multi-port quills designed to atomize and uniformly distribute chemicals across the full cross-section of large pipes and vessels.',
    intro: 'Spray injection quills use multiple injection ports or a specially designed nozzle to atomize chemicals into fine droplets, ensuring rapid mixing and uniform distribution across the pipe or vessel cross-section. This is critical for large-diameter lines where single-point injection creates localized treatment zones and uneven chemical coverage.',
    features: [
      'Multi-port radial spray pattern for full cross-section coverage',
      'Optimized port sizing for target flow rates',
      'Minimizes chemical waste through improved dispersion',
      'Available in fixed and retractable configurations',
      'CFD-optimized designs available for critical applications',
      'All standard materials and connections',
    ],
    specs: [
      { label: 'Port Configuration', value: '4, 6, 8, or 12 ports. Custom patterns available.' },
      { label: 'Spray Angle', value: '90° or 360° radial patterns' },
      { label: 'Tube OD', value: '12 mm, 1/2", 3/4" (larger for high-flow applications)' },
      { label: 'Working Pressure', value: 'Up to 207 bar (3000 psi)' },
      { label: 'Connection', value: 'NPT, flanged, or welded' },
    ],
    materials: ['Stainless Steel 316L', 'Hastelloy C276', 'Alloy 20'],
    standards: ['ASME B31.3', 'NACE MR0175 / ISO 15156'],
    applications: ['Large-diameter pipeline chemical treatment', 'Vessel internals chemical distribution', 'Cooling water biocide injection', 'Flue gas desulfurization chemical dosing'],
    relatedSlugs: ['fixed-quill', 'retractable-quill'],
  },

  /* ---------- Well Completion ---------- */
  {
    slug: 'dissolvable-frac-plug',
    category: 'well-completion',
    title: 'Dissolvable Frac Plug',
    metaTitle: 'Dissolvable Frac Plug — Magnesium Alloy Degradable Plug | HovoyPetro',
    metaDescription: 'Dissolvable frac plugs supplied in magnesium-alloy configurations selected for casing, pressure, temperature, fluid chemistry, and the required isolation window.',
    heroEyebrow: 'Well Completion',
    heroTitle: 'Dissolvable Frac Plug',
    summary: 'Magnesium-alloy stage-isolation tools configured to remove conventional milling from plug-and-perf completion programs.',
    intro: 'Dissolvable frac plugs provide pressure isolation during hydraulic fracturing, then degrade according to the selected magnesium alloy, downhole temperature, and fluid chemistry. The application review links casing and completion requirements to alloy selection and tool design. Final architecture, rating, and dissolution window are confirmed against the completion program.',
    features: [
      'Controlled-dissolution magnesium alloy selected for the well environment',
      'Available configurations rated up to 70 MPa (approximately 10,000 psi)',
      'Operating envelope from 30°C to 150°C, depending on configuration',
      'Single-slip, double-slip elastomer-sealed, and all-metal architecture routes',
      'No milling, drill-out, or coiled tubing intervention required',
      'Representative casing programs include 4-1/2", 5", and 5-1/2"',
      'Dissolution window confirmed from temperature, salinity, fluid chemistry, and exposure time',
    ],
    specs: [
      { label: 'Body Material', value: 'Controlled-dissolution magnesium alloy; chemistry selected by application' },
      { label: 'Pressure Rating', value: 'Up to 70 MPa (approximately 10,000 psi), configuration dependent' },
      { label: 'Temperature Envelope', value: 'Available configurations: 30°C–150°C (86°F–302°F)' },
      { label: 'Dissolution Window', value: 'Defined from the selected alloy and actual well-fluid conditions' },
      { label: 'Typical Casing Programs', value: '4-1/2", 5", and 5-1/2"; other programs require engineering review' },
      { label: 'Architecture', value: 'Single-slip, double-slip elastomer-sealed, or all-metal route' },
      { label: 'Setting Interface', value: 'Confirmed against the selected tool and completion program' },
    ],
    materials: ['Controlled-dissolution magnesium alloy body', 'Elastomer sealing system where required', 'All-metal configuration available', 'Dissolvable magnesium alloy ball available separately'],
    standards: ['API 11D1 / ISO 14310 test requirements available for project-specific review', 'Inspection and material documentation defined at quotation'],
    applications: ['Multi-stage horizontal well fracturing', 'Plug-and-perf completions', 'Unconventional shale stimulation', 'Tight gas and coalbed methane completions', 'Completion programs seeking to avoid conventional plug milling'],
    relatedSlugs: ['dissolvable-bridge-plug', 'corrosion-coupons', 'fixed-quill'],
    relatedResourceSlugs: ['frac-plug-vs-bridge-plug'],
    image: {
      src: '/images/partner-all-metal-dissolvable-plug.jpg',
      alt: 'Representative all-metal dissolvable magnesium-alloy plug configuration',
      caption: 'All-metal dissolvable plug configuration. Final frac-plug geometry is selected for the completion program.',
    },
  },
  {
    slug: 'dissolvable-bridge-plug',
    category: 'well-completion',
    title: 'Dissolvable Bridge Plug',
    metaTitle: 'Dissolvable Bridge Plug Supplier — Magnesium Alloy Plugs | HovoyPetro',
    metaDescription: 'Dissolvable bridge plug supplier for temporary zonal isolation, pressure testing, and well completion. Magnesium alloy plugs with controlled dissolution and custom configurations.',
    heroEyebrow: 'Well Completion',
    heroTitle: 'Dissolvable Bridge Plug',
    summary: 'Magnesium alloy bridge plugs for temporary zonal isolation, controlled dissolution, and full-bore recovery without milling.',
    intro: 'Dissolvable bridge plugs provide reliable temporary zonal isolation for well completion, pressure testing, cementing, and intervention operations while eliminating conventional drill-out. Magnesium-alloy composition and tool configuration are selected for the target temperature, fluid chemistry, and isolation window. Frac-plug and bridge-plug terminology can overlap in the market; this page focuses on bridge-plug and temporary-isolation applications.',
    features: [
      'Controlled-dissolution magnesium alloy selected for the well environment',
      'Temporary zonal isolation without drill-out operations',
      'Available configurations rated up to 70 MPa (approximately 10,000 psi)',
      'Operating envelope from 30°C to 150°C, depending on configuration',
      'Single-slip, double-slip elastomer-sealed, and all-metal architecture routes',
      'Representative casing programs include 4-1/2", 5", and 5-1/2"',
      'Dissolution window confirmed against the actual temperature and fluid chemistry',
    ],
    specs: [
      { label: 'Body Material', value: 'Controlled-dissolution magnesium alloy; chemistry selected by application' },
      { label: 'Pressure Rating', value: 'Up to 70 MPa (approximately 10,000 psi), configuration dependent' },
      { label: 'Temperature Envelope', value: 'Available configurations: 30°C–150°C (86°F–302°F)' },
      { label: 'Dissolution Window', value: 'All-metal reference configuration: 5–30 days; other profiles require application review' },
      { label: 'Typical Casing Programs', value: '4-1/2", 5", and 5-1/2"; other programs require engineering review' },
      { label: 'Representative OD', value: '90 mm, 94 mm, or 112 mm for the double-slip range' },
      { label: 'Setting Interface', value: 'BK10, BK20, or project-specific interface depending on configuration' },
    ],
    materials: ['Controlled-dissolution magnesium alloy body', 'Elastomer sealing elements where required', 'All-metal configuration available'],
    standards: ['API 11D1 / ISO 14310 test requirements available for project-specific review', 'Inspection and material documentation defined at quotation'],
    applications: ['Temporary zonal isolation', 'Pressure testing', 'Cementing operations', 'Temporary abandonment and workover', 'Multi-zone well interventions'],
    relatedSlugs: ['dissolvable-frac-plug', 'corrosion-coupons', 'fixed-quill'],
    relatedResourceSlugs: ['frac-plug-vs-bridge-plug'],
    image: {
      src: '/images/partner-dissolvable-bridge-plug.jpg',
      alt: 'Double-slip elastomer-sealed dissolvable magnesium-alloy bridge plug',
      caption: 'Double-slip elastomer-sealed dissolvable bridge plug for 4-1/2", 5", and 5-1/2" casing programs.',
    },
  },
]

/* ------------------------------------------------------------------ */
/*  Industry pages                                                     */
/* ------------------------------------------------------------------ */

export const industryPages: IndustryPage[] = [
  {
    slug: 'oil-gas',
    title: 'Oil & Gas',
    metaTitle: 'Oil & Gas Corrosion Monitoring & Chemical Injection | HovoyPetro',
    metaDescription: 'Corrosion coupons, access fittings, and chemical injection quills for upstream, midstream, and downstream oil and gas corrosion management.',
    summary: 'Comprehensive corrosion monitoring and chemical injection solutions for upstream production, midstream pipelines, and downstream refining.',
    challenges: [
      'Internal corrosion from CO2, H2S, and organic acids in production fluids',
      'Erosion-corrosion in multiphase flow and high-velocity gas lines',
      'Microbiologically influenced corrosion (MIC) in water injection systems',
      'Scale deposition restricting flow and accelerating under-deposit corrosion',
      'Regulatory compliance requirements for pipeline integrity (API 570, API 580)',
    ],
    solutions: [
      'Weight loss corrosion coupons for baseline corrosion rate measurement',
      'Access fittings rated to ANSI 1500# for high-pressure well services',
      'Retractable injection quills for continuous corrosion inhibitor dosing',
      'Multi-coupon racks for comprehensive corrosion surveys at multiple orientations',
      'Sour service materials (NACE MR0175 compliant) for H2S environments',
    ],
    relatedProductSlugs: ['corrosion-coupons', 'access-fittings', 'retractable-quill', 'coupon-holders'],
  },
  {
    slug: 'water-treatment',
    title: 'Water Treatment',
    metaTitle: 'Water Treatment Corrosion Monitoring & Chemical Dosing | HovoyPetro',
    metaDescription: 'Corrosion coupons and chemical injection quills for water treatment plants, desalination, cooling water systems, and municipal water networks.',
    summary: 'Monitoring and chemical treatment solutions for municipal water, industrial cooling, desalination, and wastewater systems.',
    challenges: [
      'Chloride-induced pitting in stainless steel piping',
      'Scaling from calcium carbonate and silica in cooling towers',
      'Biofouling and MIC in low-flow water systems',
      'Compliance with drinking water standards (NSF 61, AWWA)',
      'Balancing treatment chemical costs against corrosion damage',
    ],
    solutions: [
      'Disc (flush) coupons for tight-access pipe installations',
      'Fixed injection quills for continuous chlorine and biocide dosing',
      'Spray quills for even chemical distribution in large clarifiers',
      'Multi-material coupon arrays for galvanic corrosion assessment',
    ],
    relatedProductSlugs: ['corrosion-coupons', 'fixed-quill', 'spray-quill'],
  },
  {
    slug: 'petrochemical',
    title: 'Petrochemical & Refinery',
    metaTitle: 'Petrochemical & Refinery Corrosion Solutions | HovoyPetro',
    metaDescription: 'Corrosion monitoring and chemical injection for refinery CDU, FCC, amine, and sour water units. Hastelloy and exotic alloy options available.',
    summary: 'High-performance corrosion monitoring and chemical injection for refinery process units operating at elevated temperatures and pressures.',
    challenges: [
      'Naphthenic acid corrosion at elevated temperatures (220-400 °C)',
      'Ammonium bisulfide corrosion in overhead systems',
      'High-temperature sulfidation in crude and vacuum units',
      'Amine unit corrosion and foaming',
      'Process upsets causing rapid corrosion rate changes',
    ],
    solutions: [
      'Hastelloy and Alloy 20 coupons for high-temperature acidic service',
      'High-pressure access fittings for reactor and column monitoring',
      'Retractable quills for injecting neutralizers into overhead systems',
      'Spray quills for even distribution of desalter wash water',
    ],
    relatedProductSlugs: ['corrosion-coupons', 'access-fittings', 'retractable-quill', 'spray-quill'],
  },
]

/* ------------------------------------------------------------------ */
/*  Resource / guide pages                                             */
/* ------------------------------------------------------------------ */

export const resourcePages: ResourcePage[] = [
  {
    slug: 'corrosion-coupon-selection-guide',
    title: 'How to Choose the Right Corrosion Coupon',
    metaTitle: 'Corrosion Coupon Selection Guide — Types, Materials & Standards | HovoyPetro',
    metaDescription: 'Complete guide to selecting the right corrosion coupon type, material, dimensions, and surface finish for your application. ASTM G1 and NACE SP0775 compliant.',
    summary: 'A step-by-step guide to selecting the optimal corrosion coupon for your monitoring program.',
    sections: [
      { heading: 'Step 1: Identify Your Corrosion Environment', body: 'The first step in coupon selection is understanding your process fluid chemistry — temperature, pressure, pH, dissolved gases (CO2, H2S, O2), flow velocity, and the presence of solids or multiphase flow. Each of these factors influences which coupon type and material will give you accurate, representative corrosion data.' },
      { heading: 'Step 2: Choose Your Coupon Type', body: 'Weight loss (strip) coupons are the most common and economical choice for general corrosion rate measurement. Disc (flush) coupons are preferred where space is limited or flow disturbance must be minimized. Cylindrical coupons are used when directional corrosion data is needed. Erosion coupons feature angled surfaces to capture combined erosion-corrosion effects in high-velocity systems.' },
      { heading: 'Step 3: Select the Right Material', body: 'The coupon material must match the pipeline or vessel material being monitored. Carbon steel coupons (A36, 1018, 1020) are used for carbon steel piping. If your system uses stainless steel, the coupon should be the same grade (304, 316, 316L, duplex). For aggressive environments, Hastelloy C276, Alloy 20, or Monel 400 coupons are appropriate.' },
      { heading: 'Step 4: Determine Dimensions and Surface Finish', body: 'Standard strip coupons are 75 mm x 12 mm x 1.5 mm (3" x 0.5" x 0.06"), suitable for most applications. Surface finish per ASTM G1 is typically 120-grit for standard monitoring. Higher finishes (240, 320, 600-grit) are used when pitting corrosion measurement is the objective.' },
      { heading: 'Step 5: Plan Your Holder and Access System', body: 'Consider how the coupon will be installed and retrieved. If the system can be depressurized, a simple threaded access point with a plug-type holder is sufficient. For live systems, you will need a full-opening access fitting and a retractable coupon holder with a retrieval tool.' },
      { heading: 'Coupon vs ER Probe vs LPR — When to Use Which?', body: 'Weight loss coupons provide the most accurate long-term average corrosion rate but require physical retrieval. Electrical resistance (ER) probes provide semi-continuous data without retrieval but measure only general metal loss. Linear polarization resistance (LPR) probes give real-time instantaneous corrosion rates but are limited to conductive electrolytes. Many operators use coupons alongside probes — coupons as the primary benchmark and probes for trending between coupon retrievals.' },
    ],
  },
  {
    slug: 'injection-quill-selection-guide',
    title: 'Chemical Injection Quill Selection Guide',
    metaTitle: 'Chemical Injection Quill Selection Guide — Sizing, Materials & Types | HovoyPetro',
    metaDescription: 'How to select the right injection quill type, material, size, and tip configuration for your chemical dosing application. Fixed, retractable, and spray quill comparison.',
    summary: 'A practical guide to selecting and sizing chemical injection quills for pipeline and process applications.',
    sections: [
      { heading: 'Fixed vs Retractable vs Spray — Which Type?', body: 'Fixed quills are the simplest and most economical option for permanent installations where the system can be shut down for maintenance. Retractable quills are essential for live systems where shutdowns are impractical — offshore platforms, remote locations, and critical production systems. Spray quills are used in large-diameter pipes (typically 12 inches and above) where single-point injection would not achieve adequate mixing.' },
      { heading: 'Material Selection', body: 'The quill material must resist both the process fluid and the injected chemical. SS316L handles most aqueous chemicals. Hastelloy C276 is required for strong acids, high chloride, or H2S service. Alloy 20 is a cost-effective alternative for sulfuric acid applications. PVC or CPVC quills are suitable for low-pressure, low-temperature water treatment applications.' },
      { heading: 'Sizing: Tube OD and Length', body: 'Tube OD is selected based on the required chemical injection flow rate and the available injection pressure. Typical sizes range from 6 mm to 12 mm OD. Length is determined by the pipe diameter — the quill tip should typically reach the center third of the pipe for optimal mixing. For retractable quills, the maximum stroke length must accommodate the full insertion depth plus clearance.' },
      { heading: 'Tip Configuration', body: 'Open-end tips are the simplest but may cause localized high concentration. Multi-port tips distribute chemical across a wider area. Spray nozzle tips atomize the chemical for rapid mixing but require higher injection pressure. The choice depends on the pipe diameter, chemical viscosity, and the required mixing performance.' },
      { heading: 'Connection and Integration', body: 'Quills are typically connected via NPT threaded fittings for sizes up to 2 inches, or flanged connections for larger or higher-pressure applications. An integrated check valve is recommended to prevent process fluid backflow into the chemical injection line during pump shutdown or pressure surges.' },
    ],
  },
  {
    slug: 'astm-g1-guide',
    title: 'ASTM G1 — Corrosion Coupon Testing Guide',
    metaTitle: 'ASTM G1 Standard Guide — Corrosion Coupon Testing Explained | HovoyPetro',
    metaDescription: 'Understand ASTM G1 standard for preparing, cleaning, and evaluating corrosion test specimens. Practical guide for engineers and technicians managing coupon programs.',
    summary: 'A practical overview of ASTM G1 standard practices for corrosion coupon preparation, cleaning, and evaluation.',
    sections: [
      { heading: 'What is ASTM G1?', body: 'ASTM G1 (Standard Practice for Preparing, Cleaning, and Evaluating Corrosion Test Specimens) is the foundational standard for weight loss corrosion coupon testing. It defines procedures for specimen preparation before exposure, chemical and mechanical cleaning after retrieval, and the calculation of corrosion rate from measured weight loss.' },
      { heading: 'Coupon Preparation Before Exposure', body: 'Per ASTM G1, coupons must be dimensionally measured, degreased with solvent, surface-finished to a defined grit (typically 120-grit), desiccated, and weighed to 0.1 mg accuracy. Each coupon must be uniquely identified with a stamped serial number. Dimensions and initial weight are recorded for later corrosion rate calculation.' },
      { heading: 'Exposure Period and Installation', body: 'Exposure duration depends on expected corrosion rate and monitoring objectives. Typical exposure periods range from 30 to 90 days for active production systems. NACE SP0775 provides guidance on coupon placement: coupons should be oriented in the direction of flow and positioned in the lower quadrant of horizontal pipes to capture the most aggressive corrosion conditions.' },
      { heading: 'Retrieval and Cleaning', body: 'After retrieval, coupons are visually inspected and photographed. ASTM G1 Annex A provides chemical cleaning solutions for different metals — for example, Clark solution (HCl + antimony trioxide + stannous chloride) for carbon steel. The cleaning procedure removes corrosion products while minimizing loss of base metal.' },
      { heading: 'Corrosion Rate Calculation', body: 'Corrosion rate is calculated from the formula: CR (mm/y) = (8.76 x 10^4 x W) / (A x T x D), where W is weight loss in grams, A is surface area in cm², T is exposure time in hours, and D is metal density in g/cm³. Results are typically reported in mm/year or mils per year (mpy).' },
      { heading: 'How to Order ASTM G1-Compliant Coupons', body: 'HovoyPetro supplies corrosion coupons fully prepared per ASTM G1, including precision surface finishing, dimensional measurement, serial number stamping, initial weighing, and VCI packaging. Contact us with your material, dimensions, and quantity requirements for a quotation.' },
    ],
  },
  {
    slug: 'frac-plug-vs-bridge-plug',
    title: 'Dissolvable Frac Plug vs Bridge Plug',
    metaTitle: 'Dissolvable Frac Plug vs Bridge Plug — Differences & Selection | HovoyPetro',
    metaDescription: 'Compare dissolvable frac plugs and dissolvable bridge plugs by application, ball-seat configuration, pressure isolation, deployment method, and removal strategy.',
    summary: 'A practical comparison of overlapping plug terminology, configurations, and selection criteria for well completion and temporary zonal isolation.',
    sections: [
      {
        heading: 'Are Frac Plugs and Bridge Plugs the Same?',
        body: 'Both tools create a pressure barrier in casing, and a dissolvable frac plug is often treated as a specialized bridge-plug configuration. The terms are not fully interchangeable, however. Frac plug usually describes a tool designed for plug-and-perf stage isolation during hydraulic fracturing, while bridge plug is the broader term for a downhole barrier used for zonal isolation, pressure testing, cementing, workover, or temporary abandonment.',
      },
      {
        heading: 'Dissolvable Frac Plug Application',
        body: 'A dissolvable frac plug is optimized for pump-down deployment and stage isolation in multistage stimulation. Common configurations use a ball dropped from surface or a ball installed with the plug. Pressure applied to the ball and ball seat isolates the completed interval below so the next stage can be perforated and fractured above the plug.',
      },
      {
        heading: 'Dissolvable Bridge Plug Application',
        body: 'A dissolvable bridge plug is selected when the primary job is temporary wellbore or zonal isolation rather than repeated plug-and-perf staging. Depending on the design, it may provide isolation from one or both pressure directions and can support pressure testing, cementing, workover, and other temporary barrier requirements.',
      },
      {
        heading: 'What Controls Dissolution?',
        body: 'Dissolution performance depends on magnesium-alloy formulation, protective coating, downhole temperature, fluid salinity, chloride concentration, pressure exposure, and the time between deployment and production. Product selection should therefore be based on the complete well environment rather than a headline dissolution time alone.',
      },
      {
        heading: 'How to Specify a Plug',
        body: 'Provide casing size and weight, maximum differential pressure, bottomhole temperature, fluid composition and salinity, planned setting method, required isolation period, preferred ball configuration, and target time to full-bore recovery. These inputs allow the plug configuration and dissolution profile to be matched to the operation.',
      },
    ],
    relatedProductSlugs: ['dissolvable-bridge-plug', 'dissolvable-frac-plug'],
  },
]

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */

export const faqItems: FaqItem[] = [
  { question: 'What is a corrosion coupon and how does it work?', answer: 'A corrosion coupon is a small, pre-weighed metal specimen that is inserted into a process stream to measure the rate of corrosion over time. After a defined exposure period, the coupon is retrieved, cleaned, and re-weighed. The weight loss is used to calculate the corrosion rate in mm/year or mpy (mils per year). This provides a direct, quantitative measure of how aggressively the process environment is attacking the piping material.' },
  { question: 'What materials are available for corrosion coupons?', answer: 'HovoyPetro offers corrosion coupons in carbon steel (A36, 1018, 1020), stainless steel (304, 316, 316L), duplex 2205, Hastelloy C276, Alloy 20, Monel 400, Inconel 625, and custom alloys. The coupon material should match the material of the pipeline or vessel being monitored.' },
  { question: 'What is the difference between a fixed and retractable injection quill?', answer: 'A fixed quill is permanently installed and requires a process shutdown for maintenance or replacement. A retractable quill can be inserted and removed through a pressure-sealed gland while the system remains under full operating pressure, eliminating the need for shutdowns. Retractable quills are preferred for offshore, remote, and high-uptime applications.' },
  { question: 'What is your minimum order quantity (MOQ)?', answer: 'For standard corrosion coupons, our MOQ is 50 pieces per material and size. For access fittings and injection quills, MOQ is typically 5 pieces. Custom configurations may require higher MOQs depending on the tooling involved. We are flexible and will work with you on smaller trial orders.' },
  { question: 'How long is the typical lead time?', answer: 'Standard corrosion coupons: 1-2 weeks. Access fittings: 2-3 weeks. Injection quills: 2-3 weeks. Rush orders can be accommodated for standard products. Complex custom orders may require 4-6 weeks.' },
  { question: 'Do you provide material test reports?', answer: 'Yes, all products are supplied with mill test reports (MTC) per EN 10204 Type 3.1 as standard. Additional testing (PMI, hardness, impact, NACE compliance) is available on request.' },
  { question: 'Can you supply NACE MR0175 compliant materials for sour service?', answer: 'Yes. We can supply coupons, access fittings, and injection quills in materials and heat treatment conditions compliant with NACE MR0175 / ISO 15156 for H2S-containing (sour) environments. This includes hardness-controlled carbon steels and appropriate CRA (Corrosion Resistant Alloy) materials.' },
  { question: 'What is a dissolvable frac plug and how does it work?', answer: 'A dissolvable frac plug is a downhole isolation tool used in multi-stage hydraulic fracturing. Its magnesium-alloy body provides pressure isolation during stimulation, then degrades according to the selected alloy, downhole temperature, fluid chemistry, and exposure time. The objective is to restore access without a conventional milling program.' },
  { question: 'What is a dissolvable bridge plug used for?', answer: 'A dissolvable bridge plug provides temporary zonal isolation for pressure testing, cementing, intervention, or temporary abandonment. It maintains pressure integrity for the required service window, then degrades under the selected well conditions so full-bore access can be recovered without conventional drill-out.' },
  { question: 'Do you ship internationally?', answer: 'Yes. We ship worldwide via DHL, FedEx, and sea freight. Most corrosion coupons and small accessories ship by air express with delivery in 3-7 business days. Larger items (access fittings, quills) can ship by sea freight for cost optimization.' },
]
