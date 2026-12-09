export interface OfficeLocation {
  id: string;
  city: string;
  state: string;
  badge: string;
  address: string;
  pincode: string;
  phone: string;
  phoneHref: string;
  email: string;
  altEmail: string;
  mapQuery: string;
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
  quote: string;
  rating: number;
  projectType: string;
  initials: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: "Gateway Webs",
  legalName: "Gateway Webs IT Solutions",
  tagline: "Website Design, SEO & Digital Marketing Company India",
  domain: "https://gatewaywebs.com",
  foundedYear: 2016,
  experienceYears: "10+",
  projectsCount: "150+",
  clientsCount: "150+",
  industriesCount: "10+",
  citiesCount: "8+",
  ratingValue: "4.9/5",
  primaryPhone: "+91 93911 15006",
  primaryPhoneHref: "tel:+919391115006",
  secondaryPhone: "+91 70136 81229",
  secondaryPhoneHref: "tel:+917013681229",
  primaryEmail: "info@gatewaywebs.com",
  secondaryEmail: "gatewaywebs.com@gmail.com",
  whatsappNumber: "919391115006",
  whatsappUrl:
    "https://wa.me/919391115006?text=Hello%20Gateway%20Webs%2C%20I%20am%20interested%20in%20your%20services.%20Please%20share%20more%20details.",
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
    badge: "Headquarters",
    address:
      "# 8-2-30/2, Near Visakha Eye Hospital, Opp. Panthulu Gari Meda, Old Gajuwaka, Gajuwaka",
    pincode: "530026",
    phone: "+91 93911 15006",
    phoneHref: "tel:+919391115006",
    email: "info@gatewaywebs.com",
    altEmail: "gatewaywebs.com@gmail.com",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Old+Gajuwaka+Visakhapatnam+Andhra+Pradesh+530026",
    slug: "visakhapatnam",
  },
  {
    id: "kakinada",
    city: "Kakinada",
    state: "Andhra Pradesh",
    badge: "Coastal AP Hub",
    address: "# 3-285, Gangaraju Nagar, Road No. 4, Valasapakala, Kakinada",
    pincode: "533005",
    phone: "+91 70136 81229",
    phoneHref: "tel:+917013681229",
    email: "info@gatewaywebs.com",
    altEmail: "gatewaywebs.com@gmail.com",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Valasapakala+Kakinada+Andhra+Pradesh+533005",
    slug: "kakinada",
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    state: "Telangana",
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
    slug: "hyderabad",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "G. Vijay Kumar",
    role: "Founder, Chairman & CEO",
    image: "/images/team/boss.jpeg",
    highlight: "Leadership & Digital Strategy",
    bio: "Committed to delivering high-quality, customer-focused digital solutions across website design, custom software, e-commerce, SEO, and growth marketing that generate lasting business results.",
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
    bio: "Leads client discovery, strategic consultations, and growth partnerships—helping startups and established businesses choose the right web and digital marketing roadmap.",
  },
  {
    name: "Bharati",
    role: "Full Stack Developer",
    image: "/images/team/bharati.jpeg",
    highlight: "Front-End & Back-End Engineering",
    bio: "Specializes in responsive front-end interfaces and scalable back-end architectures, building fast, reliable, user-friendly web applications tailored to real client workflows.",
  },
];

export const CHAIRMAN_MESSAGE = {
  eyebrow: "Chairman's Message",
  name: "G. Vijay Kumar",
  title: "Founder, Chairman & CEO — Gateway Webs",
  paragraphs: [
    "At Gateway Webs, our mission is to help businesses grow through thoughtful website design, technical SEO, digital marketing, branding, e-commerce systems, and dependable ongoing care that deliver measurable outcomes.",
    "We are committed to pairing clean engineering with creative clarity—listening carefully to every client's goals and transforming them into fast, trustworthy online experiences.",
    "Thank you for trusting Gateway Webs as your digital technology partner. Together, let's build a stronger digital future for your business.",
  ],
};

export const VISION_AND_MISSION = {
  vision: {
    title: "Our Vision",
    description:
      "To become a trusted digital technology partner across India by crafting innovative, scalable, and user-focused platforms that empower businesses to achieve lasting online growth.",
  },
  mission: {
    title: "Our Mission",
    description:
      "To deliver high-quality websites, custom software, mobile applications, e-commerce stores, SEO, and digital marketing strategies that create measurable commercial value for every client.",
  },
};

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Experienced IT Expertise",
    description:
      "Over 10 years of hands-on delivery across business websites, custom web apps, e-commerce, mobile apps, and search marketing.",
  },
  {
    title: "Customized Business Solutions",
    description:
      "Every layout, integration, and campaign is structured around your exact industry workflows—never cookie-cutter templates.",
  },
  {
    title: "Modern, SEO-Ready Engineering",
    description:
      "Clean, responsive, mobile-first architecture engineered for Core Web Vitals, search visibility, and high visitor conversion.",
  },
  {
    title: "Transparent & Reliable Support",
    description:
      "Clear communication from requirement analysis to launch, backed by 24/7 technical assistance and proactive maintenance.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Surya Teja Patnala",
    role: "Food Takeaway Business Owner",
    quote:
      "Thank you Vijay garu—I had an excellent experience working with Gateway Webs for my food takeaway business. The designs were professional, creative, and perfectly suited to my brand.",
    rating: 5,
    projectType: "Brand & Web Design",
    initials: "SP",
  },
  {
    name: "Arun Roy",
    role: "Enterprise Business Owner",
    quote:
      "I had a great experience with Gateway Webs. Their team is professional, responsive, and delivers high-quality website design at an affordable price. They understood my requirements perfectly and delivered on time.",
    rating: 5,
    projectType: "Corporate Website",
    initials: "AR",
  },
  {
    name: "Maheshwari Neerati",
    role: "Small Business Founder",
    quote:
      "Really happy with the website design and ongoing support. They listened carefully to every requirement and completed the work smoothly from start to launch. Would strongly recommend.",
    rating: 5,
    projectType: "Business Website & Care",
    initials: "MN",
  },
  {
    name: "Avugaddi Sailadevi",
    role: "Service Business Director",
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
      "Gateway Webs provides Website Design, Website Development, E-Commerce Development, Mobile App Development, Custom Software Development (CRM/ERP/Billing), Technical & Local SEO, Google Ads (PPC), Social Media Marketing, Graphic Design & Branding, Domain & Hosting, and ongoing Website Maintenance.",
  },
  {
    question: "Do you build mobile-responsive and SEO-friendly websites?",
    answer:
      "Yes. Every website we build is engineered mobile-first so it adapts cleanly across smartphones, tablets, laptops, and desktops, with semantic HTML, fast page speeds, clean metadata, and structured schemas built for Google rankings.",
  },
  {
    question: "Do you provide dedicated SEO and digital marketing services?",
    answer:
      "Yes. We run full-funnel search and social campaigns including technical SEO audits, on-page optimization, local Google Business Profile rankings, Google Ads (PPC), Meta Ads, and social media management.",
  },
  {
    question: "Can you develop custom software for business operations?",
    answer:
      "Absolutely. Beyond marketing websites, we engineer custom business software including CRM portals, inventory tracking systems, billing applications, HR dashboards, and automated workflow tools.",
  },
  {
    question: "Do you build Android and iOS mobile applications?",
    answer:
      "Yes. We design and develop native Android, iOS, and cross-platform mobile applications with intuitive UI/UX, secure API backends, and complete Play Store / App Store launch guidance.",
  },
  {
    question: "Do you offer ongoing website maintenance and security care?",
    answer:
      "Yes. Our maintenance plans cover content updates, security monitoring, malware protection, automated cloud backups, speed tuning, bug resolution, and dependable technical support.",
  },
  {
    question: "Which cities and regions do you serve?",
    answer:
      "With physical offices in Visakhapatnam, Kakinada, and Hyderabad, we actively serve clients across Andhra Pradesh, Telangana (including Vijayawada, Rajahmundry, Vizianagaram, Srikakulam, and Secunderabad), pan-India, and international businesses.",
  },
  {
    question: "How can I request a project quote or free consultation?",
    answer:
      "You can submit our project enquiry form on the Contact page, chat directly on WhatsApp at +91 93911 15006, or email info@gatewaywebs.com—our team typically responds within a few business hours.",
  },
];
