import type { FAQItem } from "./site";

export type ServiceCategory =
  | "Web & E-Commerce"
  | "Apps & Software"
  | "SEO & Growth"
  | "Design & Cloud Care";

export interface ServiceSolutionCard {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  summary: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  highlights: string[];
  solutionsHeading: string;
  solutionsSubheading: string;
  solutions: ServiceSolutionCard[];
  techOrTypesHeading: string;
  techOrTypesSubheading: string;
  techOrTypes: { title: string; description: string }[];
  whyHeading: string;
  whyPoints: { title: string; description: string }[];
  processHeading: string;
  processSteps: ServiceProcessStep[];
  faqs: FAQItem[];
  seoTitle: string;
  seoDescription: string;
}

export const SERVICES: ServiceData[] = [
  {
    slug: "website-design",
    title: "Website Design",
    shortTitle: "Website Design",
    category: "Web & E-Commerce",
    eyebrow: "Creative Web Solutions",
    heroTitle: "Create a website your customers trust instantly.",
    heroSubtitle:
      "Modern, responsive, conversion-focused website designs crafted to elevate your brand credibility across desktop, tablet, and mobile.",
    summary:
      "Responsive, human-centered business websites, corporate portals, and high-converting landing pages tailored to your brand.",
    overviewHeading: "Websites that make your business stand out",
    overviewParagraphs: [
      "Your website is often the very first interaction prospective customers have with your company. At Gateway Webs, we blend clean visual hierarchy, crisp typography, intuitive navigation, and fast responsiveness so visitors understand your value within seconds.",
      "Our design workflow starts with your brand identity, target audience, competitors, and conversion goals—resulting in modern business websites, corporate portals, and campaign landing pages engineered for measurable growth.",
    ],
    highlights: [
      "100% Mobile-Responsive Across Every Screen",
      "SEO-Structured Semantic Layouts & Speed",
      "Custom Brand Typography & Visual Identity",
      "Conversion-First Enquiry & Lead Capture Flows",
    ],
    solutionsHeading: "Websites we design",
    solutionsSubheading:
      "Tailored layouts built for startups, growing SMEs, corporate organizations, and service providers.",
    solutions: [
      {
        title: "Business Websites",
        description:
          "Clean multi-page company websites showcasing your core services, credibility, case studies, and lead enquiry channels.",
      },
      {
        title: "Corporate Portals",
        description:
          "Authoritative enterprise and institutional web presences built to communicate scale, trust, and clear investor/client journeys.",
      },
      {
        title: "E-Commerce Storefronts",
        description:
          "High-clarity product galleries, category navigation, wishlist flows, and friction-free checkout experiences.",
      },
      {
        title: "Campaign Landing Pages",
        description:
          "Focused, fast-loading landing pages engineered for Google Ads, Meta campaigns, product launches, and lead generation.",
      },
      {
        title: "Portfolio & Showcase Sites",
        description:
          "Visual-forward digital showcases for agencies, architects, photographers, consultants, and creative professionals.",
      },
      {
        title: "Website Redesign & Refresh",
        description:
          "Transform dated, slow, or non-responsive websites into clean modern experiences without losing SEO equity.",
      },
    ],
    techOrTypesHeading: "Our design approach",
    techOrTypesSubheading:
      "Every design decision prioritizes visual clarity, usability, and speed.",
    techOrTypes: [
      {
        title: "Responsive Fluid Grids",
        description: "Pixel-crisp layouts adapting seamlessly from 360px phones to wide monitors.",
      },
      {
        title: "SEO-Friendly Architecture",
        description: "Clear heading hierarchy, clean URLs, and schema-ready sections out of the box.",
      },
      {
        title: "Intuitive Navigation",
        description: "Zero-friction menu structures helping visitors find answers and contact you fast.",
      },
      {
        title: "Performance Discipline",
        description: "Lightweight assets, optimized media, and smooth GPU-friendly interactions.",
      },
    ],
    whyHeading: "More than aesthetics—designed for real enquiries",
    whyPoints: [
      {
        title: "Mobile First Experience",
        description: "Over 70% of local searches in India happen on mobile—every layout is tested mobile-first.",
      },
      {
        title: "SEO Ready Foundation",
        description: "Structured cleanly so Google indexes your services, cities, and brand pages accurately.",
      },
      {
        title: "Secure & Reliable Builds",
        description: "Hardened forms, SSL readiness, and clean production standards.",
      },
      {
        title: "Dedicated Ongoing Care",
        description: "Fast design updates, seasonal banners, and feature additions whenever you need them.",
      },
    ],
    processHeading: "How we design & launch your website",
    processSteps: [
      {
        step: "01",
        title: "Requirement Analysis",
        description: "We study your business model, audience, local competitors, and conversion priorities.",
      },
      {
        step: "02",
        title: "Wireframing & Visual Direction",
        description: "We architect page hierarchy, clear CTAs, typography, and brand-aligned visual components.",
      },
      {
        step: "03",
        title: "Responsive UI Build",
        description: "Approved designs are translated into clean, fast, mobile-responsive pages.",
      },
      {
        step: "04",
        title: "Cross-Device QA & Speed",
        description: "We test every form, link, breakpoint, and browser for flawless performance.",
      },
      {
        step: "05",
        title: "Launch & Ongoing Support",
        description: "We deploy to production, verify analytics & indexing, and provide continuous care.",
      },
    ],
    faqs: [
      {
        question: "How long does it take to design a business website?",
        answer:
          "A standard responsive business website typically takes 1 to 2 weeks from content & requirement sign-off, while custom multi-service portals or e-commerce builds take 3 to 5 weeks.",
      },
      {
        question: "Will my website look great on mobile phones and tablets?",
        answer:
          "Yes. Every website we design is tested across mobile viewports, tablets, laptops, and large desktop monitors so typography, buttons, and menus remain effortless to use.",
      },
      {
        question: "Can you redesign my existing outdated website?",
        answer:
          "Yes. We regularly modernize older websites while preserving existing URL paths, redirects, and search engine rankings.",
      },
      {
        question: "Are your website designs SEO-friendly?",
        answer:
          "Yes. Semantic HTML tags, fast asset loading, clean URL slugs, and meta tags are built into the foundation of every design.",
      },
    ],
    seoTitle: "Website Design Company | Custom Responsive UI/UX & Web Design | Gateway Webs",
    seoDescription:
      "Award-grade responsive website design agency serving Visakhapatnam (Vizag), Srikakulam, Hyderabad, India & global clients. Fast, conversion-first web design.",
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    category: "Web & E-Commerce",
    eyebrow: "Full-Stack Engineering",
    heroTitle: "Powerful, fast & secure web development.",
    heroSubtitle:
      "We engineer dynamic websites, custom PHP & Next.js applications, and scalable CMS platforms built around your real operational workflows.",
    summary:
      "Custom dynamic websites, Next.js web apps, PHP/MySQL engineering, WordPress, and bespoke business portals.",
    overviewHeading: "Engineering reliable platforms that scale with your business",
    overviewParagraphs: [
      "A great business website needs reliable engineering beneath the surface. Gateway Webs builds clean, maintainable, and high-speed web applications tailored to startups, service companies, institutions, and enterprises.",
      "Whether you need a custom Next.js web application, dynamic PHP & MySQL portal, WordPress CMS, or custom CRM/booking integration, we choose the right technology stack for long-term stability.",
    ],
    highlights: [
      "Clean, Maintainable Front-End & Back-End Code",
      "Dynamic Admin Dashboards & Custom CMS",
      "API, Payment, CRM & WhatsApp Integrations",
      "Core Web Vitals & Security Best Practices",
    ],
    solutionsHeading: "Development capabilities",
    solutionsSubheading:
      "End-to-end engineering from front-end interaction to secure database architecture.",
    solutions: [
      {
        title: "Custom Web Applications",
        description:
          "Tailored portals, booking engines, enquiry management panels, and internal workflows built to fit your business.",
      },
      {
        title: "Next.js & Modern React Frontends",
        description:
          "Ultra-fast server-rendered web experiences with top-tier SEO performance and fluid navigation.",
      },
      {
        title: "PHP & MySQL Dynamic Sites",
        description:
          "Proven, cost-effective server-side systems with custom admin panels for managing products, blogs, and leads.",
      },
      {
        title: "CMS & WordPress Development",
        description:
          "Easy-to-update content management setups empowering your team to publish pages and posts effortlessly.",
      },
      {
        title: "API & Third-Party Integrations",
        description:
          "Seamless integration with Razorpay, Stripe, WhatsApp Business, Google Maps, SMS gateways, and CRM tools.",
      },
      {
        title: "Custom Business Software",
        description:
          "Billing systems, inventory trackers, lead pipelines, and HR portals designed for everyday operational speed.",
      },
    ],
    techOrTypesHeading: "Technologies we build with",
    techOrTypesSubheading:
      "Selecting proven modern technologies aligned with performance, security, and maintainability.",
    techOrTypes: [
      {
        title: "Next.js, React & TypeScript",
        description: "Modern component architecture, instant routing, and clean static/server rendering.",
      },
      {
        title: "HTML5, CSS3 & Tailwind CSS",
        description: "Crisp accessible markup and precision responsive styling across every device.",
      },
      {
        title: "PHP, Node.js & MySQL",
        description: "Reliable server logic, relational data integrity, and fast API endpoints.",
      },
      {
        title: "WordPress & Custom CMS",
        description: "Clean editorial dashboards for effortless content, portfolio, and blog updates.",
      },
    ],
    whyHeading: "Why partner with our engineering team",
    whyPoints: [
      {
        title: "Business-First Architecture",
        description: "Every module is scoped around measurable lead generation or workflow efficiency.",
      },
      {
        title: "Custom Functionality",
        description: "Need dynamic calculators, multi-step quotes, or role portals? We build them cleanly.",
      },
      {
        title: "Clean Maintainable Code",
        description: "Well-structured components and schemas so future updates remain fast and economical.",
      },
      {
        title: "Transparent Milestones",
        description: "Regular staging demos and clear communication throughout every sprint.",
      },
    ],
    processHeading: "Our 6-step development lifecycle",
    processSteps: [
      {
        step: "01",
        title: "Requirement Analysis",
        description: "Define user roles, core features, data models, and third-party integrations.",
      },
      {
        step: "02",
        title: "Architecture & Planning",
        description: "Plan URL hierarchy, database schemas, and modular UI architecture.",
      },
      {
        step: "03",
        title: "Frontend Engineering",
        description: "Build accessible, responsive interfaces with crisp interactive states.",
      },
      {
        step: "04",
        title: "Backend & Integrations",
        description: "Implement server APIs, admin controls, security validation, and database queries.",
      },
      {
        step: "05",
        title: "Comprehensive QA Testing",
        description: "Validate forms, error handling, edge cases, mobile breakpoints, and load speed.",
      },
      {
        step: "06",
        title: "Deployment & Support",
        description: "Smooth production launch with SSL, monitoring, and long-term technical backing.",
      },
    ],
    faqs: [
      {
        question: "Which technologies do you use for website development?",
        answer:
          "Depending on your goals and budget, we build with Next.js/React, TypeScript, Tailwind CSS, PHP, MySQL, Node.js, and WordPress/custom CMS backends.",
      },
      {
        question: "Can I update pages, products, or blog posts myself after launch?",
        answer:
          "Yes. We build clean admin dashboards or CMS workflows so your team can update text, photos, portfolio items, and blogs without writing code.",
      },
      {
        question: "Do you integrate payment gateways and WhatsApp notifications?",
        answer:
          "Yes. We integrate Indian and global payment gateways (such as Razorpay, Cashfree, and Stripe), WhatsApp enquiry triggers, and automated email alerts.",
      },
      {
        question: "Do you provide source code ownership and ongoing support?",
        answer:
          "Yes—you receive full ownership of your website along with dependable maintenance and feature enhancement plans.",
      },
    ],
    seoTitle: "Website Development Company | Next.js, React & Full-Stack Web Apps | Gateway Webs",
    seoDescription:
      "Top full-stack website development agency building fast Next.js, React, PHP & WordPress web platforms for startups and enterprises in Vizag, Srikakulam, Hyderabad, India & worldwide.",
  },
  {
    slug: "ecommerce-development",
    title: "E-Commerce Development",
    shortTitle: "E-Commerce Development",
    category: "Web & E-Commerce",
    eyebrow: "Online Store Solutions",
    heroTitle: "Build, launch & scale your online store.",
    heroSubtitle:
      "Secure, mobile-friendly e-commerce storefronts with fast product discovery, clean checkout, payment gateways, and effortless order management.",
    summary:
      "High-converting online stores with inventory control, Razorpay/UPI checkout, customer accounts, and mobile-first UX.",
    overviewHeading: "Turn your retail catalog into a 24/7 digital storefront",
    overviewParagraphs: [
      "Selling online requires trust, clarity, and speed. Gateway Webs engineers e-commerce platforms that make browsing effortless on mobile phones while giving your team total control over inventory, pricing, offers, and orders.",
      "From single-brand D2C boutiques to multi-category wholesale and B2B catalogs, we set up product variations, coupons, GST-ready invoicing, shipping workflows, and secure UPI/card/netbanking checkouts.",
    ],
    highlights: [
      "Friction-Free Mobile Shopping & Cart Experience",
      "UPI, Card & Netbanking Payment Gateway Setup",
      "Smart Filters, Search, Wishlists & Reviews",
      "Order, Inventory & Coupon Admin Control",
    ],
    solutionsHeading: "Everything your online store needs",
    solutionsSubheading:
      "Built-in e-commerce capabilities engineered to boost conversions and simplify daily fulfillment.",
    solutions: [
      {
        title: "Structured Product Catalogs",
        description:
          "Showcase categories, size/color variants, high-res galleries, and clear specs with instant loading.",
      },
      {
        title: "Smart Search & Filters",
        description:
          "Help buyers narrow down products by price, category, availability, and attributes in milliseconds.",
      },
      {
        title: "Secure Multi-Mode Checkout",
        description:
          "Seamless integration with Razorpay, PhonePe, UPI, cards, wallets, and Cash-on-Delivery workflows.",
      },
      {
        title: "Customer Accounts & Order Tracking",
        description:
          "Self-serve login portals for saved addresses, wishlists, order history, and repeat purchases.",
      },
      {
        title: "Discounts, Coupons & Combos",
        description:
          "Run seasonal promo codes, festive discounts, free shipping thresholds, and bundle offers effortlessly.",
      },
      {
        title: "Verified Reviews & Trust Signals",
        description:
          "Build buyer confidence with star ratings, customer feedback, and transparent return/delivery policies.",
      },
    ],
    techOrTypesHeading: "E-commerce formats we build",
    techOrTypesSubheading:
      "Flexible storefronts engineered for retail brands, wholesalers, and specialty marketplaces.",
    techOrTypes: [
      {
        title: "D2C Brand Stores",
        description: "Story-driven retail storefronts optimized for Meta & Google shopping ads.",
      },
      {
        title: "Grocery & Local Delivery",
        description: "Fast neighborhood ordering flows with slot scheduling and WhatsApp alerts.",
      },
      {
        title: "B2B Wholesale Portals",
        description: "Bulk MOQ pricing, tiered dealer catalogs, and instant quote/invoice generation.",
      },
      {
        title: "Multi-Category Retail",
        description: "Scalable catalogs handling hundreds to thousands of SKUs smoothly.",
      },
    ],
    whyHeading: "Designed for buyer confidence & store speed",
    whyPoints: [
      {
        title: "Customized Store Architecture",
        description: "Built around your product taxonomy and delivery rules—never rigid presets.",
      },
      {
        title: "Mobile-First Checkout",
        description: "Thumb-friendly add-to-cart and streamlined 2-step checkout minimizing cart abandonment.",
      },
      {
        title: "SEO-Friendly Product Pages",
        description: "Clean product slugs, meta tags, and schema markup driving free organic shopping traffic.",
      },
      {
        title: "Reliable Ongoing Support",
        description: "Help with festive sale banners, catalog updates, backups, and scaling.",
      },
    ],
    processHeading: "How we launch your online store",
    processSteps: [
      {
        step: "01",
        title: "Catalog & Business Analysis",
        description: "Map your SKUs, tax rules, shipping zones, and payment preferences.",
      },
      {
        step: "02",
        title: "Storefront UX Planning",
        description: "Design intuitive category navigation, product detail pages, and cart drawer.",
      },
      {
        step: "03",
        title: "Store Build & Payment Setup",
        description: "Develop responsive storefront, admin dashboard, and verified payment gateway hooks.",
      },
      {
        step: "04",
        title: "Product & Shipping Configuration",
        description: "Upload initial products, pricing, coupons, and courier/delivery zones.",
      },
      {
        step: "05",
        title: "End-to-End Checkout Testing",
        description: "Verify live test orders, email confirmations, inventory updates, and mobile flows.",
      },
      {
        step: "06",
        title: "Launch & Growth Support",
        description: "Go live smoothly with ongoing technical backing and SEO/ads readiness.",
      },
    ],
    faqs: [
      {
        question: "Which payment gateways can you integrate into my store?",
        answer:
          "We support Razorpay, Cashfree, Paytm, PhonePe, Stripe, and PayPal—supporting UPI, credit/debit cards, netbanking, and Cash on Delivery.",
      },
      {
        question: "Can I manage products, inventory, and orders easily?",
        answer:
          "Yes. Every e-commerce website comes with a clear admin panel where you can add/edit products, update stock, track order statuses, and manage discount coupons.",
      },
      {
        question: "Is the store optimized for mobile shoppers?",
        answer:
          "Yes. We design mobile-first product grids, sticky checkout bars, and lightweight image loading for smooth shopping even on 4G mobile networks.",
      },
      {
        question: "Can you integrate WhatsApp order notifications?",
        answer:
          "Yes. We can configure instant WhatsApp order enquiry options or automated order alerts alongside email notifications.",
      },
    ],
    seoTitle: "E-Commerce Website Development Company India | Gateway Webs",
    seoDescription:
      "Launch a fast, secure, mobile-friendly e-commerce store with Gateway Webs—custom product catalogs, UPI/card payment gateways, and order management.",
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    shortTitle: "SEO Services",
    category: "SEO & Growth",
    eyebrow: "Search Engine Optimization",
    heroTitle: "Rank higher on Google & capture high-intent leads.",
    heroSubtitle:
      "Data-backed technical SEO, local Google Business optimization, keyword strategy, and on-page content improvements built for long-term organic growth.",
    summary:
      "Technical SEO, on-page optimization, local city rankings, and content strategy to bring qualified organic traffic.",
    overviewHeading: "SEO strategies that put your business in front of active buyers",
    overviewParagraphs: [
      "Ranking on the first page of Google connects your business with customers who are already actively searching for your products or services. Unlike temporary ad spend, strong SEO compounds month after month.",
      "Our SEO specialists combine technical site health, smart keyword mapping, local Andhra Pradesh & Telangana search authority, and clean on-page optimization to turn search impressions into consistent phone calls and enquiries.",
    ],
    highlights: [
      "Comprehensive Technical SEO & Speed Audit",
      "High-Intent Local & National Keyword Research",
      "On-Page Headings, Meta & Schema Markup",
      "Google Business Profile & Local Map Pack Growth",
    ],
    solutionsHeading: "Complete search optimization pillars",
    solutionsSubheading:
      "Balanced white-hat SEO execution addressing technical crawlability, content relevance, and authority.",
    solutions: [
      {
        title: "Technical SEO Audits",
        description:
          "Fix crawl errors, broken links, indexing gaps, canonical tags, XML sitemaps, and Core Web Vitals.",
      },
      {
        title: "Keyword & Competitor Research",
        description:
          "Uncover exact high-intent buyer keywords across your services and target cities.",
      },
      {
        title: "On-Page Optimization",
        description:
          "Refine page titles, meta descriptions, headings, internal linking, and image alt attributes.",
      },
      {
        title: "Local SEO & Google Maps",
        description:
          "Optimize your Google Business Profile, local citations, and city landing pages for regional dominance.",
      },
      {
        title: "Quality Link Building",
        description:
          "Build trustworthy niche citations and authoritative editorial backlinks safely.",
      },
      {
        title: "Search Console & Analytics Tracking",
        description:
          "Clear monthly reporting on keyword movements, organic clicks, impressions, and lead conversions.",
      },
    ],
    techOrTypesHeading: "Why organic search matters",
    techOrTypesSubheading:
      "Sustainable visibility that builds brand trust and reduces long-term customer acquisition costs.",
    techOrTypes: [
      {
        title: "Higher Search Visibility",
        description: "Show up prominently when customers search for your services in your city or pan-India.",
      },
      {
        title: "Targeted Buyer Traffic",
        description: "Attract visitors with active purchase intent rather than cold interruptions.",
      },
      {
        title: "Stronger Brand Credibility",
        description: "Top organic search placement instantly builds confidence compared to unranked competitors.",
      },
      {
        title: "Compounding ROI",
        description: "Unlike paid ads that stop when paused, strong pages continue bringing leads 24/7.",
      },
    ],
    whyHeading: "White-hat clarity with transparent reporting",
    whyPoints: [
      {
        title: "Zero Spam Tactics",
        description: "100% Google-compliant optimization designed for resilient rankings across algorithm updates.",
      },
      {
        title: "Local Market Fluency",
        description: "Deep experience ranking businesses across Visakhapatnam, Kakinada, Vijayawada, and Hyderabad.",
      },
      {
        title: "Conversion-Aware SEO",
        description: "We don't chase vanity traffic—we optimize pages so visitors call, WhatsApp, or submit forms.",
      },
      {
        title: "Clear Monthly Reporting",
        description: "Track rankings, organic sessions, and Google Search Console gains clearly.",
      },
    ],
    processHeading: "Our structured 4-step SEO workflow",
    processSteps: [
      {
        step: "01",
        title: "Deep Website & Competitor Audit",
        description: "Inspect speed, indexing, broken links, and what top-ranking competitors do better.",
      },
      {
        step: "02",
        title: "Keyword & Content Mapping",
        description: "Assign high-intent commercial keywords cleanly to dedicated service and city pages.",
      },
      {
        step: "03",
        title: "On-Page, Technical & Local Execution",
        description: "Optimize code, schema, copy, internal links, and local citations systematically.",
      },
      {
        step: "04",
        title: "Monitor, Refine & Scale",
        description: "Track Search Console trends, build authority, and expand winning pages continuously.",
      },
    ],
    faqs: [
      {
        question: "How long does SEO take to show noticeable results?",
        answer:
          "Local SEO and technical fixes often improve visibility within 4 to 8 weeks, while competitive regional and national keyword rankings steadily compound over 3 to 6 months.",
      },
      {
        question: "Do you optimize Google Business Profile (Google Maps)?",
        answer:
          "Yes. Local Map Pack optimization, category tuning, citations, and review guidance are core parts of our local SEO service.",
      },
      {
        question: "Can you optimize an existing website built elsewhere?",
        answer:
          "Yes. We audit and optimize existing websites across WordPress, custom PHP, Next.js, Shopify, and HTML setups.",
      },
      {
        question: "Do you provide monthly SEO progress reports?",
        answer:
          "Yes. You receive transparent updates covering keyword ranking changes, traffic metrics, technical improvements, and next-month priorities.",
      },
    ],
    seoTitle: "SEO Services & Technical Search Agency | Global & Local SEO Experts | Gateway Webs",
    seoDescription:
      "Rank #1 on Google and AI search engines with Gateway Webs SEO—technical audits, Schema.org, Core Web Vitals, and local SEO in Vizag, Srikakulam, Hyderabad, India & globally.",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    category: "SEO & Growth",
    eyebrow: "Full-Funnel Growth",
    heroTitle: "Grow your brand & leads with measurable digital marketing.",
    heroSubtitle:
      "Multi-channel online marketing combining search visibility, paid advertising, social engagement, and conversion optimization tailored to your budget.",
    summary:
      "Integrated SEO, PPC, social media campaigns, and performance marketing built to generate qualified customer leads.",
    overviewHeading: "Connect with your customers everywhere they search and scroll",
    overviewParagraphs: [
      "Modern buyers discover brands on Instagram, verify credibility on Google Search, read reviews, and click WhatsApp or enquiry forms within minutes. A disconnected marketing effort leaves conversions on the table.",
      "Gateway Webs crafts cohesive digital marketing strategies tailored to your margins, geography, and audience—turning ad spend and content into measurable enquiries and brand authority.",
    ],
    highlights: [
      "Audience-Targeted Search & Social Campaigns",
      "Consistent Lead Generation & Funnel Tracking",
      "Creative Ad Copy & Scroll-Stopping Visuals",
      "Data-Driven Budget Optimization",
    ],
    solutionsHeading: "Digital marketing channels we manage",
    solutionsSubheading:
      "Unified campaign execution across search, social, display, and retention touchpoints.",
    solutions: [
      {
        title: "Search Engine Optimization (SEO)",
        description: "Capture steady, high-intent organic traffic on Google for your core services.",
      },
      {
        title: "Google Ads & PPC",
        description: "Instant visibility for commercial search terms with disciplined cost-per-lead control.",
      },
      {
        title: "Social Media Marketing",
        description: "Build community trust and brand recall across Instagram, Facebook, LinkedIn, and YouTube.",
      },
      {
        title: "Performance Ad Campaigns",
        description: "Lead-generation forms, WhatsApp click campaigns, and retargeting funnels on Meta & Google.",
      },
      {
        title: "Content & Brand Messaging",
        description: "Persuasive landing page copy, blog articles, and campaign creatives that resonate.",
      },
      {
        title: "Analytics & ROI Reporting",
        description: "Clear tracking of clicks, calls, form submissions, and cost per acquisition.",
      },
    ],
    techOrTypesHeading: "Why digital marketing drives faster scale",
    techOrTypesSubheading:
      "Precision targeting and live measurement beat traditional guesswork.",
    techOrTypes: [
      {
        title: "Targeted City & Audience Reach",
        description: "Show your offer precisely to buyers in your target cities, age groups, and interests.",
      },
      {
        title: "Measurable Campaign Performance",
        description: "Every impression, click, call, and enquiry is tracked so budgets shift to winners.",
      },
      {
        title: "Multi-Channel Synergy",
        description: "Combine SEO authority with instant PPC leads and social retargeting.",
      },
      {
        title: "Flexible Budgets",
        description: "Scale campaigns steadily from starter local budgets to regional domination.",
      },
    ],
    whyHeading: "Strategy rooted in real business outcomes",
    whyPoints: [
      {
        title: "Aligned With Sales Goals",
        description: "We measure success by qualified phone calls, WhatsApp chats, and enquiries—not vanity likes.",
      },
      {
        title: "In-House Creative & Web Team",
        description: "Ads, graphics, and landing pages work seamlessly under one roof.",
      },
      {
        title: "Continuous Optimization",
        description: "Weekly A/B creative testing and keyword refinement keep acquisition costs sharp.",
      },
      {
        title: "Transparent Reporting",
        description: "Honest insights on campaign health, conversion cost, and scaling opportunities.",
      },
    ],
    processHeading: "Our strategic marketing cadence",
    processSteps: [
      {
        step: "01",
        title: "Research & Audit",
        description: "Study your ideal customer, margins, past campaigns, and regional competitor ads.",
      },
      {
        step: "02",
        title: "Channel & Funnel Strategy",
        description: "Select the highest-ROI mix of SEO, Google Ads, Meta Ads, and landing pages.",
      },
      {
        step: "03",
        title: "Creative & Campaign Launch",
        description: "Produce creatives, configure conversion tracking, and deploy targeted campaigns.",
      },
      {
        step: "04",
        title: "Analyze & Scale",
        description: "Monitor CPA, prune weak placements, and scale profitable ad sets every week.",
      },
    ],
    faqs: [
      {
        question: "What digital marketing services does Gateway Webs offer?",
        answer:
          "We provide SEO, Google Ads (PPC), social media marketing, Facebook & Instagram paid ads, content marketing, email marketing, and conversion optimization.",
      },
      {
        question: "Can digital marketing help generate local leads quickly?",
        answer:
          "Yes. Targeted Google Search Ads and Meta lead/WhatsApp campaigns can start bringing qualified local enquiries within days of launch, while SEO builds lasting organic demand.",
      },
      {
        question: "How do you measure digital marketing results?",
        answer:
          "We track relevant commercial metrics including website traffic, click-through rates, phone calls, WhatsApp clicks, form leads, and cost per conversion.",
      },
      {
        question: "Can you tailor a plan for small business budgets?",
        answer:
          "Yes. We design practical starter plans focused on high-intent channels before scaling into broader brand awareness.",
      },
    ],
    seoTitle: "Digital Marketing Services in India | SEO, PPC & Social Growth",
    seoDescription:
      "Grow your business online with Gateway Webs digital marketing services—SEO, Google Ads, social media marketing, and lead generation campaigns.",
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    shortTitle: "Social Media Marketing",
    category: "SEO & Growth",
    eyebrow: "Social Brand Growth",
    heroTitle: "Build an unforgettable brand presence on social media.",
    heroSubtitle:
      "Consistent creative posts, reels, brand storytelling, and targeted Meta & LinkedIn ad campaigns that convert attention into loyal customers.",
    summary:
      "Creative content calendars, reels, audience engagement, and targeted social ad campaigns across major platforms.",
    overviewHeading: "Connect authentically with your audience where they spend time daily",
    overviewParagraphs: [
      "Social media is where modern customers check whether a brand is active, trustworthy, and worth contacting. Irregular or low-effort posting weakens brand perception.",
      "Gateway Webs plans monthly content calendars, designs cohesive visuals, writes crisp captions, and runs targeted paid campaigns across Instagram, Facebook, LinkedIn, and YouTube to turn followers into enquiries.",
    ],
    highlights: [
      "Monthly Custom Content & Posting Calendars",
      "Cohesive Brand-Aligned Visual Creatives",
      "Targeted Facebook & Instagram Lead Ads",
      "Engagement, Reach & Lead Reporting",
    ],
    solutionsHeading: "Platforms we manage & grow",
    solutionsSubheading:
      "Tailored content formats and campaign strategies matched to each social platform.",
    solutions: [
      {
        title: "Instagram Marketing",
        description:
          "Cohesive visual grids, carousel explainers, short-form reel direction, and local discovery hashtags.",
      },
      {
        title: "Facebook Brand & Lead Campaigns",
        description:
          "Community page management, festive promotions, and hyper-local lead generation ads.",
      },
      {
        title: "LinkedIn B2B Presence",
        description:
          "Professional executive positioning, service highlights, and B2B decision-maker outreach.",
      },
      {
        title: "YouTube Channel & Video Promotion",
        description:
          "Thumbnail branding, video SEO descriptions, and targeted video discovery campaigns.",
      },
      {
        title: "Paid Social Advertising",
        description:
          "Precision audience targeting, lookalike retargeting, and direct WhatsApp/form lead funnels.",
      },
      {
        title: "Festive & Seasonal Campaigns",
        description:
          "Timely brand creatives for regional festivals, product launches, and special business offers.",
      },
    ],
    techOrTypesHeading: "What makes social marketing work",
    techOrTypesSubheading:
      "Consistency, sharp creative craft, and audience alignment.",
    techOrTypes: [
      {
        title: "Brand Consistency",
        description: "Unified typography, colors, and voice across every post and story.",
      },
      {
        title: "Visual Storytelling",
        description: "Turning technical services into clear, engaging carousels and infographics.",
      },
      {
        title: "Targeted Paid Boosts",
        description: "Putting your best offers directly in front of nearby buyers.",
      },
      {
        title: "Monthly Insights",
        description: "Tracking reach, saves, profile visits, clicks, and generated leads.",
      },
    ],
    whyHeading: "Creative clarity paired with lead generation",
    whyPoints: [
      {
        title: "Done-For-You Content",
        description: "We handle ideation, copywriting, graphic design, and scheduling.",
      },
      {
        title: "Industry-Specific Angles",
        description: "From healthcare & real estate to retail and local services, we speak your buyers' language.",
      },
      {
        title: "Fast WhatsApp & Funnel Hooks",
        description: "Every paid campaign connects smoothly to your website or WhatsApp enquiry flow.",
      },
      {
        title: "Zero Generic Templates",
        description: "Custom visuals built around your logo, photos, and unique value proposition.",
      },
    ],
    processHeading: "Our social growth workflow",
    processSteps: [
      {
        step: "01",
        title: "Brand & Audience Research",
        description: "Audit existing profiles, define visual tone, and map competitor benchmarks.",
      },
      {
        step: "02",
        title: "Content Calendar & Strategy",
        description: "Plan weekly educational, trust-building, and promotional post pillars.",
      },
      {
        step: "03",
        title: "Design, Copy & Publishing",
        description: "Produce custom graphics, captions, hashtags, and publish on schedule.",
      },
      {
        step: "04",
        title: "Promote & Optimize",
        description: "Run targeted ads on high-performing posts and refine monthly performance.",
      },
    ],
    faqs: [
      {
        question: "Which social media platforms do you manage?",
        answer:
          "We manage Instagram, Facebook, LinkedIn, YouTube, and X/Twitter depending on where your target customers are most active.",
      },
      {
        question: "Do you create both graphic designs and captions?",
        answer:
          "Yes. Our package includes custom graphic creatives, persuasive captions, targeted hashtags, and scheduled publishing.",
      },
      {
        question: "Can you run paid Instagram and Facebook lead ads?",
        answer:
          "Yes. We configure pixel/conversion tracking, custom audiences, ad creatives, and instant lead forms or WhatsApp ad funnels.",
      },
      {
        question: "How often will you post on my business accounts?",
        answer:
          "Posting cadence (typically 3 to 5 times weekly plus stories) is tailored to your plan, campaign calendar, and industry goals.",
      },
    ],
    seoTitle: "Social Media Marketing Agency India | Instagram, Facebook & LinkedIn",
    seoDescription:
      "Grow brand awareness and customer leads with Gateway Webs social media marketing—content creation, reels, and targeted social ads.",
  },
  {
    slug: "google-ads",
    title: "Google Ads (PPC)",
    shortTitle: "Google Ads (PPC)",
    category: "SEO & Growth",
    eyebrow: "Paid Search Advertising",
    heroTitle: "Capture ready-to-buy customers with Google Ads.",
    heroSubtitle:
      "High-intent Search, Display, Shopping, and Remarketing campaigns engineered to maximize qualified calls and enquiries while protecting your ad budget.",
    summary:
      "Targeted Google Search, Display, and Local PPC campaigns managed for immediate high-intent lead generation.",
    overviewHeading: "Appear right at the top when customers search for what you sell",
    overviewParagraphs: [
      "When someone searches for a service on Google, they already have immediate intent. Poorly configured Google Ads waste budget on irrelevant clicks—well-structured PPC turns high-intent searches into phone calls and quotes the same week.",
      "Gateway Webs manages keyword research, negative keyword filtering, ad copy A/B testing, geo-fenced local targeting, and conversion tracking so every rupee works harder.",
    ],
    highlights: [
      "High-Intent Keyword & Negative Keyword Filtering",
      "City & Radius Geo-Targeted Ad Campaigns",
      "Conversion Tracking for Calls, Forms & WhatsApp",
      "Continuous Bid, Ad Copy & Quality Score Tuning",
    ],
    solutionsHeading: "Google advertising formats we manage",
    solutionsSubheading:
      "Full-spectrum Google Ads coverage matched to your sales cycle.",
    solutions: [
      {
        title: "Google Search Ads",
        description:
          "Appear at the top of Google results when buyers actively search for your core services.",
      },
      {
        title: "Local Call & Map Ads",
        description:
          "Drive direct phone calls and showroom/office visits from nearby high-intent searchers.",
      },
      {
        title: "Display Banner Campaigns",
        description:
          "Build brand visibility across millions of websites, news portals, and mobile apps.",
      },
      {
        title: "Google Shopping Ads",
        description:
          "Showcase product images, prices, and store ratings directly in search results for e-commerce.",
      },
      {
        title: "Smart Remarketing",
        description:
          "Re-engage past website visitors with tailored offers until they are ready to convert.",
      },
      {
        title: "Landing Page Alignment",
        description:
          "Match ad promises cleanly to fast conversion-focused landing pages for higher Quality Scores.",
      },
    ],
    techOrTypesHeading: "Built-in budget protection",
    techOrTypesSubheading:
      "Disciplined PPC management eliminates wasted ad clicks.",
    techOrTypes: [
      {
        title: "Negative Keyword Lists",
        description: "Block irrelevant searches like 'free', 'jobs', or 'DIY' from draining ad spend.",
      },
      {
        title: "Geo-Location Precision",
        description: "Target specific cities, districts, or kilometer radii around your offices.",
      },
      {
        title: "Ad Extensions",
        description: "Sitelinks, call buttons, and structured snippets boosting click-through rate.",
      },
      {
        title: "Transparent Analytics",
        description: "Track exact impressions, clicks, CPC, conversions, and cost per lead.",
      },
    ],
    whyHeading: "Focused on cost-per-lead, not vanity clicks",
    whyPoints: [
      {
        title: "Direct Account Ownership",
        description: "Full transparency into campaign performance and actual Google ad spend.",
      },
      {
        title: "Tight Ad Group Structure",
        description: "Relevant ads matched to specific keywords drive higher CTR and lower cost per click.",
      },
      {
        title: "Fast Campaign Launch",
        description: "Go from keyword research to active lead-generating ads within days.",
      },
      {
        title: "Weekly Bid Optimization",
        description: "Continuous search-term pruning and bid adjustments based on conversion data.",
      },
    ],
    processHeading: "Our 4-step PPC management process",
    processSteps: [
      {
        step: "01",
        title: "Keyword & Competitor Research",
        description: "Identify profitable buyer search terms, cost benchmarks, and negative keywords.",
      },
      {
        step: "02",
        title: "Campaign & Tracking Setup",
        description: "Configure structured ad groups, extensions, geo-targets, and conversion tags.",
      },
      {
        step: "03",
        title: "Launch & Ad Copy Testing",
        description: "Publish persuasive search/display ads and test multiple headline angles.",
      },
      {
        step: "04",
        title: "Optimize & Scale",
        description: "Review search terms weekly, pause non-converting clicks, and scale winners.",
      },
    ],
    faqs: [
      {
        question: "How quickly can Google Ads start generating leads?",
        answer:
          "Once campaigns are approved (usually within 24 hours), ads begin showing immediately—meaning enquiries can start arriving within the first few days.",
      },
      {
        question: "How much budget should I allocate to Google Ads?",
        answer:
          "Ideal daily budgets depend on your industry, target city, and keyword competition. We recommend a realistic starter budget during discovery and scale only once cost-per-lead is proven.",
      },
      {
        question: "Can I target only specific cities like Visakhapatnam or Hyderabad?",
        answer:
          "Yes. Google Ads lets us target exact cities, pin codes, or kilometer radii around your service areas.",
      },
      {
        question: "Do you provide detailed Google Ads performance reports?",
        answer:
          "Yes. You receive clear reports covering clicks, impressions, click-through rate (CTR), average CPC, conversions, and cost per conversion.",
      },
    ],
    seoTitle: "Google Ads & PPC Management Services India | Gateway Webs",
    seoDescription:
      "Generate immediate high-intent business leads with Gateway Webs Google Ads and PPC management—Search, Display, Shopping, and Local ads.",
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    shortTitle: "Graphic Design",
    category: "Design & Cloud Care",
    eyebrow: "Brand Identity & Visuals",
    heroTitle: "Make your brand memorable across digital & print.",
    heroSubtitle:
      "Logos, complete brand identities, social media creatives, brochures, packaging, and campaign graphics crafted with visual precision.",
    summary:
      "Memorable logo design, cohesive brand systems, social media kits, print brochures, and marketing collateral.",
    overviewHeading: "Visual design that communicates professionalism at a glance",
    overviewParagraphs: [
      "Strong visual identity builds immediate trust before a customer reads a single paragraph. Whether you are launching a new company or refreshing established collateral, inconsistent visuals undermine credibility.",
      "Gateway Webs delivers cohesive, high-resolution brand assets covering logo systems, color palettes, business cards, brochures, social media templates, event banners, and product packaging.",
    ],
    highlights: [
      "Original Custom Logos & Brand Style Guides",
      "High-Engagement Social Media Post Kits",
      "Print-Ready Brochures, Flyers & Stationery",
      "Source Vector Files (AI, SVG, PDF, PNG)",
    ],
    solutionsHeading: "Complete creative design services",
    solutionsSubheading:
      "Everything needed to present a unified, high-trust brand online and offline.",
    solutions: [
      {
        title: "Logo & Brand Identity",
        description:
          "Distinctive brand marks, typography pairings, and color systems built for lasting recognition.",
      },
      {
        title: "Social Media Creatives",
        description:
          "Scroll-stopping Instagram posts, ad banners, carousel decks, and YouTube thumbnails.",
      },
      {
        title: "Business Cards & Stationery",
        description:
          "Clean visiting cards, letterheads, envelopes, and ID badges reflecting your brand identity.",
      },
      {
        title: "Brochures, Flyers & Catalogs",
        description:
          "Structured corporate profiles, product catalogs, and promotional flyers ready for print or PDF.",
      },
      {
        title: "Banners, Hoardings & Posters",
        description:
          "Large-format outdoor banners, trade-show backdrops, and crisp digital hero artwork.",
      },
      {
        title: "Packaging & Label Design",
        description:
          "Distinctive retail box, pouch, and bottle label designs helping products stand out on shelves.",
      },
    ],
    techOrTypesHeading: "Design categories we deliver",
    techOrTypesSubheading:
      "Consistent visual excellence across every customer touchpoint.",
    techOrTypes: [
      {
        title: "Brand Identity",
        description: "Logo marks, icon suites, typography guidelines, and color palettes.",
      },
      {
        title: "Digital & Social",
        description: "Ad creatives, social kits, website banners, and presentation decks.",
      },
      {
        title: "Print Collateral",
        description: "CMYK print-ready brochures, tri-folds, menus, flyers, and business cards.",
      },
      {
        title: "Marketing Campaigns",
        description: "Launch posters, festive creatives, and promotional event signage.",
      },
    ],
    whyHeading: "Why thoughtful design pays off",
    whyPoints: [
      {
        title: "Instant First Impression",
        description: "Polished visuals elevate perceived product quality and company reliability.",
      },
      {
        title: "Consistent Brand Recall",
        description: "Unified styling across your website, Instagram, WhatsApp, and print collateral.",
      },
      {
        title: "Print & Digital Ready",
        description: "Delivered in proper RGB web formats and CMYK 300-DPI print-ready PDFs.",
      },
      {
        title: "Aligned With Existing Guidelines",
        description: "Already have a logo? We extend your existing brand colors and identity cleanly.",
      },
    ],
    processHeading: "From concept to polished brand files",
    processSteps: [
      {
        step: "01",
        title: "Discover",
        description: "Understand your brand personality, audience, industry benchmarks, and deliverables.",
      },
      {
        step: "02",
        title: "Concept",
        description: "Explore distinct visual directions, typography styles, and layout mockups.",
      },
      {
        step: "03",
        title: "Design & Refine",
        description: "Polish the chosen direction with crisp spacing, color contrast, and feedback revisions.",
      },
      {
        step: "04",
        title: "Deliver All Formats",
        description: "Hand over clean editable vectors, print-ready PDFs, and web-optimized PNG/SVGs.",
      },
    ],
    faqs: [
      {
        question: "Can you design a brand-new logo for my startup?",
        answer:
          "Yes. We create custom, original logos tailored to your business name, industry, and brand vision, delivered with vector source files.",
      },
      {
        question: "Do you provide print-ready files for brochures and cards?",
        answer:
          "Yes. All print collateral is delivered in high-resolution CMYK print-ready formats with proper bleed margins.",
      },
      {
        question: "Can you follow my existing brand colors and guidelines?",
        answer:
          "Yes. If you already have brand colors, fonts, or logos, we align every new creative strictly with your existing identity.",
      },
      {
        question: "Do you offer ongoing monthly graphic design for social media?",
        answer:
          "Yes. Many clients retain us for monthly packs of promotional posters, festival wishes, and product creatives.",
      },
    ],
    seoTitle: "Graphic Design & Branding Services India | Gateway Webs",
    seoDescription:
      "Creative graphic design services by Gateway Webs—custom logos, brand identity, brochures, packaging, and social media creatives across India.",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile App Development",
    category: "Apps & Software",
    eyebrow: "iOS, Android & Cross-Platform",
    heroTitle: "Build intuitive mobile apps your customers love daily.",
    heroSubtitle:
      "Custom Android, iOS, and cross-platform mobile applications featuring sleek UI/UX, secure cloud backends, and smooth Play Store & App Store launch.",
    summary:
      "User-friendly Android, iOS, and cross-platform mobile apps for commerce, bookings, education, and business workflows.",
    overviewHeading: "Turn your app idea into a fast, reliable mobile product",
    overviewParagraphs: [
      "A thoughtfully engineered mobile app puts your service directly in your customer's pocket—unlocking push notifications, frictionless repeat orders, real-time tracking, and stronger loyalty.",
      "Gateway Webs designs and develops custom Android, iOS, and cross-platform mobile apps built around intuitive user flows, secure API synchronization, and scalable backend databases.",
    ],
    highlights: [
      "Native Android, iOS & Cross-Platform Builds",
      "Clean, Thumb-Friendly Modern Mobile UI/UX",
      "Push Notifications, OTP Login & Payments",
      "Play Store & App Store Launch Support",
    ],
    solutionsHeading: "Mobile applications we engineer",
    solutionsSubheading:
      "Purpose-built mobile solutions tailored for startups, retail brands, and service enterprises.",
    solutions: [
      {
        title: "Android App Development",
        description:
          "High-performance Android applications engineered smoothly across India's diverse smartphone landscape.",
      },
      {
        title: "iOS App Development",
        description:
          "Polished iPhone and iPad experiences adhering cleanly to Apple Human Interface standards.",
      },
      {
        title: "Cross-Platform Apps",
        description:
          "Single-codebase React Native & Flutter apps shipping simultaneously to iOS and Android faster.",
      },
      {
        title: "E-Commerce & Delivery Apps",
        description:
          "Mobile shopping, food/grocery ordering, live order tracking, and instant UPI payments.",
      },
      {
        title: "Booking & Service Apps",
        description:
          "Appointment scheduling for clinics, salons, travel operators, home services, and real estate.",
      },
      {
        title: "Internal Business Apps",
        description:
          "Field-staff attendance, CRM lead updates, inventory scanning, and executive KPI dashboards.",
      },
    ],
    techOrTypesHeading: "Core app industries we serve",
    techOrTypesSubheading:
      "Tailored user experiences built around real-world customer journeys.",
    techOrTypes: [
      {
        title: "On-Demand & Delivery",
        description: "Customer app + delivery partner flow + live admin dispatch dashboard.",
      },
      {
        title: "E-Commerce Shopping",
        description: "Wishlist, cart sync, push offers, and seamless one-tap checkout.",
      },
      {
        title: "Education & LMS",
        description: "Video courses, quizzes, student attendance, and parent progress portals.",
      },
      {
        title: "Healthcare & Bookings",
        description: "Doctor slots, digital prescriptions, reports, and appointment alerts.",
      },
    ],
    whyHeading: "Engineered for retention, speed & security",
    whyPoints: [
      {
        title: "Intuitive UI/UX Flows",
        description: "Zero clutter—users reach core actions in 2 taps or fewer.",
      },
      {
        title: "Secure Backend Architecture",
        description: "Encrypted authentication, protected APIs, and safe handling of customer data.",
      },
      {
        title: "Unified Web + App Sync",
        description: "Manage mobile app content and orders from the same admin panel as your website.",
      },
      {
        title: "Post-Launch Care",
        description: "OS compatibility updates, analytics monitoring, and feature iterations.",
      },
    ],
    processHeading: "From app concept to Play Store launch",
    processSteps: [
      {
        step: "01",
        title: "Discovery & Scope",
        description: "Define core user personas, screen flows, APIs, and monetization model.",
      },
      {
        step: "02",
        title: "UI/UX Wireframes & Prototypes",
        description: "Design clean mobile screens and interactive flows before coding begins.",
      },
      {
        step: "03",
        title: "App & Backend Engineering",
        description: "Develop responsive mobile screens, cloud APIs, payments, and push alerts.",
      },
      {
        step: "04",
        title: "QA Testing & Store Release",
        description: "Test across real devices and guide Play Store & App Store submission.",
      },
    ],
    faqs: [
      {
        question: "Do you build apps for both Android and iOS?",
        answer:
          "Yes. We build native Android, native iOS, and cross-platform mobile apps (React Native / Flutter) depending on your timeline and budget.",
      },
      {
        question: "Can you integrate an existing website with a new mobile app?",
        answer:
          "Yes. We can connect your mobile app to your existing website database or e-commerce store so products, users, and orders stay synced.",
      },
      {
        question: "Do you help publish apps on Google Play Store and Apple App Store?",
        answer:
          "Yes. We prepare store builds, screenshots, privacy compliance assets, and guide you through the Play Store and App Store publishing review.",
      },
      {
        question: "Do you provide ongoing app updates and maintenance?",
        answer:
          "Yes. We offer ongoing maintenance plans covering OS upgrades, bug fixes, server monitoring, and new feature releases.",
      },
    ],
    seoTitle: "Mobile App Development Company | Android, iOS, Flutter & React Native | Gateway Webs",
    seoDescription:
      "World-class Android, iOS, React Native, and Flutter mobile app development agency serving Visakhapatnam (Vizag), Srikakulam, Hyderabad, India, and clients worldwide.",
  },
  {
    slug: "software-development",
    title: "Custom Software Development",
    shortTitle: "Software Development",
    category: "Apps & Software",
    eyebrow: "CRM, ERP, SaaS & Automation",
    heroTitle: "Engineer bespoke software built around your exact operations.",
    heroSubtitle:
      "Custom CRM portals, ERP systems, multi-tenant SaaS products, billing & inventory software, and secure API automation built for scale worldwide.",
    summary:
      "Custom business software, CRM/ERP platforms, SaaS engineering, GST billing, inventory tracking, and API workflow automation.",
    overviewHeading: "Replace fragmented spreadsheets with software you truly own",
    overviewParagraphs: [
      "Off-the-shelf software forces growing businesses into rigid workflows and rising per-seat subscription fees. Gateway Webs engineers tailored web and cloud software around your exact operational rules, approval layers, and reporting needs.",
      "Whether you run logistics across Visakhapatnam and Srikakulam, manage clinics, oversee real estate bookings, or launch a global SaaS startup, our software engineers build fast, secure platforms using Node.js, Next.js, TypeScript, PHP/Laravel, PostgreSQL, and AWS.",
    ],
    highlights: [
      "Custom CRM, ERP, Inventory & GST Billing Portals",
      "Multi-Tenant SaaS Product Architecture & Cloud APIs",
      "Role-Based Access Control & Audit-Ready Databases",
      "100% Source Code Ownership & Long-Term Scaling",
    ],
    solutionsHeading: "Custom software systems we engineer",
    solutionsSubheading:
      "Purpose-built operational platforms engineered for reliability, security, and speed.",
    solutions: [
      {
        title: "Custom CRM & Lead Pipelines",
        description:
          "Capture enquiries from websites, WhatsApp, and ads with automated follow-ups, staff assignment, and conversion reports.",
      },
      {
        title: "ERP & Operations Management",
        description:
          "Unify HR attendance, purchase orders, vendor billing, project milestones, and multi-branch reporting in one dashboard.",
      },
      {
        title: "SaaS Application Engineering",
        description:
          "Launch scalable subscription SaaS products with multi-tenancy, Stripe/Razorpay billing, analytics, and team permissions.",
      },
      {
        title: "Inventory & Warehouse Software",
        description:
          "Track stock levels, barcode/SKU movement, dealer pricing tiers, and low-stock alerts in real time.",
      },
      {
        title: "Billing & Invoicing Systems",
        description:
          "Automated GST invoices, quotation builders, payment reconciliation, and downloadable PDF statements.",
      },
      {
        title: "API & Legacy System Integration",
        description:
          "Connect payment gateways, WhatsApp Business APIs, shipping couriers, accounting tools, and mobile apps smoothly.",
      },
    ],
    techOrTypesHeading: "Our software engineering stack",
    techOrTypesSubheading:
      "Modern, proven technologies built for long-term maintainability and speed.",
    techOrTypes: [
      {
        title: "TypeScript, Next.js & Node.js",
        description: "Type-safe full-stack engineering for ultra-responsive cloud software portals.",
      },
      {
        title: "PHP / Laravel & REST APIs",
        description: "Battle-tested business backends with clean MVC structure and fast API endpoints.",
      },
      {
        title: "PostgreSQL, MySQL & MongoDB",
        description: "Indexed relational and document databases engineered for reliable reporting at scale.",
      },
      {
        title: "Cloud Hosting & Security",
        description: "Automated backups, encrypted credentials, role permissions, and zero-downtime deploys.",
      },
    ],
    whyHeading: "Software built for real teams—not unnecessary bloat",
    whyPoints: [
      {
        title: "100% Workflow Fit",
        description: "Every screen mirrors how your sales, operations, and finance teams actually work.",
      },
      {
        title: "Full Source Code Ownership",
        description: "Zero vendor lock-in or escalating per-user SaaS license surprises.",
      },
      {
        title: "Web + Mobile App Ready",
        description: "Shared API architecture so your Android/iOS field apps stay synced instantaneously.",
      },
      {
        title: "Dedicated Support Desk",
        description: "Ongoing feature upgrades, server monitoring, and direct access to our engineering team.",
      },
    ],
    processHeading: "How we architect and deliver custom software",
    processSteps: [
      {
        step: "01",
        title: "Workflow Discovery & Mapping",
        description: "Audit current spreadsheets, bottlenecks, user roles, and integration requirements.",
      },
      {
        step: "02",
        title: "Database & UI Architecture",
        description: "Design clean data schemas, interactive dashboard prototypes, and API contracts.",
      },
      {
        step: "03",
        title: "Agile Sprint Engineering",
        description: "Build core modules with weekly staging demos so your team tests early and often.",
      },
      {
        step: "04",
        title: "QA, Training & Launch",
        description: "Perform security & load QA, train your staff, deploy to cloud, and support growth.",
      },
    ],
    faqs: [
      {
        question: "What types of custom software does Gateway Webs build?",
        answer:
          "We build custom CRM systems, ERP portals, inventory & GST billing software, multi-tenant SaaS products, clinic/hospital portals, booking engines, and custom API integrations.",
      },
      {
        question: "Do we own the source code of custom software built by Gateway Webs?",
        answer:
          "Yes. Upon project completion, you retain full ownership of your codebase, database schema, and intellectual property.",
      },
      {
        question: "Can custom software connect with our website, WhatsApp, and mobile apps?",
        answer:
          "Yes. We build clean REST/GraphQL APIs connecting your marketing website, WhatsApp alerts, payment gateways, and Android/iOS mobile apps.",
      },
      {
        question: "Do you build software for companies in Visakhapatnam, Srikakulam, Hyderabad, and globally?",
        answer:
          "Yes. Our offices in Visakhapatnam, Kakinada, and Hyderabad serve local enterprises as well as international SaaS and business clients globally.",
      },
    ],
    seoTitle: "Custom Software Development Company | CRM, ERP & SaaS | Gateway Webs",
    seoDescription:
      "Bespoke CRM, ERP, SaaS, billing, inventory & cloud software development company serving Visakhapatnam (Vizag), Srikakulam, Hyderabad, India, and global enterprises.",
  },
  {
    slug: "domain-hosting",
    title: "Domain & Web Hosting",
    shortTitle: "Domain & Web Hosting",
    category: "Design & Cloud Care",
    eyebrow: "Infrastructure & Security",
    heroTitle: "Reliable domains, fast hosting & ironclad SSL.",
    heroSubtitle:
      "Give your website a secure, high-uptime digital home with professional domain registration, business email setup, SSL security, and managed backups.",
    summary:
      "Domain registration, fast SSD web hosting, HTTPS SSL certificates, business email, and seamless site migrations.",
    overviewHeading: "Give your website a fast, secure, and dependable foundation",
    overviewParagraphs: [
      "Even the best website loses leads if the server goes down, loads slowly, or flashes browser 'Not Secure' warnings. Reliable domain DNS and tuned hosting infrastructure are essential for search rankings and customer trust.",
      "Gateway Webs handles domain selection, DNS setup, fast business hosting, HTTPS SSL certificates, business email configuration, and zero-downtime migrations so you never have to wrestle with confusing server panels.",
    ],
    highlights: [
      "Domain Registration & Automated Renewal Tracking",
      "High-Uptime SSD Business Web Hosting",
      "Free HTTPS SSL Certificates & DNS Hardening",
      "Automated Backups & Zero-Downtime Migrations",
    ],
    solutionsHeading: "Complete domain & hosting services",
    solutionsSubheading:
      "Everything needed to keep your domain, website, and business email online reliably.",
    solutions: [
      {
        title: "Domain Registration & DNS",
        description:
          "Secure memorable .com, .in, .co.in, or .org domains with clean Cloudflare/DNS management.",
      },
      {
        title: "Fast Business Web Hosting",
        description:
          "SSD-powered hosting environments tuned for fast PHP, WordPress, and business websites.",
      },
      {
        title: "SSL & HTTPS Security",
        description:
          "Encrypted HTTPS connections safeguarding visitor forms and boosting Google trust signals.",
      },
      {
        title: "Automated Backups",
        description:
          "Scheduled file and database snapshots ensuring instant recovery if anything ever goes wrong.",
      },
      {
        title: "Domain Renewal Management",
        description:
          "Proactive renewal tracking so your brand domain never expires unexpectedly.",
      },
      {
        title: "Site Migration & Setup",
        description:
          "Seamless transfer of existing websites, databases, and email records without downtime.",
      },
    ],
    techOrTypesHeading: "Hosting tiers for every stage",
    techOrTypesSubheading:
      "Right-sized infrastructure from compact portfolios to high-traffic business portals.",
    techOrTypes: [
      {
        title: "Starter Shared Hosting",
        description: "Economical, reliable hosting for portfolios, landing pages, and small firms.",
      },
      {
        title: "Business Growth Hosting",
        description: "Dedicated CPU/RAM resources for active corporate sites and e-commerce stores.",
      },
      {
        title: "Managed Cloud Support",
        description: "Hands-off DNS, SSL, caching, email routing, and server monitoring handled for you.",
      },
      {
        title: "Zero-Downtime Migrations",
        description: "Careful transfer from legacy hosts while keeping email and live pages intact.",
      },
    ],
    whyHeading: "Why host with Gateway Webs",
    whyPoints: [
      {
        title: "Speed-Tuned Servers",
        description: "Clean caching and compression for snappy first-byte load times across India.",
      },
      {
        title: "Always-On SSL Security",
        description: "Automatic HTTPS enforcement and malware protection standards.",
      },
      {
        title: "Scheduled Recovery Points",
        description: "Peace of mind knowing clean backups are always ready.",
      },
      {
        title: "Single-Point Local Support",
        description: "Reach real engineers in Visakhapatnam & Hyderabad directly—no endless ticket queues.",
      },
    ],
    processHeading: "Simple 4-step launch setup",
    processSteps: [
      {
        step: "01",
        title: "Choose Your Domain",
        description: "Select a crisp, memorable domain name aligned with your brand and geography.",
      },
      {
        step: "02",
        title: "Pick Your Hosting Plan",
        description: "Match storage, bandwidth, and email accounts to your website workload.",
      },
      {
        step: "03",
        title: "Configure & Deploy",
        description: "Upload or migrate files, configure databases, and set up clean DNS records.",
      },
      {
        step: "04",
        title: "Enable SSL & Monitor",
        description: "Activate HTTPS, verify backups, and take your business live securely.",
      },
    ],
    faqs: [
      {
        question: "Do you help choose and register a domain name?",
        answer:
          "Yes. We check availability across .com, .in, .org, and .co.in, register the domain cleanly, and configure DNS records for you.",
      },
      {
        question: "Are SSL certificates included for HTTPS?",
        answer:
          "Yes. We configure SSL certificates so your site loads securely over HTTPS with the browser padlock icon.",
      },
      {
        question: "Can you migrate my existing website from another hosting provider?",
        answer:
          "Yes. We handle complete file, database, DNS, and business email migration cleanly with minimal or zero downtime.",
      },
      {
        question: "Do you also configure professional business email addresses?",
        answer:
          "Yes. We help set up branded addresses like info@yourcompany.com integrated smoothly with webmail, Google Workspace, or Zoho Mail.",
      },
    ],
    seoTitle: "Domain Registration & Web Hosting India | Gateway Webs",
    seoDescription:
      "Fast, secure domain registration, SSL certificates, business web hosting, backups, and website migration support from Gateway Webs.",
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance",
    shortTitle: "Website Maintenance",
    category: "Design & Cloud Care",
    eyebrow: "Website Care & Support",
    heroTitle: "Keep your website fast, secure & updated every single day.",
    heroSubtitle:
      "Proactive website updates, security monitoring, malware protection, cloud backups, speed optimization, and dependable bug-fix support.",
    summary:
      "Ongoing content updates, security patching, malware removal, cloud backups, speed tuning, and technical care.",
    overviewHeading: "Protect your website investment with proactive engineering care",
    overviewParagraphs: [
      "Launching a website is only day one. Without regular software updates, broken-link checks, speed tuning, and security monitoring, websites gradually slow down or become vulnerable to spam and crashes.",
      "Gateway Webs acts as your dedicated technical care partner—updating banners, prices, and pages on demand while keeping your code, plugins, backups, and uptime rock solid.",
    ],
    highlights: [
      "Fast Text, Banner, Product & Page Updates",
      "Security Scanning, Patching & Malware Removal",
      "Automated Offsite Backups & Instant Recovery",
      "Core Web Vitals & Speed Optimization",
    ],
    solutionsHeading: "Complete website maintenance coverage",
    solutionsSubheading:
      "Comprehensive care for business websites, WordPress portals, PHP apps, and online stores.",
    solutions: [
      {
        title: "On-Demand Content Updates",
        description:
          "Update copy, team members, festive offers, gallery photos, products, and pricing anytime.",
      },
      {
        title: "Security & Vulnerability Patching",
        description:
          "Routine firewall checks, CMS/plugin updates, and proactive hardening against bots and malware.",
      },
      {
        title: "Backup & Disaster Recovery",
        description:
          "Scheduled file and database backups stored safely for rapid restoration whenever needed.",
      },
      {
        title: "Speed & Image Optimization",
        description:
          "Compress bulky assets, tune caching, and clean database bloat for snappy mobile loads.",
      },
      {
        title: "Bug Fixes & Layout Repair",
        description:
          "Resolve broken forms, responsive glitches, SSL warnings, 404 errors, or plugin conflicts fast.",
      },
      {
        title: "24/7 Uptime & Technical Support",
        description:
          "Reliable technical oversight and priority response via phone, WhatsApp, and email.",
      },
    ],
    techOrTypesHeading: "Platforms we maintain",
    techOrTypesSubheading:
      "Expert technical care even if your website was originally built by another agency.",
    techOrTypes: [
      {
        title: "Custom PHP & HTML Sites",
        description: "PHP version upgrades, form security hardening, and UI refinements.",
      },
      {
        title: "WordPress & WooCommerce",
        description: "Safe core, theme, and plugin updates with staging verification.",
      },
      {
        title: "Next.js & React Apps",
        description: "Dependency maintenance, feature additions, and edge deployment monitoring.",
      },
      {
        title: "E-Commerce Catalogs",
        description: "Seasonal banners, SKU updates, coupon configuration, and checkout audits.",
      },
    ],
    whyHeading: "Peace of mind while you focus on running your business",
    whyPoints: [
      {
        title: "Proactive Security Posture",
        description: "Prevent outages and defacements before they ever impact your customers.",
      },
      {
        title: "Consistent Performance",
        description: "Keep pages fast so search rankings and ad conversion rates stay strong.",
      },
      {
        title: "Fast Turnaround Changes",
        description: "Send a WhatsApp message or email—updates go live cleanly without hassle.",
      },
      {
        title: "Flexible Retainers or On-Demand",
        description: "Choose monthly AMC care plans or one-time emergency cleanup & optimization.",
      },
    ],
    processHeading: "Our structured maintenance cycle",
    processSteps: [
      {
        step: "01",
        title: "Full Health Audit",
        description: "Inspect security logs, PHP/CMS versions, broken links, backups, and page speed.",
      },
      {
        step: "02",
        title: "Care Plan Alignment",
        description: "Prioritize critical security fixes, updates, and ongoing monthly update needs.",
      },
      {
        step: "03",
        title: "Fix, Harden & Optimize",
        description: "Take a full backup, apply updates, patch errors, and optimize loading speed.",
      },
      {
        step: "04",
        title: "Verify & Monitor",
        description: "Test forms, checkout flows, and mobile views while keeping 24/7 uptime watches active.",
      },
    ],
    faqs: [
      {
        question: "Can you maintain a website built by a different developer or company?",
        answer:
          "Yes. We regularly audit, clean up, update, and maintain existing WordPress, custom PHP, HTML, and React websites built elsewhere.",
      },
      {
        question: "What types of updates are covered under maintenance?",
        answer:
          "Text edits, image/banner swaps, adding service pages or blog posts, uploading new products, fixing layout bugs, and routine security/plugin updates.",
      },
      {
        question: "Can you fix a hacked or broken website urgently?",
        answer:
          "Yes. We provide rapid malware cleanup, error diagnosis, backup restoration, and security hardening to get broken websites back online safely.",
      },
      {
        question: "How quickly are content updates completed?",
        answer:
          "Routine content and banner updates are typically completed within 24 business hours.",
      },
    ],
    seoTitle: "Website Maintenance & Technical Support Services | Gateway Webs",
    seoDescription:
      "Keep your website secure, fast, and updated with Gateway Webs maintenance plans—content updates, backups, security checks, and technical support.",
  },
];

export const SERVICE_CATEGORIES: ("All" | ServiceCategory)[] = [
  "All",
  "Web & E-Commerce",
  "Apps & Software",
  "SEO & Growth",
  "Design & Cloud Care",
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
