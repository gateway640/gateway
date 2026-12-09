import type { FAQItem } from "./site";

export interface IndustryData {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  summary: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  highlights: string[];
  solutions: { title: string; description: string }[];
  keyFeatures: { title: string; description: string }[];
  organizations: string[];
  faqs: FAQItem[];
  seoTitle: string;
  seoDescription: string;
}

export const INDUSTRIES: IndustryData[] = [
  {
    slug: "healthcare",
    title: "Healthcare Website Solutions",
    shortTitle: "Healthcare",
    eyebrow: "Medical & Clinic Digital Solutions",
    heroTitle: "Trusted healthcare websites for hospitals, clinics & doctors.",
    heroSubtitle:
      "Clear, accessible, mobile-friendly medical websites that showcase doctors, departments, specialties, and effortless patient appointment enquiries.",
    summary:
      "Websites for multi-specialty hospitals, clinics, doctors, dental practices, and diagnostic centers.",
    overviewHeading: "Build a trusted digital presence for your healthcare practice",
    overviewParagraphs: [
      "Patients increasingly look up doctors, diagnostic centers, clinic hours, and hospital departments on their smartphones before booking a visit. A slow or disorganized website reduces patient confidence immediately.",
      "Gateway Webs designs calm, authoritative, mobile-responsive healthcare websites highlighting doctor qualifications, specialty treatments, diagnostic facilities, location maps, and convenient appointment enquiry flows.",
    ],
    highlights: [
      "Doctor Profiles, Qualifications & Timings",
      "Department & Treatment Pages Built for Clarity",
      "Appointment Request & WhatsApp Booking Flows",
      "Local Google Maps & Healthcare SEO Ready",
    ],
    solutions: [
      {
        title: "Hospital Portals",
        description:
          "Structured multi-department websites showcasing emergency care, specialties, inpatient facilities, and leadership teams.",
      },
      {
        title: "Individual Doctor Websites",
        description:
          "Credibility-focused personal doctor websites featuring degrees, fellowships, OPD schedules, and patient reviews.",
      },
      {
        title: "Clinic & Dental Websites",
        description:
          "Clean clinic storefronts detailing hygiene protocols, procedure breakdowns, before/after clarity, and easy booking.",
      },
      {
        title: "Diagnostic & Lab Portals",
        description:
          "Test package listings, home sample collection enquiries, NABL accreditation badges, and branch locators.",
      },
      {
        title: "Appointment Enquiry Flows",
        description:
          "Friction-free booking forms and one-tap WhatsApp or phone buttons making patient scheduling effortless.",
      },
      {
        title: "Ongoing Healthcare Support",
        description:
          "Prompt updates whenever new doctors join, OPD hours shift, or new diagnostic packages launch.",
      },
    ],
    keyFeatures: [
      {
        title: "Mobile-First Accessibility",
        description: "Readable typography and clear click-to-call triggers for patients on smartphones.",
      },
      {
        title: "Structured Doctor Directories",
        description: "Filterable doctor cards with qualifications, specialties, and OPD availability.",
      },
      {
        title: "Local Search Optimization",
        description: "Rank clearly when nearby patients search for specialists or clinics in your city.",
      },
      {
        title: "Clinic Locations & Timings",
        description: "Clear multi-branch maps, visiting hours, and emergency helplines.",
      },
    ],
    organizations: [
      "Multi-Specialty Hospitals",
      "Private Clinics",
      "Individual Doctors",
      "Dental & Aesthetic Clinics",
      "Diagnostic Centres",
      "Physiotherapy Centres",
      "Medical Laboratories",
      "Eye & Fertility Centres",
    ],
    faqs: [
      {
        question: "Can you build a website for a multi-department hospital?",
        answer:
          "Yes. We build clean department architectures, doctor directories, facility galleries, and patient information portals tailored for hospitals.",
      },
      {
        question: "Can patients request appointments directly through the website?",
        answer:
          "Yes. We integrate structured appointment enquiry forms, preferred-slot selectors, click-to-call, and direct WhatsApp triggers.",
      },
      {
        question: "Will our clinic website work smoothly on mobile phones?",
        answer:
          "Yes. Every healthcare layout is designed mobile-first so patients can view timings, doctor credentials, and directions effortlessly on any phone.",
      },
      {
        question: "Do you help clinics rank locally on Google Search & Maps?",
        answer:
          "Yes. We combine clean technical SEO structure with local Google Business Profile optimization for city and specialty searches.",
      },
    ],
    seoTitle: "Healthcare & Hospital Website Design India | Gateway Webs",
    seoDescription:
      "Professional healthcare, hospital, clinic, and doctor website development by Gateway Webs—doctor profiles, appointment enquiries, and medical SEO.",
  },
  {
    slug: "real-estate",
    title: "Real Estate Website Solutions",
    shortTitle: "Real Estate",
    eyebrow: "Property & Developer Platforms",
    heroTitle: "Showcase properties & capture verified buyer enquiries.",
    heroSubtitle:
      "Modern real estate websites for builders, gated community developers, open-plot ventures, and property consultants across India.",
    summary:
      "Property listing portals, builder venture showcases, floor plan galleries, and lead-capture funnels.",
    overviewHeading: "Turn online property browsers into qualified site visits",
    overviewParagraphs: [
      "Homebuyers and property investors inspect project photos, floor plans, RERA disclosures, amenities, and neighborhood connectivity online long before scheduling a site visit.",
      "Gateway Webs crafts conversion-focused real estate websites that display residential apartments, commercial complexes, and open plots with crisp galleries, location highlights, interactive filters, and instant brochure/site-visit forms.",
    ],
    highlights: [
      "Interactive Property Search & Budget Filters",
      "Project Galleries, Floor Plans & Amenities",
      "Brochure Download & Site-Visit Lead Forms",
      "WhatsApp & Google Ads Landing Page Ready",
    ],
    solutions: [
      {
        title: "Builder & Developer Portals",
        description:
          "Flagship corporate websites highlighting ongoing, upcoming, and completed ventures with investor confidence.",
      },
      {
        title: "Property Listing Catalogs",
        description:
          "Clean filterable residential, commercial, villa, and open-plot listings with sq.ft., facing, and pricing specs.",
      },
      {
        title: "Single-Venture Microsites",
        description:
          "Dedicated high-converting landing pages tailored for Facebook & Google Ads lead generation campaigns.",
      },
      {
        title: "Property Search & Filters",
        description:
          "Help buyers narrow properties smoothly by city, neighborhood, BHK configuration, or budget range.",
      },
      {
        title: "Floor Plans & Virtual Galleries",
        description:
          "Crisp master layouts, tower floor plans, construction progress updates, and amenity showcases.",
      },
      {
        title: "CRM & WhatsApp Lead Sync",
        description:
          "Route every property enquiry and brochure download straight to your sales team immediately.",
      },
    ],
    keyFeatures: [
      {
        title: "Structured Property Specs",
        description: "Clear highlights of RERA IDs, carpet area, amenities, and possession timelines.",
      },
      {
        title: "Location & Connectivity Maps",
        description: "Showcase proximity to highways, IT corridors, schools, hospitals, and landmarks.",
      },
      {
        title: "Instant Brochure & Visit CTAs",
        description: "Capture high-intent buyer phone numbers smoothly across desktop and mobile.",
      },
      {
        title: "Fast Media Loading",
        description: "Crisp architectural renders compressed cleanly for quick mobile browsing.",
      },
    ],
    organizations: [
      "Real Estate Companies",
      "Apartment & Villa Builders",
      "Open-Plot Venture Developers",
      "Construction Firms",
      "Real Estate Brokers & Agents",
      "Commercial Leasing Portals",
      "Property Consultants",
      "Co-Working & Rental Managers",
    ],
    faqs: [
      {
        question: "Can we list multiple residential and commercial projects on one site?",
        answer:
          "Yes. We structure projects into Ongoing, Completed, and Upcoming tabs with individual detail pages for every venture.",
      },
      {
        question: "Can buyers search properties by location, type, or budget?",
        answer:
          "Yes. We build clean client-side and server-side filtering for property category, location, BHK, and budget.",
      },
      {
        question: "Can we capture leads when visitors download a project brochure?",
        answer:
          "Yes. We can connect enquiry forms directly to brochure downloads, WhatsApp alerts, and email notifications.",
      },
      {
        question: "Do you also run Google Ads & Instagram lead campaigns for real estate?",
        answer:
          "Yes. We combine real estate landing pages with targeted Google Search and Meta Lead Ads to drive verified site-visit bookings.",
      },
    ],
    seoTitle: "Real Estate Website Design & Property Portals | Gateway Webs",
    seoDescription:
      "Modern real estate websites for builders, developers, and property consultants—property filters, project galleries, and high-converting lead capture.",
  },
  {
    slug: "education",
    title: "Education & EdTech Website Solutions",
    shortTitle: "Education",
    eyebrow: "Schools, Colleges & EdTech",
    heroTitle: "Modern digital campuses for schools, colleges & academies.",
    heroSubtitle:
      "Informative, mobile-friendly institutional websites and admissions funnels for schools, junior colleges, universities, and coaching institutes.",
    summary:
      "School & college websites, course catalogs, admissions enquiry portals, and digital learning platforms.",
    overviewHeading: "Give parents and students effortless clarity from discovery to admission",
    overviewParagraphs: [
      "Parents evaluating schools and students comparing degree colleges or coaching academies rely heavily on institutional websites to check curriculum, faculty credentials, campus facilities, results, and admission timelines.",
      "Gateway Webs builds clear, trustworthy educational portals with structured course directories, campus galleries, notice boards, downloadable prospectuses, and admissions enquiry forms that boost enrollments.",
    ],
    highlights: [
      "Structured Course & Academic Program Pages",
      "Online Admissions Enquiry & Callback Forms",
      "Notices, Events, Results & Campus Galleries",
      "Fast Mobile Browsing for Parents & Students",
    ],
    solutions: [
      {
        title: "School & College Websites",
        description:
          "Authoritative institutional portals showcasing academic boards, principal's message, facilities, and campus life.",
      },
      {
        title: "Coaching & Training Institutes",
        description:
          "Course-driven websites highlighting exam batches, faculty profiles, student rankers, and demo class signups.",
      },
      {
        title: "Online Course & LMS Portals",
        description:
          "Custom course catalogs, student login portals, study resources, and batch registration workflows.",
      },
      {
        title: "Admissions & Counselling Funnels",
        description:
          "High-conversion admissions landing pages built for seasonal enrollment campaigns across Google & Meta.",
      },
      {
        title: "Notice Boards & Event Calendars",
        description:
          "Easy-to-update announcements for exam schedules, circulars, holidays, and campus celebrations.",
      },
      {
        title: "Mobile Learning Companion Apps",
        description:
          "Android and iOS student/parent apps for attendance, announcements, timetables, and fee reminders.",
      },
    ],
    keyFeatures: [
      {
        title: "Clear Academic Hierarchy",
        description: "Organize departments, syllabi, eligibility, and fee enquiries intuitively.",
      },
      {
        title: "Admissions Lead Capture",
        description: "Dedicated callback forms and WhatsApp counseling links visible on every key page.",
      },
      {
        title: "Faculty & Infrastructure Showcases",
        description: "Highlight labs, libraries, smart classrooms, hostels, and experienced educators.",
      },
      {
        title: "SEO for Local Admissions",
        description: "Rank strongly for city-level searches by parents and prospective students.",
      },
    ],
    organizations: [
      "K-12 Schools & International Schools",
      "Junior & Degree Colleges",
      "Engineering & Management Institutes",
      "Competitive Exam Coaching Centres",
      "IT & Skill Training Academies",
      "Play Schools & Montessori Centres",
      "EdTech & Online Tutors",
      "Vocational & Certification Institutes",
    ],
    faqs: [
      {
        question: "Can we update announcements, exam notices, and gallery photos ourselves?",
        answer:
          "Yes. We provide a simple admin workflow so staff can post notices, events, and photo updates smoothly.",
      },
      {
        question: "Can you include an online admission enquiry or registration form?",
        answer:
          "Yes. We build multi-field admission enquiry forms categorized by grade, stream, or course with instant email/WhatsApp alerts.",
      },
      {
        question: "Do you build mobile apps for schools and coaching institutes?",
        answer:
          "Yes. We develop custom Android and iOS apps for study materials, announcements, batch updates, and parent communication.",
      },
      {
        question: "Can you run seasonal admissions ad campaigns?",
        answer:
          "Yes. Our digital marketing team runs targeted Google Search and Instagram/Facebook admission campaigns tailored to your city.",
      },
    ],
    seoTitle: "Education, School & College Website Design India | Gateway Webs",
    seoDescription:
      "Modern school, college, coaching institute, and EdTech website development by Gateway Webs—course directories, admissions portals, and student apps.",
  },
  {
    slug: "packers-movers",
    title: "Packers & Movers Website Solutions",
    shortTitle: "Packers & Movers",
    eyebrow: "Logistics & Relocation",
    heroTitle: "High-converting websites for packers, movers & logistics.",
    heroSubtitle:
      "Trust-building relocation portals engineered to capture domestic, office, and vehicle shifting enquiries across India.",
    summary:
      "Proven relocation websites featuring route pages, instant shifting quote calculators, and direct phone/WhatsApp leads.",
    overviewHeading: "Built with real logistics expertise—proven by Harsha Worldwide Movers",
    overviewParagraphs: [
      "Customers booking home or corporate relocation want immediate reassurance that their belongings will arrive safely and on time. A clear, professional website separates legitimate moving companies from unverified listings.",
      "Gateway Webs delivers clean packers & movers websites featuring dedicated shifting service breakdowns, city-to-city route SEO, instant quote request forms, and seamless mobile tap-to-call.",
    ],
    highlights: [
      "Instant Shifting Estimate & Quote Forms",
      "Home, Office, Car & Bike Relocation Pages",
      "City-Wise Route SEO Landing Pages",
      "1-Tap Call & WhatsApp Lead Capture",
    ],
    solutions: [
      {
        title: "Corporate & Domestic Relocation Sites",
        description: "Showcase fleet safety, packing standards, insurance options, and warehouse storage.",
      },
      {
        title: "City-to-City Route Pages",
        description: "Capture high-intent Google searches for interstate and local relocation routes.",
      },
      {
        title: "Instant Shifting Quote Forms",
        description: "Collect origin, destination, BHK size, and moving date cleanly to speed up quotes.",
      },
      {
        title: "Google Ads & Local SEO",
        description: "Capture urgent moving customers searching on Google Search & Maps.",
      },
    ],
    keyFeatures: [
      {
        title: "Verified Trust Signals",
        description: "Display fleet photos, client reviews, GST/registration badges, and process transparency.",
      },
      {
        title: "Mobile Call Priority",
        description: "Prominent floating Call & WhatsApp triggers tailored for urgent move bookings.",
      },
    ],
    organizations: [
      "Domestic Packers & Movers",
      "Corporate Office Relocation Specialists",
      "Vehicle & Car Carrier Services",
      "Freight & Warehouse Logistics",
    ],
    faqs: [
      {
        question: "Have you built live websites for packers and movers before?",
        answer:
          "Yes—including Harsha Worldwide Movers in Visakhapatnam, featured directly in our portfolio.",
      },
      {
        question: "Can visitors request shifting estimates based on origin and destination?",
        answer:
          "Yes. We include custom relocation quote forms capturing pickup city, drop city, move type, and contact details.",
      },
    ],
    seoTitle: "Packers & Movers Website Design & SEO | Gateway Webs",
    seoDescription:
      "Proven packers & movers website design and local SEO by Gateway Webs—custom quote forms, city route pages, and instant call conversion.",
  },
  {
    slug: "pest-control",
    title: "Pest Control Website Solutions",
    shortTitle: "Pest Control",
    eyebrow: "Home & Commercial Hygiene",
    heroTitle: "Lead-generating websites for pest control services.",
    heroSubtitle:
      "Fast, credible service websites built to turn urgent residential and commercial pest searches into immediate service bookings.",
    summary:
      "Proven local service websites with treatment catalogs, eco-safe trust signals, and rapid inspection booking.",
    overviewHeading: "Capture urgent local pest service bookings effortlessly",
    overviewParagraphs: [
      "When homeowners, restaurants, or warehouses spot termites, cockroaches, or rodents, they search Google on their phones and call the cleanest, most trustworthy local service provider immediately.",
      "Backed by real delivery like Purpose Pest Control in Kadapa, Gateway Webs creates sharp, reassuring pest management websites highlighting safe treatments, service guarantees, and rapid local booking.",
    ],
    highlights: [
      "Treatment Pages (Termite, Bedbug, Rodent, General)",
      "Residential & Commercial AMC Service Sections",
      "Local City & District SEO Optimization",
      "Direct Inspection Booking & Call Triggers",
    ],
    solutions: [
      {
        title: "Treatment Catalog Architecture",
        description: "Clear pages detailing safe herbal/gel treatments, safety for kids & pets, and warranty terms.",
      },
      {
        title: "Local Service Area Pages",
        description: "Rank across target towns, mandals, and neighborhoods automatically.",
      },
      {
        title: "AMC & Commercial Contracts",
        description: "Dedicated B2B landing blocks for hotels, hospitals, factories, and warehouses.",
      },
      {
        title: "Google Local Ads Funnel",
        description: "Drive urgent high-intent service calls daily without wasted clicks.",
      },
    ],
    keyFeatures: [
      {
        title: "Eco-Safe Credibility",
        description: "Highlight government-approved chemicals, certified technicians, and odorless options.",
      },
      {
        title: "Instant Callback Forms",
        description: "Short 3-field inspection booking forms designed for mobile speed.",
      },
    ],
    organizations: [
      "Residential Pest Control Agencies",
      "Commercial Fumigation & Hygiene Providers",
      "Termite & Pre-Construction Treatment Specialists",
    ],
    faqs: [
      {
        question: "Do you have real experience building pest control websites?",
        answer:
          "Yes—we designed and built Purpose Pest Control (purposepestcontrol.in) serving Kadapa and surrounding markets.",
      },
      {
        question: "Can we highlight separate residential and commercial AMC services?",
        answer:
          "Yes. We structure dedicated service flows for home inspections as well as commercial facility contracts.",
      },
    ],
    seoTitle: "Pest Control Website Design & Local Lead Generation | Gateway Webs",
    seoDescription:
      "Professional pest control website development and Google Ads lead generation by Gateway Webs.",
  },
  {
    slug: "construction",
    title: "Construction & Engineering Website Solutions",
    shortTitle: "Construction",
    eyebrow: "Infrastructure & Contracting",
    heroTitle: "Authoritative websites for builders, contractors & industrial firms.",
    heroSubtitle:
      "Showcase completed civil projects, turnkey engineering capabilities, industrial supplies, and safety standards to win high-value contracts.",
    summary:
      "Corporate websites for civil contractors, infrastructure firms, architectural teams, and industrial suppliers.",
    overviewHeading: "Present your engineering scale and project portfolio clearly",
    overviewParagraphs: [
      "In construction and industrial contracting, decision-makers review company track records, equipment capacity, safety compliance, and completed project galleries before issuing tender invites or work orders.",
      "Gateway Webs builds credible, structured construction and industrial websites (like Alphaa Industrial Corporation) that turn your credentials into confident B2B enquiries.",
    ],
    highlights: [
      "Completed & Ongoing Project Portfolios",
      "Capability Statements & Service Divisions",
      "Industrial Product & Safety Catalogs",
      "B2B Quote & Tender Enquiry Forms",
    ],
    solutions: [
      {
        title: "Civil & Infrastructure Portals",
        description: "Showcase turnkey residential, commercial, roadwork, and industrial builds.",
      },
      {
        title: "Industrial Supply Catalogs",
        description: "Clean product tables, technical specifications, and bulk quote buttons.",
      },
      {
        title: "Architecture & Interior Portfolios",
        description: "High-resolution before/after galleries and turnkey design-build workflows.",
      },
      {
        title: "Clientele & Certifications",
        description: "Highlight ISO standards, safety compliance, and major institutional clients.",
      },
    ],
    keyFeatures: [
      {
        title: "Clear Project Categorization",
        description: "Filter completed works by commercial, residential, or industrial sectors.",
      },
      {
        title: "B2B Lead Capture",
        description: "Structured RFQ forms capturing project scope, location, and timelines.",
      },
    ],
    organizations: [
      "Civil & Turnkey Contractors",
      "Infrastructure & Structural Firms",
      "Interior & Architecture Studios",
      "Industrial Equipment Suppliers",
    ],
    faqs: [
      {
        question: "Can we upload project completion photos and capability PDFs?",
        answer:
          "Yes. We structure project showcases alongside downloadable corporate profile / brochure PDFs.",
      },
      {
        question: "Can industrial suppliers showcase product catalogs without full checkout?",
        answer:
          "Yes. We build structured B2B product catalogs featuring 'Request Quote' actions instead of retail checkout.",
      },
    ],
    seoTitle: "Construction & Industrial Website Development | Gateway Webs",
    seoDescription:
      "Professional construction, civil engineering, and industrial supply website design by Gateway Webs.",
  },
  {
    slug: "retail-ecommerce",
    title: "Retail & E-Commerce Website Solutions",
    shortTitle: "Retail & E-Commerce",
    eyebrow: "Online Stores & D2C Brands",
    heroTitle: "Sell smoothly online with scalable retail storefronts.",
    heroSubtitle:
      "Modern D2C e-commerce websites, wholesale portals, and omnichannel retail apps engineered for fast checkout and repeat purchases.",
    summary:
      "Scalable retail storefronts with smart search, UPI/card payment gateways, discounts, and order tracking.",
    overviewHeading: "Give customers a delightful mobile shopping experience",
    overviewParagraphs: [
      "Modern Indian shoppers browse products on Instagram and mobile browsers expecting fast image loads, clear pricing, trustworthy reviews, and familiar UPI/card checkout.",
      "Gateway Webs crafts tailored e-commerce websites and retail mobile apps that make catalog browsing effortless while simplifying order, coupon, and inventory management for your staff.",
    ],
    highlights: [
      "Clean Product Filtering, Variants & Search",
      "UPI, Cards, Netbanking & COD Integration",
      "Festive Coupon Codes & Combo Offers",
      "Instagram Shopping & Google Ads Ready",
    ],
    solutions: [
      {
        title: "Fashion, Jewelry & Lifestyle Stores",
        description: "Visual-rich lookbooks, size guides, wishlist saving, and high-res zoom galleries.",
      },
      {
        title: "Grocery, Food & Local Marts",
        description: "Fast neighborhood ordering with pincode verification and slot delivery.",
      },
      {
        title: "Electronics & Hardware Retail",
        description: "Specification comparison tables, warranty badges, and category navigation.",
      },
      {
        title: "Wholesale & Dealer Portals",
        description: "Tiered pricing, bulk cart quantities, and GST invoice summaries.",
      },
    ],
    keyFeatures: [
      {
        title: "Frictionless Mobile Cart",
        description: "Instant slide-over cart drawer and 2-step checkout minimizing drop-offs.",
      },
      {
        title: "Organic Product SEO",
        description: "Clean product metadata and rich product schema driving free Google search traffic.",
      },
    ],
    organizations: [
      "D2C Retail Brands",
      "Boutiques & Lifestyle Stores",
      "Supermarkets & Local Marts",
      "Wholesale Distributors",
    ],
    faqs: [
      {
        question: "Can customers pay via UPI like PhonePe, Google Pay, and Paytm?",
        answer:
          "Yes. We integrate trusted Indian payment gateways supporting seamless UPI intent, cards, netbanking, and COD.",
      },
      {
        question: "Can we manage stock, orders, and discount offers easily?",
        answer:
          "Yes. You get an intuitive dashboard to manage inventory, order fulfillment statuses, and promo codes.",
      },
    ],
    seoTitle: "Retail & E-Commerce Website Solutions India | Gateway Webs",
    seoDescription:
      "Build a high-converting retail or D2C online store with Gateway Webs—mobile-friendly shopping, UPI checkout, and inventory management.",
  },
  {
    slug: "travel-tourism",
    title: "Travel & Tourism Website Solutions",
    shortTitle: "Travel & Tourism",
    eyebrow: "Tours, Hotels & Transport",
    heroTitle: "Inspire travelers & drive direct package bookings.",
    heroSubtitle:
      "Engaging tour operator websites, hotel portals, pilgrimage packages, and fleet booking platforms that turn destination dreams into confirmed trips.",
    summary:
      "Tour package portals, day-by-day itineraries, cab/fleet booking flows, and resort websites.",
    overviewHeading: "Make itinerary discovery and direct trip enquiries effortless",
    overviewParagraphs: [
      "Travelers comparing holiday packages, pilgrimage tours, resorts, or outstation cab rentals choose agencies whose websites present itineraries, inclusions, pricing clarity, and destination imagery cleanly.",
      "Gateway Webs designs fast, inspiring travel websites helping agencies capture direct bookings without losing margins to third-party aggregators.",
    ],
    highlights: [
      "Day-by-Day Tour Itinerary Layouts",
      "Package Filters by Duration, Budget & Destination",
      "Direct Booking & WhatsApp Trip Planner Forms",
      "Fleet, Hotel & Resort Visual Showcases",
    ],
    solutions: [
      {
        title: "Tour & Holiday Agencies",
        description: "Domestic, pilgrimage, honeymoon, and international packages with crisp itineraries.",
      },
      {
        title: "Hotels & Resorts",
        description: "Room category galleries, seasonal tariff guides, and direct reservation enquiries.",
      },
      {
        title: "Cab & Fleet Operators",
        description: "Outstation rate cards, airport pickup forms, and instant WhatsApp cab booking.",
      },
      {
        title: "Destination SEO & Ads",
        description: "Rank for popular tour keywords and capture seasonal holiday search traffic.",
      },
    ],
    keyFeatures: [
      {
        title: "Visual Destination Galleries",
        description: "Rich photography showcasing stays, transport comfort, and sightseeing highlights.",
      },
      {
        title: "Fast Custom Quote Requests",
        description: "Capture travel dates, group size, and pickup city in seconds.",
      },
    ],
    organizations: [
      "Travel Agencies & Tour Operators",
      "Hotels, Resorts & Homestays",
      "Car Rental & Bus Operators",
      "Pilgrimage & Group Tour Organizers",
    ],
    faqs: [
      {
        question: "Can we display detailed day-wise itineraries and inclusions/exclusions?",
        answer:
          "Yes. Every tour package page includes expandable day-by-day itineraries, pricing, inclusions, and instant trip enquiry triggers.",
      },
      {
        question: "Can hotels and tour operators capture direct bookings without OTA commissions?",
        answer:
          "Yes. Direct enquiry forms, WhatsApp booking buttons, and optional payment links help maximize direct margin bookings.",
      },
    ],
    seoTitle: "Travel, Tour & Hospitality Website Design | Gateway Webs",
    seoDescription:
      "Engaging websites for tour operators, travel agencies, hotels, and fleet operators by Gateway Webs.",
  },
];

export const EXTRA_INDUSTRY_BADGES = [
  "Finance & Accounting",
  "Restaurants & Food",
  "On-Demand Services",
  "Gaming & Entertainment",
];

export function getIndustryBySlug(slug: string): IndustryData | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
