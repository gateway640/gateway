export interface OfficeLocation {
  id: string;
  city: string;
  state: string;
  country: string;
  badge: string;
  address: string;
  pincode: string;
  phone: string;
  phoneHref: string;
  email: string;
  altEmail: string;
  mapQuery: string;
  latitude: number;
  longitude: number;
  slug: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  highlight?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  projectType: string;
  initials: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TechStackGroup {
  category: string;
  title: string;
  description: string;
  items: string[];
}

export const SITE_CONFIG = {
  brandName: "Gateway Webs",
  legalName: "Gateway Webs IT Solutions",
  tagline:
    "Website Development, Mobile Apps, Custom Software & Global SEO Agency",
  domain: "https://gatewaywebs.com",
  foundedYear: 2016,
  experienceYears: "10+",
  projectsCount: "150+",
  clientsCount: "150+",
  industriesCount: "10+",
  citiesCount: "8+",
  globalMarketsCount: "6+",
  ratingValue: "4.9/5",
  ratingNumeric: "4.9",
  reviewCount: "150",
  primaryPhone: "+91 93911 15006",
  primaryPhoneHref: "tel:+919391115006",
  secondaryPhone: "+91 70136 81229",
  secondaryPhoneHref: "tel:+917013681229",
  primaryEmail: "info@gatewaywebs.com",
  secondaryEmail: "gatewaywebs.com@gmail.com",
  whatsappNumber: "919391115006",
  whatsappUrl:
    "https://wa.me/919391115006?text=Hello%20Gateway%20Webs%2C%20I%20am%20interested%20in%20your%20web%2C%20app%2C%20software%2C%20or%20SEO%20services.%20Please%20share%20more%20details.",
  ahrefsVerification:
    "f911a609182170ff15743cd8cea573abf51919d7df5cb10d2278c66ac3f5499d",
  socials: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/gatewaywebswebdevlopment",
    },
    {
      name: "X",
      href: "https://x.com/Gatewaywebs2016",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/gateway-webs-web-design-and-development-219755201/",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/gatewaywebs/",
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@gatewaywebswebdesignanddev6130",
    },
  ],
};

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "vizag",
    city: "Visakhapatnam",
    state: "Andhra Pradesh",
    country: "IN",
    badge: "Headquarters • Vizag",
    address:
      "# 8-2-30/2, Near Visakha Eye Hospital, Opp. Panthulu Gari Meda, Old Gajuwaka, Gajuwaka",
    pincode: "530026",
    phone: "+91 93911 15006",
    phoneHref: "tel:+919391115006",
    email: "info@gatewaywebs.com",
    altEmail: "gatewaywebs.com@gmail.com",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Old+Gajuwaka+Visakhapatnam+Andhra+Pradesh+530026",
    latitude: 17.6868,
    longitude: 83.2185,
    slug: "visakhapatnam",
  },
  {
    id: "kakinada",
    city: "Kakinada",
    state: "Andhra Pradesh",
    country: "IN",
    badge: "Coastal AP Hub",
    address: "# 3-285, Gangaraju Nagar, Road No. 4, Valasapakala, Kakinada",
    pincode: "533005",
    phone: "+91 70136 81229",
    phoneHref: "tel:+917013681229",
    email: "info@gatewaywebs.com",
    altEmail: "gatewaywebs.com@gmail.com",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Valasapakala+Kakinada+Andhra+Pradesh+533005",
    latitude: 16.9891,
    longitude: 82.2475,
    slug: "kakinada",
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    country: "IN",
    badge: "Telangana Hub",
    address:
      "# Adithya Homes, Aditya Nagar, Pragathi Nagar Road, Kukatpally, Hyderabad",
    pincode: "500072",
    phone: "+91 70136 81229",
    phoneHref: "tel:+917013681229",
    email: "info@gatewaywebs.com",
    altEmail: "gatewaywebs.com@gmail.com",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Pragathi+Nagar+Kukatpally+Hyderabad+Telangana+500072",
    latitude: 17.5082,
    longitude: 78.3964,
    slug: "hyderabad",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "G. Vijay Kumar",
    role: "Founder, Chairman & CEO",
    image: "/images/team/boss.jpeg",
    highlight: "Leadership & Product Strategy",
    bio: "Committed to delivering high-quality, customer-focused digital solutions across website development, mobile apps, custom software, e-commerce, SEO, and global digital growth.",
  },
  {
    name: "G. Visalakshi",
    role: "Operations & Client Manager",
    image: "/images/team/vishalakshi.jpeg",
    highlight: "Delivery & Client Success",
    bio: "Oversees operations, cross-functional team coordination, and client relationships—ensuring seamless project execution, strict quality benchmarks, and high customer satisfaction.",
  },
  {
    name: "Sirisha",
    role: "Business Development Executive",
    image: "/images/team/sirisha.jpeg",
    highlight: "Partnerships & Consulting",
    bio: "Leads client discovery, strategic consultations, and growth partnerships—helping startups and established enterprises choose the right web, app, and digital marketing roadmap.",
  },
  {
    name: "Bharati",
    role: "Full Stack Developer",
    image: "/images/team/bharati.jpeg",
    highlight: "Front-End & Back-End Engineering",
    bio: "Specializes in responsive Next.js front-end interfaces and scalable back-end architectures, building fast, reliable, user-friendly web and software applications tailored to client workflows.",
  },
];

export const CHAIRMAN_MESSAGE = {
  eyebrow: "Chairman's Message",
  name: "G. Vijay Kumar",
  title: "Founder, Chairman & CEO — Gateway Webs",
  paragraphs: [
    "At Gateway Webs, our mission is to empower ambitious businesses—from Visakhapatnam, Srikakulam, Kakinada, and Hyderabad to partners worldwide—with world-class website development, mobile apps, custom software, technical SEO, and performance marketing.",
    "We believe software and web engineering should never feel bloated or generic. Every product we craft pairs clean modern architecture with measurable search visibility and conversion clarity.",
    "Thank you for trusting Gateway Webs as your digital engineering partner. Together, let's build scalable products that rank, convert, and endure.",
  ],
};

export const VISION_AND_MISSION = {
  vision: {
    title: "Our Vision",
    description:
      "To be a globally trusted web, mobile app, custom software, and SEO engineering partner that turns ambitious ideas into fast, discoverable, category-leading digital products.",
  },
  mission: {
    title: "Our Mission",
    description:
      "To engineer high-performing websites, Android & iOS mobile applications, bespoke business software, e-commerce platforms, and technical SEO strategies that create lasting commercial value.",
  },
};

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Full-Stack Engineering Depth",
    description:
      "Over 10 years delivering production websites, Next.js web apps, Android & iOS mobile apps, custom CRM/ERP software, and scalable e-commerce.",
  },
  {
    title: "SEO-First Architecture Built In",
    description:
      "Every page is structured for Core Web Vitals, semantic HTML, Schema.org entities, and clean crawlability so Google and AI search engines rank you first.",
  },
  {
    title: "Local Presence + Global Standards",
    description:
      "Physical offices in Visakhapatnam (Vizag), Kakinada, and Hyderabad serving North Coastal AP, Telangana, Pan-India, and international clients seamlessly.",
  },
  {
    title: "Transparent & Reliable Partnership",
    description:
      "Clear milestone delivery, direct WhatsApp & phone communication, source-code clarity, and proactive 24/7 post-launch support.",
  },
];

export const TECH_STACK_GROUPS: TechStackGroup[] = [
  {
    category: "Web & Frontend",
    title: "Modern Web Engineering",
    description:
      "Blazing-fast SSR, static edge rendering, and conversion-focused responsive interfaces.",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "HTML5 / CSS3",
      "WordPress",
    ],
  },
  {
    category: "Mobile Apps",
    title: "Android & iOS App Stack",
    description:
      "Native-feel mobile applications engineered for smooth gestures, offline resilience, and store approval.",
    items: [
      "React Native",
      "Flutter",
      "Android (Kotlin)",
      "iOS (Swift)",
      "Firebase",
      "Push & UPI SDKs",
    ],
  },
  {
    category: "Software & Backend",
    title: "Custom Software & APIs",
    description:
      "Secure REST & GraphQL backends, SaaS multi-tenant portals, ERP/CRM automation, and cloud databases.",
    items: [
      "Node.js",
      "PHP / Laravel",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "REST & GraphQL",
    ],
  },
  {
    category: "SEO, Commerce & Cloud",
    title: "Search, Storefronts & Scale",
    description:
      "Technical SEO telemetry, structured schemas, payment gateways, and reliable cloud deployments.",
    items: [
      "Technical SEO",
      "Schema.org JSON-LD",
      "Shopify & WooCommerce",
      "Razorpay & Stripe",
      "AWS & Vercel",
      "Google Analytics 4",
    ],
  },
];

export const GLOBAL_MARKETS = [
  {
    region: "Andhra Pradesh & Telangana",
    detail:
      "Visakhapatnam (Vizag HQ), Srikakulam, Vizianagaram, Kakinada, Rajahmundry, Vijayawada, Hyderabad & Secunderabad",
  },
  {
    region: "Pan-India Enterprise & Startups",
    detail: "Bengaluru, Chennai, Mumbai, Pune, Delhi NCR & Tier-2 growth cities",
  },
  {
    region: "Global Remote Delivery",
    detail: "United States, United Kingdom, UAE, Singapore, Australia & Canada",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Surya Teja Patnala",
    role: "Food Takeaway Business Owner",
    location: "Visakhapatnam",
    quote:
      "Thank you Vijay garu—I had an excellent experience working with Gateway Webs for my food takeaway business. The designs were professional, creative, and perfectly suited to my brand.",
    rating: 5,
    projectType: "Brand & Web Design",
    initials: "SP",
  },
  {
    name: "Arun Roy",
    role: "Enterprise Business Owner",
    location: "Andhra Pradesh",
    quote:
      "I had a great experience with Gateway Webs. Their team is professional, responsive, and delivers high-quality website design at an affordable price. They understood my requirements perfectly and delivered on time.",
    rating: 5,
    projectType: "Corporate Website",
    initials: "AR",
  },
  {
    name: "Maheshwari Neerati",
    role: "Small Business Founder",
    location: "Telangana",
    quote:
      "Really happy with the website design and ongoing support. They listened carefully to every requirement and completed the work smoothly from start to launch. Would strongly recommend.",
    rating: 5,
    projectType: "Business Website & Care",
    initials: "MN",
  },
  {
    name: "Avugaddi Sailadevi",
    role: "Service Business Director",
    location: "Coastal AP",
    quote:
      "Had a wonderful experience with Gateway Webs. The team was responsive, clear in communication, and delivered a website that exceeded my expectations across mobile and desktop.",
    rating: 5,
    projectType: "Responsive Web & SEO",
    initials: "AS",
  },
];

export const HOME_FAQS: FAQItem[] = [
  {
    question: "What services does Gateway Webs provide?",
    answer:
      "Gateway Webs is a full-service web development, mobile app development, custom software, and SEO agency. We build responsive websites, Next.js & PHP web applications, Android & iOS mobile apps (Flutter & React Native), custom CRM/ERP/SaaS software, e-commerce stores, technical & local SEO, Google Ads (PPC), social media marketing, branding, hosting, and 24/7 website maintenance.",
  },
  {
    question:
      "Does Gateway Webs offer website and mobile app development in Visakhapatnam (Vizag) and Srikakulam?",
    answer:
      "Yes. With our headquarters in Old Gajuwaka, Visakhapatnam (Vizag) and offices in Kakinada and Hyderabad, we actively build websites, Android/iOS mobile apps, custom software, and Google Local SEO campaigns for businesses across Visakhapatnam, Srikakulam, Vizianagaram, Rajahmundry, Vijayawada, Hyderabad, and globally.",
  },
  {
    question:
      "What technologies do you use for website, software, and mobile app development?",
    answer:
      "We engineer modern web applications using Next.js, React, TypeScript, Tailwind CSS, Node.js, PHP/Laravel, WordPress, and Shopify; mobile apps with React Native, Flutter, native Kotlin (Android), and Swift (iOS); and scalable databases using PostgreSQL, MySQL, and MongoDB hosted on AWS, Vercel, or managed cloud infrastructure.",
  },
  {
    question:
      "How do you make websites and apps rank #1 on Google and AI search engines?",
    answer:
      "We build SEO directly into the codebase—semantic HTML5 headings, ultra-fast Core Web Vitals, clean canonical URLs, multi-entity Schema.org JSON-LD (Organization, LocalBusiness, Service, FAQPage, Article), dynamic XML sitemaps, llms.txt discovery, and intent-mapped local and global landing pages.",
  },
  {
    question: "Can you develop custom business software like CRM, ERP, or SaaS portals?",
    answer:
      "Yes. Beyond marketing websites, our engineers build custom software including CRM dashboards, ERP modules, inventory and billing systems, HR attendance portals, multi-vendor marketplaces, and automated API integrations tailored to your exact workflows.",
  },
  {
    question: "Do you work with international clients outside India?",
    answer:
      "Yes. While anchored in India with offices in Visakhapatnam, Kakinada, and Hyderabad, we deliver remote web development, mobile apps, custom software, and SEO retainers for startups, agencies, and businesses across the USA, UK, UAE, Singapore, Australia, and Canada.",
  },
  {
    question: "Do you provide ongoing website maintenance, hosting, and post-launch care?",
    answer:
      "Yes. We provide fast SSD/cloud web hosting, SSL security, automated backups, speed optimization, security patching, Play Store / App Store updates, and priority 24/7 technical support.",
  },
  {
    question: "How can I request a quote or free consultation?",
    answer:
      "Submit your requirements on our Contact page, chat directly on WhatsApp at +91 93911 15006, or email info@gatewaywebs.com—we review your goals and deliver a clear scope, timeline, and transparent quote within 24 hours.",
  },
];
