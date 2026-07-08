// ─── Site Config ──────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "Shree Steel Processors",
  shortName: "SSP",
  tagline: "Precision Steel. Engineered for Excellence.",
  phone: "+91 98765 43210", // PLACEHOLDER — replace with real number
  email: "info@shreesteelprocessors.com", // PLACEHOLDER — replace with real email
  address: {
    line1: "Plot No. 45, MIDC Industrial Area",
    line2: "Bhosari, Pune — 411 026",
    state: "Maharashtra, India",
  },
  workingHours: {
    weekdays: "Mon – Sat: 09:00 – 18:00 IST",
    weekend: "Sun: Closed",
  },
  social: {
    linkedin: "#", // PLACEHOLDER
    facebook: "#", // PLACEHOLDER
    instagram: "#", // PLACEHOLDER
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.2!2d73.8567!3d18.6298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDM3JzQ3LjMiTiA3M8KwNTEnMjQuMSJF!5e0!3m2!1sen!2sin!4v1",
  domain: "https://shreesteelprocessors.com", // PLACEHOLDER
};

// ─── Hero Marquee Images ─────────────────────────────────────────────────────

export interface MarqueeImage {
  src: string;
  label: string;
  alt: string;
}

export const marqueeImages: MarqueeImage[] = [
  {
    src: "/images/peb_construction.png",
    label: "Pre-Engineered Buildings",
    alt: "A wide angle photograph of a massive pre-engineered building steel frame under construction.",
  },
  {
    src: "/images/metro_rail.png",
    label: "Railway Coaches",
    alt: "Close up of a heavy-duty railway coach chassis made of fabricated steel.",
  },
  {
    src: "/images/crane_girder.png",
    label: "Crane Girders",
    alt: "Massive yellow crane girders being fabricated in a high-tech steel plant.",
  },
  {
    src: "/images/refinery_steel.png",
    label: "Refinery Structures",
    alt: "Intricate steel refinery structures with complex piping and support systems.",
  },
  {
    src: "/images/solar_mounting.png",
    label: "Solar Structures",
    alt: "Steel structures for utility-scale solar power plants.",
  },
  {
    src: "/images/metro_rail.png",
    label: "Metro Components",
    alt: "Steel structural components for a metro station under fabrication.",
  },
  {
    src: "/images/heavy_manufacturing.png",
    label: "Commercial Vehicles",
    alt: "Fabrication of commercial vehicle chassis components in a high-capacity factory.",
  },
  {
    src: "/images/heavy_manufacturing.png",
    label: "Heavy Fabrication",
    alt: "Massive crane girders being fabricated in a high-tech steel plant.",
  },
];

// ─── Home Industries Grid ────────────────────────────────────────────────────

export interface HomeIndustry {
  src: string;
  alt: string;
  title: string;
  description: string;
  span?: boolean;
}

export const homeIndustries: HomeIndustry[] = [
  {
    src: "/images/peb_construction.png",
    alt: "A modern industrial warehouse featuring pre-engineered steel frames.",
    title: "PEB Solutions",
    description: "Custom-designed warehouses and factories built for maximum durability.",
  },
  {
    src: "/images/solar_mounting.png",
    alt: "Aerial view of a large-scale solar farm with precision-engineered steel support structures.",
    title: "Solar Energy",
    description: "Robust mounting structures for utility-scale solar power plants.",
  },
  {
    src: "/images/metro_rail.png",
    alt: "High-quality fabricated steel components for metro rail infrastructure.",
    title: "Metro & Rail",
    description: "Precision components for national transport and urban mobility networks.",
  },
  {
    src: "/images/crane_girder.png",
    alt: "Detailed view of fabricated steel girders for an overhead industrial crane.",
    title: "Crane Girders",
    description: "Heavy-duty overhead crane systems for industrial material handling.",
  },
  {
    src: "/images/refinery_steel.png",
    alt: "An expansive view of an oil refinery with complex steel fabrication structures.",
    title: "Refinery & Process",
    description: "Specialized structures for oil & gas and chemical processing units.",
    span: true,
  },
];

// ─── Capability Strip ─────────────────────────────────────────────────────────

export interface Capability {
  icon: string;
  title: string;
  description: string;
}

export const capabilities: Capability[] = [
  { icon: "cast", title: "Shot Blasting", description: "Surface preparation to SA 2.5 standards." },
  { icon: "format_paint", title: "Auto Painting", description: "High-performance protective coatings." },
  { icon: "precision_manufacturing", title: "Fabrication", description: "CNC cutting and robotic welding." },
  { icon: "engineering", title: "Design & Detailing", description: "TEKLA & STAAD Pro integrated design." },
];

// ─── Industries Served (full page) ────────────────────────────────────────────

export interface IndustrySector {
  id: string;
  number: string;
  src: string;
  alt: string;
  title: string;
  description: string;
}

export const industrySectors: IndustrySector[] = [
  {
    id: "logistics",
    number: "SECTOR 01",
    src: "/images/logistics_warehouse.png",
    alt: "A wide-angle professional photograph of a massive, high-tech logistics warehouse interior.",
    title: "Logistics & Warehousing",
    description: "Scalable clear-span structures designed for maximum storage density and efficient internal logistics movement.",
  },
  {
    id: "manufacturing",
    number: "SECTOR 02",
    src: "/images/heavy_manufacturing.png",
    alt: "A cinematic interior view of a heavy manufacturing facility.",
    title: "Heavy Manufacturing",
    description: "Reinforced frameworks capable of supporting heavy overhead cranes and vibrating machinery loads.",
  },
  {
    id: "agriculture",
    number: "SECTOR 03",
    src: "/images/agricultural_storage.png",
    alt: "A modern agricultural storage facility set against a rural landscape.",
    title: "Agricultural Storage",
    description: "Climate-controlled and moisture-resistant buildings optimized for bulk storage and crop preservation.",
  },
  {
    id: "aviation",
    number: "SECTOR 04",
    src: "/images/aviation_hangar.png",
    alt: "A vast, brightly lit aircraft hangar featuring a large passenger jet undergoing maintenance.",
    title: "Aviation & Hangars",
    description: "Custom-engineered wide-span hangars with specialized door systems for aircraft housing and maintenance.",
  },
  {
    id: "commercial",
    number: "SECTOR 05",
    src: "/images/commercial_center.png",
    alt: "A modern commercial shopping complex with a contemporary architectural facade.",
    title: "Commercial Centers",
    description: "Aesthetic-driven PEB solutions for multi-purpose commercial spaces, showrooms, and retail hubs.",
  },
  {
    id: "utilities",
    number: "SECTOR 06",
    src: "/images/utilities_infrastructure.png",
    alt: "A technical view of a power substation or water treatment utility building.",
    title: "Utilities & Infrastructure",
    description: "Resilient structures designed for utility substations, treatment plants, and critical infrastructure assets.",
  },
  {
    id: "coldstorage",
    number: "SECTOR 07",
    src: "/images/cold_storage.png",
    alt: "A specialized view into a cold storage facility.",
    title: "Cold Storage",
    description: "Thermal-efficient building envelopes designed to maintain precise temperature controls for food and pharma.",
  },
  {
    id: "sports",
    number: "SECTOR 08",
    src: "/images/sports_arena.png",
    alt: "The interior of a massive indoor sports arena.",
    title: "Sports & Recreation",
    description: "Clear-span stadiums and indoor sports complexes offering unobstructed views and high-capacity space.",
  },
];

// ─── Manufacturing Process Cards ──────────────────────────────────────────────

export interface ProcessCard {
  badge: string;
  src: string;
  alt: string;
  title: string;
  description: string;
  standards: string[];
}

export const processCards: ProcessCard[] = [
  {
    badge: "Process 01",
    src: "/images/shot_blasting.png",
    alt: "A high-tech industrial automatic shot blasting machine in a clean manufacturing plant.",
    title: "Automatic Blasting",
    description: "Utilizing high-velocity centrifugal wheel blasting to remove mill scale and rust, ensuring a surface profile of SA 2.5 for maximum coating adhesion.",
    standards: ["ISO 8501-1 Preparation", "Profile Depth Monitoring"],
  },
  {
    badge: "Process 02",
    src: "/images/industrial_coating.png",
    alt: "An industrial spray painting booth with a professional technician in protective gear.",
    title: "Industrial Coating",
    description: "Environmentally controlled painting bays equipped with airless spray systems for multi-coat applications including epoxy, PU, and fire-retardant coatings.",
    standards: ["DFT (Dry Film Thickness) Gauge", "ASTM D4541 Adhesion Testing"],
  },
  {
    badge: "Process 03",
    src: "/images/heavy_manufacturing.png",
    alt: "Heavy-duty robotic welding arms and CNC plasma cutters working on a massive steel framework.",
    title: "General Fabrication",
    description: "Full-scale structural assembly including CNC cutting, sub-merged arc welding (SAW), and precision drilling for complex PEB components.",
    standards: ["AWS D1.1 Welding Codes", "Ultrasonic NDT Testing"],
  },
];

// ─── Facility Highlights ──────────────────────────────────────────────────────

export interface FacilityHighlight {
  icon: string;
  stat: string;
  label: string;
}

export const facilityHighlights: FacilityHighlight[] = [
  { icon: "factory", stat: "50,000 SQFT", label: "Dedicated production floor with optimized material flow." },
  { icon: "precision_manufacturing", stat: "CNC Precision", label: "Automated drilling and cutting for 0.5mm tolerance." },
  { icon: "bolt", stat: "30,000 TPA", label: "Annual production capacity for large-scale infrastructure." },
  { icon: "verified_user", stat: "In-House Lab", label: "Chemical and mechanical testing facilities." },
];

// ─── Certifications ────────────────────────────────────────────────────────────

export interface Certification {
  icon: string;
  name: string;
  description: string;
}

export const certifications: Certification[] = [
  { icon: "verified", name: "ISO 9001:2015", description: "Quality Management Systems ensuring consistent production excellence across all fabrication lines." },
  { icon: "architecture", name: "ISO 3834", description: "Welding quality management for fusion welding of metallic materials — ensuring weld integrity." },
  { icon: "security", name: "ISO 45001", description: "Occupational Health and Safety management systems for a high-risk heavy industrial environment." },
];

// ─── Technical Specs Table ────────────────────────────────────────────────────

export interface TechSpec {
  machine: string;
  spec: string;
  application: string;
}

export const techSpecs: TechSpec[] = [
  { machine: "H-Beam Welding Line", spec: "Submerged Arc (SAW) / 1500mm depth", application: "Primary Structural Members" },
  { machine: "CNC Plasma Cutting", spec: "Hypertherm High Definition / 50mm Mild Steel", application: "Connection Plates & Complex Geometries" },
  { machine: "Plate Bending", spec: "300-Ton Hydraulic Press / 6m Width", application: "Cold Formed Channels & Custom Profiles" },
  { machine: "Purlin Line", spec: "Automatic C/Z Interchangeable / 3.0mm thickness", application: "Secondary Roof & Wall Framing" },
];

// ─── Services ─────────────────────────────────────────────────────────────────

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  icon: string;
  heroImage: string;
  excerpt: string;
  description: string;
  features: string[];
  applications: string[];
}

export const services: Service[] = [
  {
    slug: "peb",
    title: "Pre-Engineered Buildings",
    shortTitle: "PEB",
    icon: "warehouse",
    heroImage: "/images/peb_construction.png",
    excerpt: "Custom-designed pre-engineered steel structures for warehouses, factories, and commercial facilities.",
    description: "Shree Steel Processors delivers end-to-end PEB solutions — from design and detailing through fabrication, surface treatment, and erection. Our PEB structures are engineered for rapid deployment, cost efficiency, and long-term structural integrity. Using TEKLA and STAAD Pro, we optimize every member for weight and performance while meeting IS 800 and international building codes.",
    features: [
      "Clear spans up to 90 metres",
      "TEKLA & STAAD Pro integrated design",
      "Hot-rolled & cold-formed steel sections",
      "In-house shot blasting & painting",
      "Insulated wall & roof panel systems",
      "Mezzanine & multi-storey configurations",
    ],
    applications: [
      "Warehouses & Distribution Centers",
      "Manufacturing Plants",
      "Commercial Showrooms",
      "Cold Storage Facilities",
      "Aircraft Hangars",
    ],
  },
  {
    slug: "parking-structures",
    title: "Parking Structures",
    shortTitle: "Parking",
    icon: "local_parking",
    heroImage: "/images/commercial_center.png",
    excerpt: "Multi-level steel parking structures engineered for high vehicle density and rapid construction.",
    description: "Our steel-framed parking structures offer superior span-to-weight ratios compared to conventional RCC construction. Designed for multi-level configurations with integrated ramp systems, these structures maximize parking density while minimizing construction timelines. Each project is tailored to site constraints, traffic flow patterns, and local building codes.",
    features: [
      "Multi-level configurations (2–8 floors)",
      "Integrated ramp & access systems",
      "Corrosion-resistant coatings",
      "Seismic-compliant design",
      "Modular construction for rapid deployment",
      "LED lighting & ventilation integration",
    ],
    applications: [
      "Shopping Malls & Retail Centers",
      "Corporate Office Parks",
      "Hospitals & Medical Campuses",
      "Airport Terminal Parking",
      "Residential Complexes",
    ],
  },
  {
    slug: "material-handling",
    title: "Material Handling Equipment",
    shortTitle: "Material Handling",
    icon: "conveyor_belt",
    heroImage: "/images/crane_girder.png",
    excerpt: "Heavy-duty crane girders, conveyors, and material handling systems for industrial operations.",
    description: "We fabricate structural components for the full spectrum of material handling systems — from overhead crane girders and gantry structures to conveyor support frames and transfer points. Our fabrication meets stringent fatigue and load-cycle requirements, with welding procedures qualified to AWS D1.1 and IS 816 standards.",
    features: [
      "EOT crane girders up to 500T capacity",
      "Gantry & semi-gantry crane structures",
      "Conveyor galleries & transfer stations",
      "Bucket elevator casings",
      "AWS D1.1 qualified welding",
      "Ultrasonic & radiographic NDT testing",
    ],
    applications: [
      "Steel Plants & Foundries",
      "Cement & Mining Operations",
      "Port & Dock Facilities",
      "Power Plants",
      "Bulk Material Terminals",
    ],
  },
  {
    slug: "auto-components",
    title: "Automobile Components",
    shortTitle: "Auto",
    icon: "directions_car",
    heroImage: "/images/heavy_manufacturing.png",
    excerpt: "Precision-fabricated steel components for automobile and commercial vehicle manufacturers.",
    description: "Shree Steel Processors supplies fabricated structural components to leading automobile OEMs and Tier-1 suppliers. Our CNC-driven production lines ensure dimensional accuracy within ±0.5mm tolerance, while our quality management system delivers consistent batch-to-batch repeatability. From chassis members to body structural reinforcements, we support the entire vehicle architecture.",
    features: [
      "CNC laser & plasma cutting",
      "Robotic MIG/MAG welding cells",
      "±0.5mm dimensional tolerance",
      "PPAP & APQP documentation",
      "JIT & Kanban delivery systems",
      "Batch traceability & SPC monitoring",
    ],
    applications: [
      "Commercial Vehicle Chassis",
      "Bus Body Structures",
      "Tractor & Farm Equipment",
      "Two-Wheeler Sub-Assemblies",
      "EV Battery Enclosures",
    ],
  },
  {
    slug: "shipbuilding",
    title: "Shipbuilding Components",
    shortTitle: "Shipbuilding",
    icon: "sailing",
    heroImage: "/images/refinery_steel.png",
    excerpt: "Marine-grade steel fabrication for hulls, decks, and structural ship components.",
    description: "We specialize in fabricating structural steel components for the maritime and shipbuilding industry. Working with marine-grade steels (LR, ABS, DNV approved), our processes include heavy plate cutting, forming, and welding to classification society standards. Our in-house quality lab performs chemical analysis, mechanical testing, and NDT to ensure compliance with marine specifications.",
    features: [
      "Marine-grade steel (AH32, AH36, DH36)",
      "Classification society compliance (IRS, LR, DNV)",
      "Heavy plate processing up to 80mm",
      "Submerged arc & flux-cored welding",
      "Full NDT capability (UT, RT, MT, PT)",
      "Shot blasting to Sa 2.5 & marine coatings",
    ],
    applications: [
      "Bulk Carrier Hull Sections",
      "Naval Vessel Structures",
      "Offshore Platform Components",
      "Barge & Pontoon Fabrication",
      "Port & Harbor Infrastructure",
    ],
  },
  {
    slug: "solar-structures",
    title: "Solar Mounting Structures",
    shortTitle: "Solar",
    icon: "solar_power",
    heroImage: "/images/solar_mounting.png",
    excerpt: "Galvanized steel mounting structures for ground-mount, rooftop, and utility-scale solar installations.",
    description: "Shree Steel Processors manufactures high-volume solar mounting structures for ground-mount and rooftop PV installations. Our roll-formed and fabricated sections are hot-dip galvanized to IS 2629 / IS 4759 standards for long-term corrosion protection. We support projects from 1 MW to 500+ MW with dedicated production lines ensuring on-time delivery.",
    features: [
      "Fixed-tilt & seasonal-tilt configurations",
      "Hot-dip galvanizing (IS 2629 / IS 4759)",
      "Roll-formed & fabricated sections",
      "Wind speed compliant design (up to 200 km/h)",
      "Pre-assembled module clips & fasteners",
      "Capacity for 500+ MW annually",
    ],
    applications: [
      "Utility-Scale Solar Farms",
      "Rooftop Commercial PV",
      "Solar Carports & Canopies",
      "Floating Solar Structures",
      "Agri-Voltaic Installations",
    ],
  },
  {
    slug: "general-engineering",
    title: "General Engineering & Fabrication",
    shortTitle: "General Engg.",
    icon: "construction",
    heroImage: "/images/heavy_manufacturing.png",
    excerpt: "Custom steel fabrication for industrial structures, platforms, pipe racks, and equipment supports.",
    description: "Our general engineering division handles custom fabrication projects spanning industrial platforms, pipe racks, equipment foundations, structural steel for commercial buildings, and specialty one-off fabrication work. With our 50,000 sq ft facility and 30,000 TPA capacity, we take on projects of any complexity — from simple bracket fabrication to multi-hundred-tonne structural packages.",
    features: [
      "Structural steel packages up to 5,000 MT",
      "Pipe racks & cable tray supports",
      "Equipment skids & base frames",
      "Staircase, ladder & platform fabrication",
      "On-site erection support available",
      "3D modelling & shop drawing services",
    ],
    applications: [
      "Petrochemical & Refinery Plants",
      "Pharmaceutical Facilities",
      "Food Processing Plants",
      "Data Centers",
      "Institutional & Educational Buildings",
    ],
  },
];

// ─── Portfolio / Past Projects ─────────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  client: string;
  service: string;
  serviceSlug: string;
  location: string;
  tonnage: string;
  image: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: "project-01",
    title: "50,000 Sq Ft Logistics Warehouse",
    client: "Confidential — Logistics MNC",
    service: "Pre-Engineered Buildings",
    serviceSlug: "peb",
    location: "Chakan, Pune",
    tonnage: "850 MT",
    image: "/images/logistics_warehouse.png",
    description: "Clear-span warehouse with 12m eave height, integrated loading docks, and mezzanine office space. Completed in 14 weeks from design to handover.",
  },
  {
    id: "project-02",
    title: "100 MW Solar Mounting — Phase I",
    client: "Renewable Energy Developer",
    service: "Solar Mounting Structures",
    serviceSlug: "solar-structures",
    location: "Rajasthan",
    tonnage: "2,200 MT",
    image: "/images/solar_mounting.png",
    description: "Fixed-tilt ground-mount structures for a utility-scale solar park. Hot-dip galvanized to IS 4759 with 25-year design life.",
  },
  {
    id: "project-03",
    title: "EOT Crane Girders — 250T Capacity",
    client: "Steel Plant — Raipur",
    service: "Material Handling Equipment",
    serviceSlug: "material-handling",
    location: "Raipur, Chhattisgarh",
    tonnage: "320 MT",
    image: "/images/crane_girder.png",
    description: "Fabrication of double-box crane girders for a 250T EOT crane. Full NDT testing with radiographic and ultrasonic inspection.",
  },
  {
    id: "project-04",
    title: "Metro Coach Body Shells",
    client: "Tier-1 Railway Supplier",
    service: "Automobile Components",
    serviceSlug: "auto-components",
    location: "Chennai, Tamil Nadu",
    tonnage: "180 MT",
    image: "/images/metro_rail.png",
    description: "Precision-cut and welded body shell sub-assemblies for metro coaches. ±0.5mm tolerance with 100% dimensional inspection.",
  },
  {
    id: "project-05",
    title: "Refinery Pipe Rack Structures",
    client: "Petrochemical Complex",
    service: "General Engineering & Fabrication",
    serviceSlug: "general-engineering",
    location: "Jamnagar, Gujarat",
    tonnage: "1,100 MT",
    image: "/images/refinery_steel.png",
    description: "Multi-tier pipe rack structures with ASME-compliant connections. Fire-proofed with intumescent coatings to 2-hour fire rating.",
  },
  {
    id: "project-06",
    title: "Multi-Level Parking Structure",
    client: "Commercial Mall Developer",
    service: "Parking Structures",
    serviceSlug: "parking-structures",
    location: "Hyderabad, Telangana",
    tonnage: "650 MT",
    image: "/images/commercial_center.png",
    description: "4-level steel-framed parking structure with 800-car capacity. Integrated ramp system and corrosion-resistant DFT coatings.",
  },
];

// ─── Gallery Images ──────────────────────────────────────────────────────────

export interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

export const galleryImages: GalleryImage[] = [
  { src: "/images/peb_construction.png", alt: "PEB steel frame erection on site", category: "PEB" },
  { src: "/images/heavy_manufacturing.png", alt: "Heavy fabrication floor with CNC machines", category: "Facility" },
  { src: "/images/crane_girder.png", alt: "Crane girder fabrication in progress", category: "Material Handling" },
  { src: "/images/solar_mounting.png", alt: "Solar mounting structures ready for dispatch", category: "Solar" },
  { src: "/images/metro_rail.png", alt: "Metro coach components under fabrication", category: "Auto" },
  { src: "/images/shot_blasting.png", alt: "Automatic shot blasting line in operation", category: "Facility" },
  { src: "/images/industrial_coating.png", alt: "Industrial paint booth — epoxy coating application", category: "Facility" },
  { src: "/images/refinery_steel.png", alt: "Refinery pipe rack structures fabricated", category: "General Engineering" },
  { src: "/images/logistics_warehouse.png", alt: "Completed logistics warehouse — PEB structure", category: "PEB" },
  { src: "/images/aviation_hangar.png", alt: "Aircraft hangar with wide-span steel structure", category: "PEB" },
  { src: "/images/cold_storage.png", alt: "Cold storage facility with insulated panels", category: "PEB" },
  { src: "/images/commercial_center.png", alt: "Commercial complex with steel parking structure", category: "Parking" },
  { src: "/images/sports_arena.png", alt: "Indoor sports arena steel framework", category: "PEB" },
  { src: "/images/utilities_infrastructure.png", alt: "Utility substation with steel enclosure", category: "General Engineering" },
  { src: "/images/agricultural_storage.png", alt: "Agricultural storage facility", category: "PEB" },
];

// ─── Group of Companies ──────────────────────────────────────────────────────

export interface GroupCompany {
  name: string;
  description: string;
  icon: string;
  focus: string;
}

export const groupCompanies: GroupCompany[] = [
  {
    name: "Shree Steel Processors",
    description: "Flagship entity — precision steel fabrication, PEB manufacturing, and structural steel solutions for industrial and infrastructure projects.",
    icon: "precision_manufacturing",
    focus: "Steel Fabrication & PEB",
  },
  {
    name: "Shree Coating Technologies",
    description: "Specialized surface treatment — hot-dip galvanizing, powder coating, and industrial painting with automated lines.",
    icon: "format_paint",
    focus: "Surface Treatment & Coatings",
  },
  {
    name: "Shree Infra Projects",
    description: "Turnkey construction and project management for industrial infrastructure — from civil works to steel erection.",
    icon: "apartment",
    focus: "EPC & Construction",
  },
];

// ─── About Page Data ─────────────────────────────────────────────────────────

export const aboutData = {
  vision: "To be a globally recognized leader in precision steel fabrication, driving innovation in pre-engineered building solutions and industrial steel structures across India and beyond.",
  mission: "To deliver engineered steel solutions that exceed client expectations in quality, safety, and delivery — powered by cutting-edge technology, skilled craftsmanship, and an unwavering commitment to excellence.",
  values: [
    { icon: "verified", title: "Quality First", description: "ISO 9001:2015 certified processes with in-house quality lab ensuring every component meets specification." },
    { icon: "schedule", title: "On-Time Delivery", description: "Project planning and production scheduling designed to meet the most demanding timelines." },
    { icon: "shield", title: "Safety Always", description: "ISO 45001 compliant OHS management — zero-incident safety culture across all operations." },
    { icon: "eco", title: "Sustainable Practices", description: "Material optimization, waste reduction, and responsible sourcing across our supply chain." },
    { icon: "handshake", title: "Client Partnership", description: "Long-term relationships built on transparency, technical expertise, and reliable execution." },
    { icon: "lightbulb", title: "Innovation", description: "Continuous investment in technology, automation, and process improvement." },
  ],
  milestones: [
    { year: "2005", event: "Company founded in Pune — general fabrication operations begin." },
    { year: "2010", event: "Expanded to 25,000 sq ft facility with CNC cutting and welding capabilities." },
    { year: "2014", event: "ISO 9001:2015 certification achieved. First PEB project completed." },
    { year: "2017", event: "Moved to 50,000 sq ft MIDC facility. Automatic shot blasting line installed." },
    { year: "2019", event: "Crossed 10,000 MT annual production. Solar mounting division launched." },
    { year: "2022", event: "ISO 45001 certification. Auto component division established." },
    { year: "2024", event: "Reached 30,000 TPA capacity. Shipbuilding component capabilities added." },
  ],
  facilities: [
    { icon: "factory", stat: "50,000 Sq Ft", label: "Production Facility" },
    { icon: "bolt", stat: "30,000 TPA", label: "Annual Capacity" },
    { icon: "precision_manufacturing", stat: "CNC Lines", label: "Automated Cutting & Drilling" },
    { icon: "science", stat: "In-House Lab", label: "Quality Testing Facility" },
    { icon: "local_shipping", stat: "Fleet Ready", label: "Dispatch & Logistics" },
    { icon: "groups", stat: "200+", label: "Skilled Workforce" },
  ],
  technologies: [
    "TEKLA Structures — 3D Modelling & Detailing",
    "STAAD Pro — Structural Analysis & Design",
    "CNC Plasma & Oxy-Fuel Cutting (Hypertherm)",
    "Submerged Arc Welding (SAW) Lines",
    "Robotic MIG/MAG Welding Cells",
    "Automatic Shot Blasting (SA 2.5)",
    "Airless Spray Painting Systems",
    "Ultrasonic, Radiographic & Magnetic Particle NDT",
  ],
};
