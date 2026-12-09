import type { FAQItem } from "./site";

export interface LocationData {
  slug: string;
  city: string;
  shortName: string;
  state: string;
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
}

function buildCityServices(city: string) {
  return [
    {
      title: `Website Design in ${city}`,
      description: `Modern, mobile-responsive, and conversion-focused business websites crafted for growing companies in ${city}.`,
    },
    {
      title: `Web Development in ${city}`,
      description: `Custom Next.js, PHP, WordPress, and dynamic web portals engineered around your business goals in ${city}.`,
    },
    {
      title: `SEO Services in ${city}`,
      description: `Technical SEO, local Google Maps optimization, and high-intent keyword rankings tailored for ${city} searches.`,
    },
    {
      title: `Digital Marketing in ${city}`,
      description: `Google Ads (PPC), Meta campaigns, and full-funnel growth marketing driving qualified leads across ${city}.`,
    },
    {
      title: `E-Commerce Development in ${city}`,
      description: `Complete online stores with product catalogs, UPI/card payment gateways, and effortless order management.`,
    },
    {
      title: `Mobile App Development in ${city}`,
      description: `Custom Android, iOS, and cross-platform mobile applications designed for businesses serving ${city}.`,
    },
    {
      title: `Domain & Web Hosting in ${city}`,
      description: `Reliable SSD hosting, domain registration, SSL certificates, business email setup, and backups.`,
    },
    {
      title: `Website Redesign & Care in ${city}`,
      description: `Upgrade outdated websites for faster mobile performance, refreshed UI, and ongoing security care.`,
    },
  ];
}

function buildCityFaqs(city: string, state: string): FAQItem[] {
  return [
    {
      question: `Why choose Gateway Webs for website development in ${city}?`,
      answer: `Gateway Webs combines 10+ years of experience, 150+ delivered projects, local regional understanding across ${state}, and dedicated direct support to build fast, SEO-ready websites tailored to ${city} businesses.`,
    },
    {
      question: `Do you provide local SEO and Google Maps ranking services in ${city}?`,
      answer: `Yes. We optimize your website's technical SEO, city landing content, and Google Business Profile so nearby customers searching in ${city} discover your business first.`,
    },
    {
      question: `Can you meet in person or work remotely with clients in ${city}?`,
      answer: `Yes. With offices in Visakhapatnam, Kakinada, and Hyderabad plus responsive phone/video/WhatsApp collaboration, we support businesses across ${city} smoothly from kickoff to post-launch care.`,
    },
    {
      question: `Do you develop e-commerce stores and mobile apps for ${city} businesses?`,
      answer: `Yes. We build custom online shopping portals with UPI/card payment gateways as well as Android and iOS mobile applications.`,
    },
    {
      question: `How can I get a website quote in ${city}?`,
      answer: `Call us directly on +91 93911 15006, message on WhatsApp, or submit the Contact enquiry form with your business goals for a free estimate.`,
    },
  ];
}

export const LOCATIONS: LocationData[] = [
  {
    slug: "visakhapatnam",
    city: "Visakhapatnam",
    shortName: "Visakhapatnam (Vizag)",
    state: "Andhra Pradesh",
    regionTag: "Headquarters • Coastal AP",
    heroTitle: "Website Design, SEO & IT Solutions in Visakhapatnam",
    heroSubtitle:
      "Partner with Gateway Webs' Visakhapatnam headquarters for responsive business websites, e-commerce platforms, mobile apps, and top Google rankings.",
    localIntro:
      "Headquartered in Gajuwaka, Visakhapatnam, Gateway Webs has helped startups, industrial suppliers, hospitals, logistics providers, and retail brands across Vizag establish high-performing digital presences.",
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
      "# 8-2-30/2, Near Visakha Eye Hospital, Opp. Panthulu Gari Meda, Old Gajuwaka, Gajuwaka, Andhra Pradesh - 530026",
    nearestOfficePhone: "+91 93911 15006",
    nearestOfficePhoneHref: "tel:+919391115006",
    serviceHighlights: buildCityServices("Visakhapatnam"),
    faqs: buildCityFaqs("Visakhapatnam", "Andhra Pradesh"),
    seoTitle: "Website Design & SEO Company in Visakhapatnam (Vizag) | Gateway Webs",
    seoDescription:
      "Trusted website design, custom web development, e-commerce, mobile apps, and local SEO company headquartered in Visakhapatnam (Vizag).",
  },
  {
    slug: "vizianagaram",
    city: "Vizianagaram",
    shortName: "Vizianagaram",
    state: "Andhra Pradesh",
    regionTag: "North Coastal AP",
    heroTitle: "Website Development & SEO Company in Vizianagaram",
    heroSubtitle:
      "Helping businesses, schools, healthcare clinics, and retail enterprises in Vizianagaram grow online with modern websites and digital marketing.",
    localIntro:
      "From educational institutions and healthcare providers to growing traders in Vizianagaram, our nearby Visakhapatnam engineering team provides seamless consultations, modern websites, and local search growth.",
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
    seoTitle: "Website Design & SEO Services in Vizianagaram | Gateway Webs",
    seoDescription:
      "Professional website design, web development, SEO, e-commerce, and digital marketing services for businesses in Vizianagaram, Andhra Pradesh.",
  },
  {
    slug: "srikakulam",
    city: "Srikakulam",
    shortName: "Srikakulam",
    state: "Andhra Pradesh",
    regionTag: "North Coastal AP",
    heroTitle: "Website Development & Digital Growth in Srikakulam",
    heroSubtitle:
      "Empowering businesses, hospitals, builders, and local entrepreneurs across Srikakulam with affordable, high-converting websites and Google visibility.",
    localIntro:
      "Gateway Webs serves emerging businesses, educational campuses, agricultural suppliers, and healthcare clinics across Srikakulam with reliable websites, e-commerce platforms, and local SEO.",
    nearbyAreas: [
      "Srikakulam Town",
      "Palasa",
      "Narasannapeta",
      "Tekkali",
      "Amadalavalasa",
      "Rajam",
    ],
    nearestOfficeTitle: "Served From Visakhapatnam HQ",
    nearestOfficeAddress:
      "# 8-2-30/2, Near Visakha Eye Hospital, Opp. Panthulu Gari Meda, Old Gajuwaka, Visakhapatnam - 530026",
    nearestOfficePhone: "+91 93911 15006",
    nearestOfficePhoneHref: "tel:+919391115006",
    serviceHighlights: buildCityServices("Srikakulam"),
    faqs: buildCityFaqs("Srikakulam", "Andhra Pradesh"),
    seoTitle: "Website Design & SEO Company in Srikakulam | Gateway Webs",
    seoDescription:
      "Custom website design, web development, e-commerce, and digital marketing services for businesses in Srikakulam, Andhra Pradesh.",
  },
  {
    slug: "kakinada",
    city: "Kakinada",
    shortName: "Kakinada",
    state: "Andhra Pradesh",
    regionTag: "Branch Office • Godavari Region",
    heroTitle: "Website Design, SEO & IT Solutions in Kakinada",
    heroSubtitle:
      "Work directly with Gateway Webs' Kakinada regional office for modern websites, industrial portals, e-commerce stores, and result-driven SEO.",
    localIntro:
      "With our dedicated regional office in Valasapakala, Kakinada, Gateway Webs delivers hands-on website engineering, branding, and marketing solutions to East Godavari's industrial, maritime, retail, and hospitality businesses.",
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
    seoTitle: "Website Design & Digital Marketing Company in Kakinada | Gateway Webs",
    seoDescription:
      "Gateway Webs Kakinada branch delivers custom website design, web development, SEO, mobile apps, and digital marketing across East Godavari.",
  },
  {
    slug: "rajahmundry",
    city: "Rajahmundry",
    shortName: "Rajahmundry",
    state: "Andhra Pradesh",
    regionTag: "Godavari Corridor",
    heroTitle: "Website Development & Digital Marketing in Rajahmundry",
    heroSubtitle:
      "Modern websites, nursery & agribusiness catalogs, event showcases, and local Google SEO tailored for Rajahmundry and East Godavari brands.",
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
    seoTitle: "Website Design & SEO Company in Rajahmundry | Gateway Webs",
    seoDescription:
      "Custom website design, e-commerce stores, event portals, and digital marketing in Rajahmundry & East Godavari by Gateway Webs.",
  },
  {
    slug: "vijayawada",
    city: "Vijayawada",
    shortName: "Vijayawada",
    state: "Andhra Pradesh",
    regionTag: "Central Coastal AP",
    heroTitle: "Website Design, E-Commerce & SEO in Vijayawada",
    heroSubtitle:
      "Powering Vijayawada and Amaravati corridor businesses with scalable web applications, healthcare portals, real estate platforms, and Google Ads.",
    localIntro:
      "As a thriving commercial, healthcare, and education hub, Vijayawada businesses demand fast, trustworthy digital experiences. Gateway Webs crafts custom web, mobile, and SEO solutions tailored to Central AP's competitive markets.",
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
    seoTitle: "Website Design & Digital Marketing Company in Vijayawada | Gateway Webs",
    seoDescription:
      "Professional website design, web development, e-commerce, and SEO services for businesses in Vijayawada, Andhra Pradesh.",
  },
  {
    slug: "hyderabad",
    city: "Hyderabad",
    shortName: "Hyderabad",
    state: "Telangana",
    regionTag: "Branch Office • Telangana",
    heroTitle: "Website Development, Apps & Growth Marketing in Hyderabad",
    heroSubtitle:
      "Connect with Gateway Webs' Hyderabad hub in Kukatpally for high-performance websites, custom software, mobile apps, and scalable SEO.",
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
    seoTitle: "Website Design, Mobile Apps & SEO in Hyderabad | Gateway Webs",
    seoDescription:
      "Gateway Webs Kukatpally, Hyderabad delivers custom web development, Next.js apps, e-commerce, mobile apps, and SEO services.",
  },
  {
    slug: "secunderabad",
    city: "Secunderabad",
    shortName: "Secunderabad",
    state: "Telangana",
    regionTag: "Twin Cities • Telangana",
    heroTitle: "Website Design & Digital Marketing in Secunderabad",
    heroSubtitle:
      "Dedicated web design, e-commerce storefronts, Google Ads, and SEO services tailored for businesses across Secunderabad and the Twin Cities.",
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
    seoTitle: "Website Design & SEO Company in Secunderabad | Gateway Webs",
    seoDescription:
      "Professional website design, web development, e-commerce, and digital marketing services for businesses in Secunderabad, Telangana.",
  },
];

export function getLocationBySlug(slug: string): LocationData | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}
