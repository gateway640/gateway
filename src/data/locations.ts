import type { FAQItem } from "./site";

export interface LocationData {
  slug: string;
  city: string;
  shortName: string;
  state: string;
  country: string;
  regionTag: string;
  heroTitle: string;
  heroSubtitle: string;
  localIntro: string;
  nearbyAreas: string[];
  nearestOfficeTitle: string;
  nearestOfficeAddress: string;
  nearestOfficePhone: string;
  nearestOfficePhoneHref: string;
  serviceHighlights: { title: string; description: string }[];
  faqs: FAQItem[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
}

function buildCityServices(city: string) {
  return [
    {
      title: `Website Design in ${city}`,
      description: `Modern, mobile-responsive, and conversion-focused business websites crafted for growing companies in ${city}.`,
    },
    {
      title: `Web Development in ${city}`,
      description: `Custom Next.js, React, Node.js, PHP, and WordPress portals engineered around your business goals in ${city}.`,
    },
    {
      title: `Mobile App Development in ${city}`,
      description: `Custom Android, iOS, React Native, and Flutter mobile apps designed for startups and enterprises serving ${city}.`,
    },
    {
      title: `Software Development in ${city}`,
      description: `Bespoke CRM, ERP, inventory, billing, and SaaS cloud software tailored for ${city} business workflows.`,
    },
    {
      title: `SEO Services in ${city}`,
      description: `Technical SEO, local Google Maps optimization, and #1 commercial keyword rankings tailored for ${city} searches.`,
    },
    {
      title: `E-Commerce Development in ${city}`,
      description: `Complete online stores with product catalogs, UPI/card payment gateways, and effortless order management.`,
    },
    {
      title: `Digital Marketing & Google Ads in ${city}`,
      description: `Google Search Ads (PPC), Meta campaigns, and full-funnel growth marketing driving qualified leads across ${city}.`,
    },
    {
      title: `Hosting & Website Care in ${city}`,
      description: `Fast SSD hosting, SSL certificates, cloud backups, redesigns, and 24/7 technical maintenance.`,
    },
  ];
}

function buildCityFaqs(city: string, state: string): FAQItem[] {
  return [
    {
      question: `Why choose Gateway Webs for website and app development in ${city}?`,
      answer: `Gateway Webs combines 10+ years of full-stack engineering experience, 150+ delivered projects, deep local market insight across ${state}, and dedicated direct support to build fast, SEO-ready websites, mobile apps, and software for ${city} businesses.`,
    },
    {
      question: `Do you build Android and iOS mobile apps for businesses in ${city}?`,
      answer: `Yes. We engineer custom Android, iOS, React Native, and Flutter mobile applications—from delivery and booking apps to internal business apps—complete with Play Store and App Store publishing.`,
    },
    {
      question: `Do you provide local SEO and Google Maps ranking services in ${city}?`,
      answer: `Yes. We optimize your website's technical SEO, Schema.org local markup, city landing structure, and Google Business Profile so nearby customers searching in ${city} find your brand first.`,
    },
    {
      question: `Can you meet in person or work remotely with clients in ${city}?`,
      answer: `Yes. With offices in Visakhapatnam, Kakinada, and Hyderabad plus responsive phone, video, and WhatsApp collaboration, we support businesses across ${city} smoothly from discovery to post-launch care.`,
    },
    {
      question: `How can I get a website, app, or software quote in ${city}?`,
      answer: `Call +91 93911 15006, chat directly on WhatsApp, or submit the Contact enquiry form with your goals for a clear, transparent quote within 24 hours.`,
    },
  ];
}

export const LOCATIONS: LocationData[] = [
  {
    slug: "visakhapatnam",
    city: "Visakhapatnam",
    shortName: "Visakhapatnam (Vizag)",
    state: "Andhra Pradesh",
    country: "IN",
    regionTag: "Headquarters • Vizag",
    heroTitle:
      "Website Design, Web Dev, Mobile Apps & SEO in Visakhapatnam (Vizag)",
    heroSubtitle:
      "Partner with Gateway Webs' Visakhapatnam headquarters for responsive websites, Android & iOS mobile apps, custom software, e-commerce, and #1 Google local SEO.",
    localIntro:
      "Headquartered in Gajuwaka, Visakhapatnam (Vizag), Gateway Webs has helped startups, industrial suppliers, hospitals, logistics leaders, real estate developers, and retail brands across Vizag scale online with fast engineering and measurable search visibility.",
    nearbyAreas: [
      "Gajuwaka",
      "MVP Colony",
      "Dwaraka Nagar",
      "Madhurawada",
      "Seethammadhara",
      "Anakapalli",
      "NAD Junction",
      "Rushikonda",
    ],
    nearestOfficeTitle: "Visakhapatnam Headquarters",
    nearestOfficeAddress:
      "# 8-2-30/2, Near Visakha Eye Hospital, Opp. Panthulu Gari Meda, Old Gajuwaka, Gajuwaka, Visakhapatnam, Andhra Pradesh - 530026",
    nearestOfficePhone: "+91 93911 15006",
    nearestOfficePhoneHref: "tel:+919391115006",
    serviceHighlights: buildCityServices("Visakhapatnam"),
    faqs: buildCityFaqs("Visakhapatnam", "Andhra Pradesh"),
    seoTitle:
      "Web Development, App Development & SEO Company in Vizag (Visakhapatnam)",
    seoDescription:
      "Leading website development, mobile app development (Android & iOS), custom software, e-commerce, and SEO agency headquartered in Visakhapatnam (Vizag).",
    seoKeywords: [
      "web development in Vizag",
      "website development company in Visakhapatnam",
      "app development in Vizag",
      "mobile app developers Visakhapatnam",
      "software development company Vizag",
      "SEO services Visakhapatnam",
      "web design Gajuwaka Vizag",
      "digital marketing agency Visakhapatnam",
    ],
  },
  {
    slug: "srikakulam",
    city: "Srikakulam",
    shortName: "Srikakulam",
    state: "Andhra Pradesh",
    country: "IN",
    regionTag: "North Coastal AP",
    heroTitle:
      "Website Development, Mobile App Dev & Digital Growth in Srikakulam",
    heroSubtitle:
      "Empowering businesses, hospitals, schools, builders, and entrepreneurs across Srikakulam with modern websites, Android/iOS mobile apps, custom software, and local SEO.",
    localIntro:
      "Gateway Webs partners closely with growing businesses, educational campuses, healthcare centers, agricultural suppliers, and retailers across Srikakulam to build fast, search-ranked websites, mobile applications, and automated business software.",
    nearbyAreas: [
      "Srikakulam Town",
      "Palasa",
      "Narasannapeta",
      "Tekkali",
      "Amadalavalasa",
      "Rajam",
    ],
    nearestOfficeTitle: "Served Directly From Visakhapatnam HQ",
    nearestOfficeAddress:
      "# 8-2-30/2, Near Visakha Eye Hospital, Opp. Panthulu Gari Meda, Old Gajuwaka, Visakhapatnam - 530026",
    nearestOfficePhone: "+91 93911 15006",
    nearestOfficePhoneHref: "tel:+919391115006",
    serviceHighlights: buildCityServices("Srikakulam"),
    faqs: buildCityFaqs("Srikakulam", "Andhra Pradesh"),
    seoTitle:
      "Website Development, App Development & SEO Company in Srikakulam",
    seoDescription:
      "Best website design, full-stack web development, Android & iOS mobile app development, custom software, and local SEO services in Srikakulam, Andhra Pradesh.",
    seoKeywords: [
      "web development in Srikakulam",
      "website design company Srikakulam",
      "app development in Srikakulam",
      "mobile app development Srikakulam",
      "software company Srikakulam",
      "SEO services Srikakulam",
      "digital marketing Srikakulam",
    ],
  },
  {
    slug: "vizianagaram",
    city: "Vizianagaram",
    shortName: "Vizianagaram",
    state: "Andhra Pradesh",
    country: "IN",
    regionTag: "North Coastal AP",
    heroTitle:
      "Website Development, Mobile Apps & SEO Company in Vizianagaram",
    heroSubtitle:
      "Helping businesses, schools, healthcare clinics, and retail enterprises in Vizianagaram grow online with fast websites, apps, and local SEO.",
    localIntro:
      "From educational institutions and healthcare providers to growing traders in Vizianagaram, our nearby Visakhapatnam engineering team provides seamless consultations, modern websites, mobile apps, and local search growth.",
    nearbyAreas: [
      "Vizianagaram Town",
      "Bobbili",
      "Cheepurupalli",
      "Salur",
      "Gajapathinagaram",
      "Kothavalasa",
    ],
    nearestOfficeTitle: "Served From Visakhapatnam HQ (45 mins away)",
    nearestOfficeAddress:
      "# 8-2-30/2, Near Visakha Eye Hospital, Opp. Panthulu Gari Meda, Old Gajuwaka, Visakhapatnam - 530026",
    nearestOfficePhone: "+91 93911 15006",
    nearestOfficePhoneHref: "tel:+919391115006",
    serviceHighlights: buildCityServices("Vizianagaram"),
    faqs: buildCityFaqs("Vizianagaram", "Andhra Pradesh"),
    seoTitle: "Website, App Development & SEO Services in Vizianagaram",
    seoDescription:
      "Professional website design, web development, mobile app development, SEO, e-commerce, and digital marketing services in Vizianagaram, Andhra Pradesh.",
    seoKeywords: [
      "web development Vizianagaram",
      "website design Vizianagaram",
      "app development Vizianagaram",
      "SEO services Vizianagaram",
      "digital marketing Vizianagaram",
    ],
  },
  {
    slug: "kakinada",
    city: "Kakinada",
    shortName: "Kakinada",
    state: "Andhra Pradesh",
    country: "IN",
    regionTag: "Branch Office • Godavari Region",
    heroTitle:
      "Website Design, App Development & SEO Solutions in Kakinada",
    heroSubtitle:
      "Work directly with Gateway Webs' Kakinada regional office for modern websites, mobile apps, custom software, e-commerce stores, and result-driven SEO.",
    localIntro:
      "With our dedicated regional office in Valasapakala, Kakinada, Gateway Webs delivers hands-on website engineering, mobile apps, branding, and marketing solutions to East Godavari's industrial, maritime, retail, and hospitality businesses.",
    nearbyAreas: [
      "Valasapakala",
      "Bhanugudi Junction",
      "Sarpavaram",
      "Jagannaickpur",
      "Samalkot",
      "Peddapuram",
    ],
    nearestOfficeTitle: "Kakinada Regional Office",
    nearestOfficeAddress:
      "# 3-285, Gangaraju Nagar, Road No. 4, Valasapakala, Kakinada, Andhra Pradesh - 533005",
    nearestOfficePhone: "+91 70136 81229",
    nearestOfficePhoneHref: "tel:+917013681229",
    serviceHighlights: buildCityServices("Kakinada"),
    faqs: buildCityFaqs("Kakinada", "Andhra Pradesh"),
    seoTitle:
      "Website, App Development & Digital Marketing Company in Kakinada",
    seoDescription:
      "Gateway Webs Kakinada branch delivers custom website design, web development, mobile apps, SEO, and digital marketing across East Godavari.",
    seoKeywords: [
      "web development Kakinada",
      "website design Kakinada",
      "app development Kakinada",
      "SEO company Kakinada",
      "digital marketing Kakinada",
    ],
  },
  {
    slug: "rajahmundry",
    city: "Rajahmundry",
    shortName: "Rajahmundry",
    state: "Andhra Pradesh",
    country: "IN",
    regionTag: "Godavari Corridor",
    heroTitle:
      "Website Development, Mobile Apps & Digital Marketing in Rajahmundry",
    heroSubtitle:
      "Modern websites, nursery & agribusiness catalogs, mobile apps, event showcases, and local Google SEO tailored for Rajahmundry and East Godavari brands.",
    localIntro:
      "Supported closely by our nearby Kakinada branch, Gateway Webs has built live client platforms across East Godavari including nurseries, wedding event brands, healthcare centers, and commercial traders in Rajahmundry.",
    nearbyAreas: [
      "Danavaipeta",
      "Kadiyam",
      "Morampudi",
      "Lalacheruvu",
      "Dowleswaram",
      "Kovvur",
    ],
    nearestOfficeTitle: "Served From Nearby Kakinada Office",
    nearestOfficeAddress:
      "# 3-285, Gangaraju Nagar, Road No. 4, Valasapakala, Kakinada, Andhra Pradesh - 533005",
    nearestOfficePhone: "+91 70136 81229",
    nearestOfficePhoneHref: "tel:+917013681229",
    serviceHighlights: buildCityServices("Rajahmundry"),
    faqs: buildCityFaqs("Rajahmundry", "Andhra Pradesh"),
    seoTitle: "Website Design, App Dev & SEO Company in Rajahmundry",
    seoDescription:
      "Custom website design, mobile apps, e-commerce stores, event portals, and digital marketing in Rajahmundry & East Godavari by Gateway Webs.",
    seoKeywords: [
      "web development Rajahmundry",
      "website design Rajahmundry",
      "app development Rajahmundry",
      "SEO services Rajahmundry",
    ],
  },
  {
    slug: "vijayawada",
    city: "Vijayawada",
    shortName: "Vijayawada",
    state: "Andhra Pradesh",
    country: "IN",
    regionTag: "Central Coastal AP",
    heroTitle:
      "Website Design, Mobile Apps, E-Commerce & SEO in Vijayawada",
    heroSubtitle:
      "Powering Vijayawada and Amaravati corridor businesses with scalable web applications, mobile apps, healthcare portals, real estate platforms, and Google Ads.",
    localIntro:
      "As a thriving commercial, healthcare, and education hub, Vijayawada businesses demand fast, trustworthy digital experiences. Gateway Webs crafts custom web, mobile, software, and SEO solutions tailored to Central AP's competitive markets.",
    nearbyAreas: [
      "Benz Circle",
      "MG Road",
      "Patamata",
      "Gollapudi",
      "Guntur Corridor",
      "Mangalagiri",
    ],
    nearestOfficeTitle: "Regional AP Support Desk",
    nearestOfficeAddress:
      "Serving Vijayawada & Amaravati directly via our Visakhapatnam & Kakinada teams",
    nearestOfficePhone: "+91 93911 15006",
    nearestOfficePhoneHref: "tel:+919391115006",
    serviceHighlights: buildCityServices("Vijayawada"),
    faqs: buildCityFaqs("Vijayawada", "Andhra Pradesh"),
    seoTitle:
      "Website, App Development & Digital Marketing Company in Vijayawada",
    seoDescription:
      "Professional website design, web development, mobile apps, e-commerce, and SEO services for businesses in Vijayawada, Andhra Pradesh.",
    seoKeywords: [
      "web development Vijayawada",
      "website design Vijayawada",
      "mobile app development Vijayawada",
      "SEO agency Vijayawada",
    ],
  },
  {
    slug: "hyderabad",
    city: "Hyderabad",
    shortName: "Hyderabad",
    state: "Telangana",
    country: "IN",
    regionTag: "Branch Office • Telangana",
    heroTitle:
      "Website Development, Mobile Apps, Custom Software & SEO in Hyderabad",
    heroSubtitle:
      "Connect with Gateway Webs' Hyderabad hub in Kukatpally for Next.js web platforms, Android & iOS mobile apps, SaaS/CRM software, and scalable SEO.",
    localIntro:
      "Operating out of Kukatpally, Hyderabad, Gateway Webs partners with technology startups, clinics, real estate developers, D2C brands, and B2B firms across Hyderabad's fast-paced business ecosystem.",
    nearbyAreas: [
      "Kukatpally",
      "Pragathi Nagar",
      "HITEC City",
      "Madhapur",
      "Gachibowli",
      "Ameerpet",
      "Banjara Hills",
      "Miyapur",
    ],
    nearestOfficeTitle: "Hyderabad Regional Office",
    nearestOfficeAddress:
      "# Adithya Homes, Aditya Nagar, Pragathi Nagar Road, Kukatpally, Hyderabad, Telangana - 500072",
    nearestOfficePhone: "+91 70136 81229",
    nearestOfficePhoneHref: "tel:+917013681229",
    serviceHighlights: buildCityServices("Hyderabad"),
    faqs: buildCityFaqs("Hyderabad", "Telangana"),
    seoTitle:
      "Website, Mobile App & Software Development Company in Hyderabad",
    seoDescription:
      "Gateway Webs Kukatpally, Hyderabad delivers Next.js web development, Android & iOS mobile apps, custom software, e-commerce, and SEO services.",
    seoKeywords: [
      "web development company Hyderabad",
      "mobile app development Hyderabad",
      "software development company Hyderabad",
      "website design Kukatpally Hyderabad",
      "SEO agency Hyderabad",
    ],
  },
  {
    slug: "secunderabad",
    city: "Secunderabad",
    shortName: "Secunderabad",
    state: "Telangana",
    country: "IN",
    regionTag: "Twin Cities • Telangana",
    heroTitle:
      "Website Design, Mobile Apps & Digital Marketing in Secunderabad",
    heroSubtitle:
      "Dedicated web design, mobile applications, e-commerce storefronts, Google Ads, and SEO services tailored for businesses across Secunderabad and the Twin Cities.",
    localIntro:
      "Served seamlessly from our Hyderabad office, Gateway Webs builds reliable websites, B2B catalogs, medical portals, and local digital marketing campaigns for established retailers and service firms in Secunderabad.",
    nearbyAreas: [
      "Paradise",
      "Begumpet",
      "Trimulgherry",
      "Sainikpuri",
      "Tarnaka",
      "Alwal",
      "Uppal",
    ],
    nearestOfficeTitle: "Served From Hyderabad Office",
    nearestOfficeAddress:
      "# Adithya Homes, Aditya Nagar, Pragathi Nagar Road, Kukatpally, Hyderabad, Telangana - 500072",
    nearestOfficePhone: "+91 70136 81229",
    nearestOfficePhoneHref: "tel:+917013681229",
    serviceHighlights: buildCityServices("Secunderabad"),
    faqs: buildCityFaqs("Secunderabad", "Telangana"),
    seoTitle: "Website Design, App Dev & SEO Company in Secunderabad",
    seoDescription:
      "Professional website design, web development, mobile apps, e-commerce, and digital marketing services for businesses in Secunderabad, Telangana.",
    seoKeywords: [
      "web development Secunderabad",
      "website design Secunderabad",
      "app development Secunderabad",
      "SEO company Secunderabad",
    ],
  },
  {
    slug: "global",
    city: "Global & International",
    shortName: "Global Remote Delivery",
    state: "Worldwide",
    country: "Global",
    regionTag: "USA • UK • UAE • Singapore • Australia",
    heroTitle:
      "Global Website Development, Mobile App & Custom Software Agency",
    heroSubtitle:
      "World-class Next.js web engineering, React Native & Flutter mobile apps, custom SaaS software, and international SEO delivered across USA, UK, UAE, Singapore, and Australia.",
    localIntro:
      "Gateway Webs partners with international founders, digital agencies, healthcare groups, and SaaS teams worldwide—delivering senior full-stack engineering, modern UI/UX design, mobile applications, and technical SEO with crisp timezone overlap and transparent agile milestones.",
    nearbyAreas: [
      "United States",
      "United Kingdom",
      "UAE & Dubai",
      "Singapore",
      "Australia",
      "Canada",
      "Pan-India Remote",
    ],
    nearestOfficeTitle: "Global Engineering HQ (Visakhapatnam & Hyderabad)",
    nearestOfficeAddress:
      "Coordinated worldwide across USA, UK, UAE, Singapore, and Australian timezones from our Visakhapatnam & Hyderabad centers",
    nearestOfficePhone: "+91 93911 15006",
    nearestOfficePhoneHref: "tel:+919391115006",
    serviceHighlights: buildCityServices("Global Markets"),
    faqs: [
      {
        question:
          "How does Gateway Webs collaborate with international clients in the USA, UK, UAE, and Singapore?",
        answer:
          "We run structured agile sprints with weekly staging demos, Slack/WhatsApp/Zoom check-ins scheduled around your local timezone, clean Git workflows, and transparent milestone deliverables.",
      },
      {
        question:
          "What global software, web, and mobile app stacks do you specialize in?",
        answer:
          "We specialize in Next.js, React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, React Native, Flutter, native iOS/Android, Shopify, Stripe/Razorpay integrations, and international technical SEO.",
      },
      {
        question:
          "Do you offer international technical SEO and multi-region search strategy?",
        answer:
          "Yes. We architect hreflang structures, fast global edge hosting, Schema.org knowledge graphs, and topic clusters built to rank globally across Google and AI search engines.",
      },
    ],
    seoTitle:
      "Global Website, Mobile App & Software Development Agency | Gateway Webs",
    seoDescription:
      "World-class full-stack website development, Android & iOS mobile apps, custom SaaS software, and global technical SEO agency serving USA, UK, UAE, Singapore, India & worldwide.",
    seoKeywords: [
      "global web development agency",
      "best website development company",
      "mobile app development agency worldwide",
      "custom software development company",
      "Next.js engineering agency",
      "React Native and Flutter app development",
      "technical SEO agency worldwide",
    ],
  },
];

export function getLocationBySlug(slug: string): LocationData | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}
