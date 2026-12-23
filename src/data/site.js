import {
  Ship,
  Fuel,
  PackageSearch,
  Truck,
  DraftingCompass,
  Wrench,
  ShieldCheck,
  BadgeCheck,
  HardHat,
  Briefcase,
  HeartHandshake,
  Leaf,
  TrendingUp,
  Hammer,
  Gauge,
} from 'lucide-react'

export const company = {
  name: 'JOYSCLE SERVICES NIGERIA LIMITED',
  shortName: 'Joyscle',
  tagline: 'Reliable technical, engineering, procurement, marine, logistics and construction services.',
  rc: 'RC 915908',
  established: '2010',
  incorporated: '10 October 2010',
  address: {
    lines: ["179, Jakpa Road, Near Master's Place Church,", 'By Ken Plaza, Effurun, Warri,', 'Delta State, Nigeria.'],
    full: "179, Jakpa Road, Near Master's Place Church, By Ken Plaza, Effurun, Warri, Delta State, Nigeria.",
  },
  email: 'info@joyscle.com',
  phones: [
    { display: '0806 473 1996', raw: '+2348064731996' },
    { display: '0901 487 0919', raw: '+2349014870919' },
    { display: '0707 441 1148', raw: '+2347074411148' },
  ],
  mapQuery: '179 Jakpa Road, Effurun, Warri, Delta State, Nigeria',
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Contact', to: '/contact' },
]

export const slides = [
  {
    id: 'marine',
    eyebrow: 'Marine Services',
    titleTop: 'Marine support that keeps',
    titleAccent: 'operations moving.',
    description:
      'Sourcing, equipment, technical support and contracting for marine activities — delivered with reliability, precision and a focus on client requirements.',
    primaryCta: { label: 'Explore Marine Services', to: '/services#marine-services' },
    secondaryCta: { label: 'Contact Us', to: '/contact' },
    image: '/images/hero-marine.webp',
    imageAlt: 'Aerial view of an offshore supply vessel at sea',
  },
  {
    id: 'energy',
    eyebrow: 'Oil & Gas Support',
    titleTop: 'Safe, compliant support for',
    titleAccent: 'energy operations.',
    description:
      'Oilfield maintenance, petroleum products, instrumentation and manpower support — carried out in line with regulatory, contractual and HSE requirements.',
    primaryCta: { label: 'Explore Oil & Gas Services', to: '/services#oil-and-gas-services' },
    secondaryCta: { label: 'Contact Us', to: '/contact' },
    image: '/images/hero-oil-gas.webp',
    imageAlt: 'Oil and gas processing facility with processing towers and pipelines',
  },
  {
    id: 'engineering',
    eyebrow: 'Engineering & Construction',
    titleTop: 'Technical expertise built on',
    titleAccent: 'quality workmanship.',
    description:
      'Civil, mechanical, electrical and instrumentation services supported by effective project planning, competent supervision and adherence to approved specifications.',
    primaryCta: { label: 'Explore Engineering Services', to: '/services#engineering-and-construction' },
    secondaryCta: { label: 'Contact Us', to: '/contact' },
    image: '/images/hero-construction.webp',
    imageAlt: 'Tower crane at a construction site',
  },
  {
    id: 'logistics',
    eyebrow: 'Haulage & Logistics',
    titleTop: 'Moving cargo with',
    titleAccent: 'precision and care.',
    description:
      'Cargo transportation, fleet and freight management, and coordinated logistics — planned around your delivery schedules, safety and regulatory requirements.',
    primaryCta: { label: 'Explore Logistics Services', to: '/services#haulage-and-logistics' },
    secondaryCta: { label: 'Contact Us', to: '/contact' },
    image: '/images/hero-logistics.webp',
    imageAlt: 'Heavy haulage truck transporting equipment on a highway',
  },
]

export const stats = [
  { value: '2010', label: 'Established since', sub: 'Incorporated 10 October 2010' },
  { value: 'RC 915908', label: 'CAC Registration', sub: 'Corporate Affairs Commission, Abuja' },
  { value: 6, label: 'Service Divisions', sub: 'Marine to technical support' },
  { value: 7, label: 'Core Values', sub: 'Integrity to continuous improvement' },
]

export const services = [
  {
    slug: 'marine-services',
    number: '01',
    title: 'Marine Services',
    icon: Ship,
    image: '/images/marine_services.webp',
    imageAlt: 'Tugboat pulling a barge on open water',
    short: 'Materials, equipment, technical and contracting support for marine operations.',
    intro:
      'JOYSCLE provides and coordinates marine-related operations and support services — sourcing materials, equipment and technical support for marine activities across the value chain.',
    items: [
      'Supply of industrial materials and tools',
      'Marine and diving equipment',
      'Pipeline equipment and related support materials',
      'Tugboats and barges',
      'Marine transportation and support services',
      'Material and product handling equipment',
      'Engineering support services',
      'Installation services and marine contracting',
      'Transportation, supply and disposal services',
      'Decommissioning and abandonment support services',
    ],
    note: 'Service delivery is aligned with the technical, operational and contractual requirements of each project.',
  },
  {
    slug: 'oil-and-gas-services',
    number: '02',
    title: 'Oil & Gas Services',
    icon: Fuel,
    image: '/images/oilrig.webp',
    imageAlt: 'Offshore oil and gas platform at sea',
    short: 'Compliant oilfield maintenance, products and technical support.',
    intro:
      'We support activities associated with the oil and gas industry with a strong emphasis on compliance, operational safety, technical competence and effective coordination.',
    items: [
      'General oilfield maintenance support',
      'Supply of petroleum products and diesel',
      'Transportation of bulk liquids',
      'Transportation and handling of hazardous chemicals',
      'Procurement and supply of oilfield materials',
      'Provision of industrial tools and equipment',
      'Mechanical, electrical and instrumentation support',
      'Pipeline-related support services',
      'Manpower and operational support',
    ],
    note: 'All activities are carried out in accordance with applicable laws, regulatory requirements, contractual specifications and relevant health, safety and environmental procedures.',
  },
  {
    slug: 'procurement-and-general-supplies',
    number: '03',
    title: 'Procurement & General Supplies',
    icon: PackageSearch,
    image: '/images/procurement-supplies.webp',
    imageAlt: 'Workers handling boxed goods during loading',
    short: 'Reliable sourcing, negotiation and supply of industrial materials and equipment.',
    intro:
      'Our procurement approach involves identifying suitable suppliers, sourcing required materials, negotiating commercial terms and coordinating the purchase and delivery of goods in accordance with client specifications.',
    process: [
      {
        title: 'Supplier Sourcing',
        text: 'Identifying suitable and reliable suppliers and vendors based on product specifications, availability, quality and commercial considerations.',
      },
      {
        title: 'Negotiation',
        text: 'Engaging suppliers to obtain competitive prices, suitable delivery timelines and favourable contractual terms.',
      },
      {
        title: 'Purchasing & Supply',
        text: 'Coordinating procurement and supply of required materials, tools, equipment and other products in specified quantities and quality.',
      },
      {
        title: 'Supplier Relationship Management',
        text: 'Developing professional relationships with suppliers to support dependable sourcing and continuity of supply.',
      },
      {
        title: 'Procurement Risk Management',
        text: 'Identifying potential supply-chain challenges, monitoring supplier performance and ensuring relevant legal and regulatory requirements are considered.',
      },
    ],
    tagsTitle: 'Areas of supply',
    tags: [
      'Industrial materials',
      'Engineering tools',
      'Safety equipment',
      'Personal protective equipment (PPE)',
      'Marine supplies',
      'General goods',
    ],
  },
  {
    slug: 'haulage-and-logistics',
    number: '04',
    title: 'Haulage & Logistics',
    icon: Truck,
    image: '/images/logistics-fleet.webp',
    imageAlt: 'Fleet of logistics tank container trucks parked in a yard',
    short: 'Coordinated cargo movement, fleet and freight management.',
    intro:
      'We support the movement and handling of cargo, materials and goods through effective planning, coordination, attention to delivery schedules and appropriate safety measures.',
    items: [
      'Cargo transportation',
      'Fleet management',
      'Freight management',
      'Container transportation and management',
      'Transportation and delivery of materials',
      'Logistics coordination',
    ],
    note: 'Transportation of petroleum products, hazardous chemicals or other regulated materials is carried out in compliance with applicable transportation, environmental and safety requirements.',
  },
  {
    slug: 'engineering-and-construction',
    number: '05',
    title: 'Engineering & Construction',
    icon: DraftingCompass,
    image: '/images/construction.webp',
    imageAlt: 'Construction workers and steel reinforcement on a building site',
    short: 'Civil, mechanical, electrical and instrumentation works with dependable project support.',
    intro:
      'Our construction, engineering and technical services span civil works through to instrumentation, installation and maintenance support — grounded in effective project planning, competent supervision and adherence to approved specifications.',
    items: [
      'Civil engineering and construction works',
      'Pipeline construction support',
      'Mechanical services',
      'Electrical services',
      'Instrumentation services',
      'Installation and maintenance support',
      'General contracting',
      'Engineering support services',
      'Project manpower and technical support',
    ],
    note: 'We recognise the importance of effective project planning, competent supervision, quality materials and adherence to approved specifications.',
  },
  {
    slug: 'equipment-and-technical-support',
    number: '06',
    title: 'Equipment & Technical Support',
    icon: Wrench,
    image: '/images/buggy.webp',
    imageAlt: 'Tracked excavator ready for earthworks',
    short: 'Leasing and technical support for marine, earthmoving and heavy-duty equipment.',
    intro:
      "We identify and coordinate equipment leasing and technical support services associated with project execution. Equipment availability and suitability are assessed in line with each contract's specific requirements.",
    items: [
      'Equipment leasing',
      'Marine equipment',
      'Earthmoving equipment',
      'Heavy-duty equipment',
      'Material-handling equipment',
      'Engineering and technical support services',
    ],
    note: 'Where equipment is sourced through leasing arrangements, suppliers or approved business partners, the relevant arrangements are established before mobilisation.',
  },
]

export const coreValues = [
  {
    title: 'Integrity',
    description: 'Maintaining honesty, transparency and accountability in all business dealings.',
    icon: ShieldCheck,
  },
  {
    title: 'Quality',
    description: 'Delivering services and products in accordance with agreed specifications and required standards.',
    icon: BadgeCheck,
  },
  {
    title: 'Safety',
    description: 'Protecting the health and safety of employees, clients, contractors and other persons affected by our operations.',
    icon: HardHat,
  },
  {
    title: 'Professionalism',
    description: 'Conducting business with discipline, competence, respect and responsibility.',
    icon: Briefcase,
  },
  {
    title: 'Customer Commitment',
    description: 'Understanding client requirements and working towards satisfactory service delivery.',
    icon: HeartHandshake,
  },
  {
    title: 'Environmental Responsibility',
    description: 'Promoting responsible practices that minimise environmental harm.',
    icon: Leaf,
  },
  {
    title: 'Continuous Improvement',
    description: 'Developing people, processes and operational capacity to improve business performance.',
    icon: TrendingUp,
  },
]

export const vision =
  'To build a reputable and dependable Nigerian service company recognised for quality service delivery, operational efficiency, professionalism and responsible business practices across the industries in which it operates.'

export const mission =
  'To provide reliable, cost-effective and quality-driven technical, engineering, procurement, marine, logistics and construction services through competent personnel, effective project management and a strong commitment to health, safety and environmental protection.'

export const qualitySteps = [
  {
    title: 'Understand requirements',
    text: 'Clearly understanding client requirements, contractual obligations and agreed specifications from the outset.',
  },
  {
    title: 'Material conformance',
    text: 'Ensuring supplied materials meet agreed specifications and applicable quality standards.',
  },
  {
    title: 'Competent delivery',
    text: 'Using suitable equipment and competent personnel throughout project execution.',
  },
  {
    title: 'Monitoring',
    text: 'Monitoring work activities and service delivery to keep performance on track.',
  },
  {
    title: 'Non-conformity control',
    text: 'Identifying and addressing defects or non-conformities promptly and effectively.',
  },
  {
    title: 'Documentation',
    text: 'Maintaining clear project documentation to support accountability and traceability.',
  },
  {
    title: 'Review & corrective action',
    text: 'Reviewing performance and implementing corrective measures where necessary.',
  },
]

export const commitmentPillars = [
  {
    title: 'Health & Safety',
    text: 'Protecting the health and safety of employees, clients, contractors and others affected by our operations.',
  },
  {
    title: 'Environmental Protection',
    text: 'Promoting responsible practices that minimise environmental harm across all areas of operation.',
  },
  {
    title: 'Quality & Workmanship',
    text: 'Delivering services in accordance with agreed specifications, contractual requirements and applicable standards.',
  },
  {
    title: 'People & Communities',
    text: 'Developing our workforce and maintaining positive relationships with clients, partners and host communities.',
  },
]

export const equipmentCategories = [
  { name: 'Earthmoving & Haulage', icon: Truck },
  { name: 'Concrete & Piling', icon: Hammer },
  { name: 'Pumps & Compressors', icon: Gauge },
  { name: 'Workshop & Survey', icon: Wrench },
]

export const equipment = [
  {
    name: 'Excavator',
    category: 'Earthmoving & Haulage',
    image: '/images/buggy.webp',
    imageAlt: 'Tracked excavator on site',
    featured: true,
    description: 'Heavy-duty earthmoving equipment for excavation and site preparation.',
  },
  {
    name: 'Bulldozer',
    category: 'Earthmoving & Haulage',
    image: '/images/equipment-bulldozer.webp',
    imageAlt: 'Bulldozer on an earthworks site',
    featured: true,
    description: 'Heavy-duty equipment for clearing, grading and earthworks.',
  },
  {
    name: 'Tipper',
    category: 'Earthmoving & Haulage',
    image: '/images/equipment-tipper.webp',
    imageAlt: 'Dump truck for hauling materials',
    featured: true,
    description: 'Haulage support for aggregates, materials and site spoil.',
  },
  {
    name: 'Concrete Mixer',
    category: 'Concrete & Piling',
    image: '/images/concrete_mixer.webp',
    imageAlt: 'Concrete mixer truck on site',
    featured: true,
    description: 'Concrete works equipment supporting civil engineering and construction activities.',
  },
  {
    name: 'Dewatering Pump',
    category: 'Pumps & Compressors',
    image: '/images/equipment-pump.webp',
    imageAlt: 'Submersible dewatering pumps',
    featured: true,
    description: 'Pumping equipment for site dewatering and water management.',
  },
  {
    name: 'Welding Machine',
    category: 'Workshop & Survey',
    image: '/images/welding.webp',
    imageAlt: 'Welder carrying out fabrication work',
    featured: true,
    description: 'Workshop and fabrication support for mechanical and engineering works.',
  },
  { name: 'Tractor', category: 'Earthmoving & Haulage' },
  { name: 'Concrete Dumpers', category: 'Earthmoving & Haulage' },
  { name: 'Hilux Pick-up', category: 'Earthmoving & Haulage' },
  { name: 'Lower Bed Trailer', category: 'Earthmoving & Haulage' },
  { name: 'Concrete Poker Vibrator', category: 'Concrete & Piling' },
  { name: 'Piling Leader', category: 'Concrete & Piling' },
  { name: 'Piling Hammer', category: 'Concrete & Piling' },
  { name: 'High Pressure Pumps', category: 'Pumps & Compressors' },
  { name: 'Compressors', category: 'Pumps & Compressors' },
  { name: 'Complete Survey Instrument', category: 'Workshop & Survey' },
  { name: 'Long Distance Radios', category: 'Workshop & Survey' },
]
