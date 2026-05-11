import type { Person, Plant, Post, Solution } from "@/types/content";

export const stats = [
  { label: "Ethanol capacity", value: 120, suffix: " KLPD" },
  { label: "Agricultural partners", value: 18000, suffix: "+" },
  { label: "Potential annual CO2e avoidance", value: 42000, suffix: " t" },
  { label: "Green growth roadmap", value: 2030, suffix: "" }
];

export const heroSlides = [
  {
    title: "Powering India's Sustainable Energy Revolution",
    kicker: "CAPL - Cuttack Agrivet Private Limited",
    copy: "A premium ethanol and green energy enterprise converting agricultural potential into renewable fuel, industrial reliability, and measurable climate progress.",
    image: {
      src: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=2200&q=85",
      alt: "Sustainable industrial ethanol facility"
    }
  },
  {
    title: "From Field to Fuel with Responsible Bioenergy",
    kicker: "Renewable products from biomass",
    copy: "CAPL links farmers, process engineering, and circular production to advance India's biofuel and sustainable mobility future.",
    image: {
      src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=85",
      alt: "Agricultural fields at sunrise"
    }
  }
];

export const ecosystem = [
  {
    title: "Agricultural Origin",
    copy: "Responsible feedstock programs create a stronger bridge between farmers, residue value, and clean energy demand."
  },
  {
    title: "Precision Fermentation",
    copy: "Controlled processing, quality labs, and traceability turn agricultural inputs into dependable ethanol."
  },
  {
    title: "Green Distribution",
    copy: "Structured storage and dispatch systems support industrial buyers, fuel blending, and lower-carbon supply chains."
  },
  {
    title: "Circular Impact",
    copy: "Water stewardship, recovery thinking, green belts, and ESG reporting keep progress measurable."
  }
];

export const esgPillars = [
  ["Climate", "Carbon reduction pathways, cleaner process energy, and renewable fuel contribution."],
  ["Water", "Stewardship-led operations with reuse, monitoring, and responsible treatment discipline."],
  ["Community", "Agricultural partnerships, rural value creation, safety culture, and CSR programs."],
  ["Governance", "Compliance maturity, transparent reporting, quality systems, and accountable leadership."]
];

export const solutions: Solution[] = [
  {
    slug: "ethanol-manufacturing",
    title: "Ethanol Manufacturing",
    summary: "High-quality ethanol production backed by process discipline, safety systems, and reliable dispatch.",
    icon: "Factory",
    image: { src: "https://images.unsplash.com/photo-1581093458791-9f3c3900df7b?auto=format&fit=crop&w=1200&q=80", alt: "Industrial ethanol manufacturing" },
    content: ["CAPL produces ethanol for fuel blending and industrial use through a clean, controlled, and compliance-led manufacturing framework.", "The operation is designed around quality assurance, traceability, energy efficiency, and responsible feedstock utilization."],
    process: ["Feedstock planning", "Fermentation and distillation", "Quality testing", "Storage and dispatch"],
    benefits: ["Consistent product quality", "Lower lifecycle emissions", "Reliable industrial supply", "Compliance-first operations"],
    seo: { metaTitle: "Ethanol Manufacturing", metaDescription: "CAPL ethanol manufacturing solutions for fuel and industrial supply." }
  },
  {
    slug: "biofuel-solutions",
    title: "Biofuel Solutions",
    summary: "Biofuel programs that support cleaner mobility, energy security, and rural value creation.",
    icon: "Leaf",
    image: { src: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=1200&q=80", alt: "Renewable energy landscape" },
    content: ["Our biofuel solutions help industries and institutions transition to lower-carbon energy inputs.", "CAPL brings manufacturing reliability and sustainability storytelling into one operating platform."],
    process: ["Demand mapping", "Sustainable sourcing", "Production allocation", "Performance reporting"],
    benefits: ["Renewable fuel pathway", "Energy resilience", "Rural ecosystem support", "ESG alignment"],
    seo: { metaTitle: "Biofuel Solutions", metaDescription: "Biofuel innovation and sustainable renewable fuel solutions by CAPL." }
  },
  {
    slug: "green-energy",
    title: "Green Energy",
    summary: "Integrated clean energy thinking across production, utilities, emissions, and resource use.",
    icon: "Zap",
    image: { src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80", alt: "Solar panels for green energy" },
    content: ["CAPL treats energy efficiency as an operating discipline, not a campaign.", "Resource optimization, recovery systems, and cleaner inputs guide continuous improvement."],
    process: ["Energy audit", "Efficiency roadmap", "Implementation", "Impact review"],
    benefits: ["Reduced operating footprint", "Improved resource productivity", "Cleaner manufacturing identity", "Long-term resilience"],
    seo: { metaTitle: "Green Energy Solutions", metaDescription: "Clean energy initiatives for premium sustainable manufacturing." }
  },
  {
    slug: "agricultural-integration",
    title: "Agricultural Integration",
    summary: "Farmer-connected feedstock programs that convert agricultural strength into energy opportunity.",
    icon: "Wheat",
    image: { src: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1200&q=80", alt: "Farmers and agriculture supply chain" },
    content: ["The company works toward stronger agricultural linkages, transparent procurement, and better value pathways for rural communities.", "Agricultural integration is central to CAPL's sustainable growth model."],
    process: ["Farmer outreach", "Feedstock aggregation", "Quality checks", "Value realization"],
    benefits: ["Rural income support", "Supply chain visibility", "Local ecosystem development", "Responsible sourcing"],
    seo: { metaTitle: "Agricultural Integration", metaDescription: "Agriculture-linked ethanol production and farmer empowerment by CAPL." }
  },
  {
    slug: "industrial-supply",
    title: "Industrial Supply",
    summary: "Dependable ethanol supply programs for commercial and institutional customers.",
    icon: "Truck",
    image: { src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80", alt: "Industrial logistics and supply" },
    content: ["CAPL supports structured offtake, storage, and dispatch requirements with a customer-first operating approach.", "Quality documentation and dependable communication help buyers plan with confidence."],
    process: ["Requirement planning", "Contracting", "Quality release", "Dispatch coordination"],
    benefits: ["Responsive supply", "Batch traceability", "Industrial-grade documentation", "Customer confidence"],
    seo: { metaTitle: "Industrial Ethanol Supply", metaDescription: "Reliable industrial ethanol supply and dispatch from CAPL." }
  },
  {
    slug: "sustainable-production",
    title: "Sustainable Production",
    summary: "Manufacturing practices shaped by water stewardship, waste reduction, and environmental compliance.",
    icon: "Recycle",
    image: { src: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1200&q=80", alt: "Sustainable industrial production" },
    content: ["Sustainable production at CAPL means operational excellence with environmental accountability.", "From process recovery to compliance systems, each improvement strengthens the green manufacturing platform."],
    process: ["Baseline footprint", "Process optimization", "Waste valorization", "Compliance review"],
    benefits: ["Lower resource intensity", "Better environmental outcomes", "Regulatory confidence", "Premium corporate positioning"],
    seo: { metaTitle: "Sustainable Production", metaDescription: "Sustainable production practices in ethanol and green manufacturing." }
  }
];

export const plants: Plant[] = [
  {
    slug: "cuttack-green-ethanol-plant",
    name: "Cuttack Green Ethanol Plant",
    location: "Cuttack, Odisha",
    capacity: "120 KLPD",
    image: { src: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80", alt: "Ethanol manufacturing plant" },
    specs: ["Automated process monitoring", "Quality control laboratory", "Bulk storage and dispatch bay", "Water and energy efficiency systems"],
    sustainability: ["Effluent management program", "Energy recovery planning", "Green belt development", "Responsible feedstock use"],
    gallery: [
      { src: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=900&q=80", alt: "Industrial equipment" },
      { src: "https://images.unsplash.com/photo-1487875961445-47a00398c267?auto=format&fit=crop&w=900&q=80", alt: "Green industrial site" },
      { src: "https://images.unsplash.com/photo-1581092335397-9fa341108e1e?auto=format&fit=crop&w=900&q=80", alt: "Plant engineering" }
    ]
  }
];

export const team: Person[] = [
  {
    name: "Managing Director",
    designation: "Strategic Leadership",
    bio: "Leads CAPL's long-term vision for sustainable ethanol, responsible manufacturing, and farmer-connected growth.",
    photo: { src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80", alt: "Corporate leader portrait" },
    linkedin: "https://www.linkedin.com"
  },
  {
    name: "Director - Operations",
    designation: "Manufacturing Excellence",
    bio: "Guides process reliability, quality systems, plant performance, and continuous improvement.",
    photo: { src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80", alt: "Operations director portrait" },
    linkedin: "https://www.linkedin.com"
  },
  {
    name: "Head - Sustainability",
    designation: "ESG and Compliance",
    bio: "Builds programs for environmental responsibility, compliance assurance, and measurable ESG outcomes.",
    photo: { src: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80", alt: "Sustainability head portrait" },
    linkedin: "https://www.linkedin.com"
  }
];

export const blogs: Post[] = [
  {
    slug: "ethanol-blending-cleaner-mobility",
    title: "How Ethanol Blending Supports Cleaner Mobility",
    shortDescription: "A practical look at ethanol's role in India's transition toward lower-carbon transportation.",
    category: "Biofuel",
    tags: ["Ethanol", "Mobility", "Sustainability"],
    hero: { src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80", alt: "Clean energy infrastructure" },
    author: "CAPL Editorial Team",
    publishedAt: "2026-04-20",
    content: ["Ethanol blending can reduce dependence on fossil fuel imports while creating a stronger market for agricultural value chains.", "For manufacturers, the opportunity is both technical and social: produce consistently, source responsibly, and report impact transparently."],
    seo: { metaTitle: "Ethanol Blending and Cleaner Mobility", metaDescription: "Learn how ethanol blending supports cleaner mobility and sustainable growth." }
  },
  {
    slug: "green-manufacturing-metrics-that-matter",
    title: "Green Manufacturing Metrics That Matter",
    shortDescription: "The operating indicators that help industrial companies prove sustainability with credibility.",
    category: "Sustainability",
    tags: ["ESG", "Manufacturing", "Carbon"],
    hero: { src: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80", alt: "Sustainable industrial architecture" },
    author: "CAPL Sustainability Desk",
    publishedAt: "2026-03-12",
    content: ["Premium sustainability communication starts with dependable measurement.", "Resource intensity, emissions reduction, water stewardship, safety, and compliance maturity form the foundation of trustworthy reporting."],
    seo: { metaTitle: "Green Manufacturing Metrics", metaDescription: "Key metrics for green manufacturing and corporate sustainability." }
  }
];

export const articles: Post[] = [
  {
    slug: "india-ethanol-market-outlook",
    title: "India Ethanol Market Outlook",
    shortDescription: "Why ethanol remains central to energy security, rural value creation, and industrial decarbonization.",
    category: "Ethanol Market",
    tags: ["Market", "Policy", "Energy"],
    hero: { src: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80", alt: "Renewable energy field" },
    author: "CAPL Knowledge Team",
    publishedAt: "2026-02-18",
    content: ["India's ethanol economy is shaped by policy ambition, rising fuel demand, and the need to create stronger rural industrial linkages.", "Companies with reliable manufacturing and compliance-led systems are positioned to play a meaningful role."],
    seo: { metaTitle: "India Ethanol Market Outlook", metaDescription: "Corporate insight on India's ethanol market and renewable fuel future." }
  }
];

export const certifications = ["ISO-aligned quality systems", "Environmental compliance", "Fire and safety readiness", "Statutory manufacturing approvals"];
