export interface PortfolioProject {
  slug: string;
  index: string;
  title: string;
  location: string;
  category: string;
  filterGroup: "Business & Corporate" | "Services" | "Events & Non-Profit";
  image: string;
  liveUrl: string;
  timeline: string;
  techStack: string[];
  servicesUsed: { label: string; href: string }[];
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  results: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "harsha-worldwide-movers",
    index: "01",
    title: "Harsha Worldwide Movers",
    location: "Visakhapatnam",
    category: "Corporate & Logistics Website",
    filterGroup: "Business & Corporate",
    image: "/images/portfolio/hmw.jpeg",
    liveUrl: "https://harshaworldwidemovers.com/",
    timeline: "2 Weeks",
    techStack: ["Responsive UI", "PHP / HTML5", "WhatsApp Funnel", "Local SEO"],
    servicesUsed: [
      { label: "Website Design", href: "/services/website-design" },
      { label: "Website Development", href: "/services/website-development" },
      { label: "SEO Services", href: "/services/seo-services" },
    ],
    summary:
      "A high-trust corporate relocation and moving services platform designed for domestic, corporate, and international logistics enquiries from Visakhapatnam.",
    challenge:
      "Needed a crisp, authoritative online storefront that conveys reliability for office and household relocations while making phone and WhatsApp quote requests instant on mobile.",
    solution:
      "Designed a clean, responsive service portal showcasing relocation categories, city reach, gallery visuals, and prominent instant enquiry & call triggers.",
    deliverables: [
      "Custom Responsive Website",
      "Service Category Architecture",
      "WhatsApp & Call Enquiry Funnel",
      "On-Page Local SEO Setup",
    ],
    results: [
      "Streamlined instant quote enquiries across Visakhapatnam",
      "Mobile-first speed & clear corporate service presentation",
    ],
  },
  {
    slug: "purpose-pest-control",
    index: "02",
    title: "Purpose Pest Control",
    location: "Kadapa",
    category: "Local Services & Lead Generation",
    filterGroup: "Services",
    image: "/images/portfolio/purpose.jpeg",
    liveUrl: "https://purposepestcontrol.in/",
    timeline: "10 Days",
    techStack: ["Mobile-First Grid", "Service Area SEO", "Lead Capture", "Performance Tuning"],
    servicesUsed: [
      { label: "Website Design", href: "/services/website-design" },
      { label: "SEO Services", href: "/services/seo-services" },
      { label: "Google Ads", href: "/services/google-ads" },
    ],
    summary:
      "A conversion-focused local service website engineered for residential and commercial pest management leads in Kadapa and surrounding districts.",
    challenge:
      "Homeowners and property managers needed immediate clarity on eco-friendly pest treatment options, service coverage areas, and one-tap booking.",
    solution:
      "Built a bold, scannable service showcase with clear eco-safe positioning, dedicated service area sections, and prominent direct booking CTAs.",
    deliverables: [
      "Responsive Service Website",
      "Service Area SEO Structure",
      "Direct Booking & Call Integration",
      "Mobile Speed Optimization",
    ],
    results: [
      "Higher local search visibility in Kadapa region",
      "Frictionless 1-tap phone and WhatsApp booking flow",
    ],
  },
  {
    slug: "santhu-flower-decoration",
    index: "03",
    title: "Santhu Flower Decoration & Events",
    location: "East Godavari",
    category: "Events & Wedding Portfolio",
    filterGroup: "Events & Non-Profit",
    image: "/images/portfolio/santhuflower.jpeg",
    liveUrl: "https://santhuflowerdecoration.com/",
    timeline: "2 Weeks",
    techStack: ["Visual Gallery UI", "Responsive Grid", "WhatsApp Booking", "Brand Styling"],
    servicesUsed: [
      { label: "Website Design", href: "/services/website-design" },
      { label: "Graphic Design", href: "/services/graphic-design" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
    ],
    summary:
      "An expressive visual event and wedding decoration showcase highlighting bespoke floral mandaps, stage styling, and celebration gallery portfolios.",
    challenge:
      "Families planning weddings and events needed to browse rich visual decoration work effortlessly on mobile and enquire immediately for event dates.",
    solution:
      "Created an atmospheric visual showcase featuring curated wedding galleries, event categories, and fast WhatsApp & enquiry routing.",
    deliverables: [
      "Visual Event Showcase Website",
      "Curated Photo Gallery Grid",
      "Mobile-Responsive Event Enquiry",
      "Brand Typography & UI Styling",
    ],
    results: [
      "Elevated brand credibility for premium wedding bookings",
      "Effortless mobile gallery browsing across East Godavari",
    ],
  },
  {
    slug: "alphaa-industrial-corporation",
    index: "04",
    title: "Alphaa Industrial Corporation",
    location: "Visakhapatnam",
    category: "Industrial & Safety Equipment",
    filterGroup: "Business & Corporate",
    image: "/images/portfolio/alpha.jpeg",
    liveUrl: "https://alphaaind.com/",
    timeline: "3 Weeks",
    techStack: ["B2B Catalog UI", "Product Taxonomy", "Quote Funnel", "Responsive CSS"],
    servicesUsed: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "SEO Services", href: "/services/seo-services" },
      { label: "Website Maintenance", href: "/services/website-maintenance" },
    ],
    summary:
      "A structured B2B industrial supply and fire-safety equipment catalog website serving industrial clients, factories, and commercial safety teams.",
    challenge:
      "B2B procurement buyers needed an organized product catalog across fire extinguishers, hydrants, and industrial safety equipment with rapid quote submission.",
    solution:
      "Built a clean, reliable product-showcase architecture featuring clear technical product groupings, B2B trust signals, and Get-a-Quote triggers.",
    deliverables: [
      "Industrial B2B Product Website",
      "Structured Equipment Categories",
      "B2B Quote Request Workflow",
      "Responsive Multi-Device Layout",
    ],
    results: [
      "Clear B2B catalog navigation for industrial safety buyers",
      "Direct corporate quote enquiries from Visakhapatnam",
    ],
  },
  {
    slug: "future-wings-charitable-trust",
    index: "05",
    title: "Future Wings Charitable Trust",
    location: "Anakapalli",
    category: "NGO & Charitable Trust Portal",
    filterGroup: "Events & Non-Profit",
    image: "/images/portfolio/futurewingstrust.jpeg",
    liveUrl: "https://futurewingstrust.org/",
    timeline: "2 Weeks",
    techStack: ["Accessible UI", "Cause Architecture", "Donation Funnel", "SEO Foundations"],
    servicesUsed: [
      { label: "Website Design", href: "/services/website-design" },
      { label: "Domain & Hosting", href: "/services/domain-hosting" },
      { label: "Website Maintenance", href: "/services/website-maintenance" },
    ],
    summary:
      "A warm, transparent NGO portal highlighting child education, healthcare assistance, and women empowerment initiatives with clear supporter & donation journeys.",
    challenge:
      "Donors and community volunteers needed transparent insight into impact programs alongside straightforward ways to connect, volunteer, or donate.",
    solution:
      "Crafted a structured, accessible non-profit portal organizing core causes, events, volunteer join links, and donation callouts cleanly.",
    deliverables: [
      "NGO Mission & Cause Portal",
      "Events & Volunteer Sections",
      "Donation & Supporter CTAs",
      "SEO & Accessibility Foundations",
    ],
    results: [
      "Clear storytelling driving community trust and participation",
      "Accessible across desktop and mobile devices",
    ],
  },
];

export const PORTFOLIO_FILTERS = [
  "All",
  "Business & Corporate",
  "Services",
  "Events & Non-Profit",
] as const;

export function getPortfolioBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
