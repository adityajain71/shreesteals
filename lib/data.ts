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
    title: "Aviation & Hangers",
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
  { icon: "architecture", name: "ASME Section VIII", description: "Accredited for the design, fabrication, and inspection of specialized pressure components and structures." },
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
