export interface BlogArticle {
  slug: string;
  id: string;
  title: string;
  category: "Web Design" | "Mobile Apps" | "Digital Marketing" | "SEO";
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "website-design-and-development-india",
    id: "261",
    title: "Why Responsive Website Design & Clean Architecture Drive Modern Business Growth",
    category: "Web Design",
    publishedAt: "December 02, 2026",
    readTime: "4 min read",
    author: "Gateway Webs Editorial Team",
    excerpt:
      "Gateway Webs provides responsive, SEO-friendly, and user-focused websites that strengthen credibility, attract ready-to-buy customers, and scale cleanly across India.",
    sections: [
      {
        heading: "First impressions decide buyer trust in seconds",
        paragraphs: [
          "When prospective clients search for your services on mobile or desktop, your website acts as your 24/7 digital storefront. Cluttered layouts, slow images, or confusing navigation push qualified buyers straight to competitors.",
          "Modern responsive design pairs crisp typography, balanced white space, and clear calls-to-action so visitors instantly understand what you deliver and how to contact you.",
        ],
      },
      {
        heading: "Key foundations of a high-converting business website",
        paragraphs: [
          "At Gateway Webs, every site we engineer balances aesthetics with practical business performance:",
        ],
        bullets: [
          "Mobile-first layouts verified across smartphones, tablets, and wide displays",
          "Semantic headings and clean URL architecture built for Google indexing",
          "Fast asset optimization and lightweight code for snappy loading speeds",
          "Direct conversion paths: enquiry forms, click-to-call, and WhatsApp chat",
        ],
      },
      {
        heading: "Ready to upgrade your online presence?",
        paragraphs: [
          "Whether you are launching a startup or redesigning a legacy company portal, investing in clean architecture pays dividends across every SEO and paid marketing campaign you run.",
        ],
      },
    ],
  },
  {
    slug: "mobile-app-development-for-growing-businesses",
    id: "260",
    title: "App Development Services: Build Your Business with Smart Mobile Apps",
    category: "Mobile Apps",
    publishedAt: "December 02, 2026",
    readTime: "5 min read",
    author: "Gateway Webs Editorial Team",
    excerpt:
      "Transform your business ideas into fast Android and iOS mobile applications that improve customer engagement, simplify bookings, and unlock recurring revenue.",
    sections: [
      {
        heading: "Why Indian businesses are investing in dedicated mobile apps",
        paragraphs: [
          "Smartphone users spend the vast majority of mobile screen time inside apps rather than mobile browsers. Whether you run an e-commerce store, educational academy, clinic chain, or on-demand service, an intuitive app keeps your brand one tap away.",
        ],
      },
      {
        heading: "Essential features that make users keep your app installed",
        paragraphs: [
          "Successful apps focus on eliminating friction rather than stuffing screens with unnecessary widgets:",
        ],
        bullets: [
          "Fast OTP authentication and clean onboarding flows",
          "Real-time push notifications for order updates, offers, or reminders",
          "Smooth UPI, card, and wallet checkout integration",
          "Reliable cloud API syncing across web dashboards and mobile screens",
        ],
      },
      {
        heading: "From concept wireframe to Play Store launch",
        paragraphs: [
          "Gateway Webs handles UI/UX prototyping, cross-platform or native Android & iOS engineering, thorough device QA testing, and Play Store / App Store submission guidance.",
        ],
      },
    ],
  },
  {
    slug: "digital-marketing-strategies-for-business-growth",
    id: "259",
    title: "Digital Marketing Strategies That Turn Local Searches Into Loyal Customers",
    category: "Digital Marketing",
    publishedAt: "December 02, 2026",
    readTime: "4 min read",
    author: "Gateway Webs Editorial Team",
    excerpt:
      "Learn how combining SEO, Google Ads (PPC), social media marketing, and high-clarity landing pages builds predictable lead pipelines across India.",
    sections: [
      {
        heading: "Building a connected multi-channel growth engine",
        paragraphs: [
          "Customers rarely convert on a single touchpoint. A prospective buyer might spot an Instagram reel, search your business name on Google days later, inspect reviews, and then send a WhatsApp enquiry.",
          "Digital marketing works best when paid ads capture immediate demand while organic SEO and social storytelling steadily lower your long-term acquisition costs.",
        ],
      },
      {
        heading: "4 high-ROI pillars for growing companies",
        paragraphs: [
          "Focus consistently on measurable channels matched to buyer intent:",
        ],
        bullets: [
          "Google Search Ads targeting city-specific commercial queries",
          "Local SEO & Google Business Profile optimization for Map Pack leads",
          "Instagram & Facebook creative campaigns tailored to regional buyers",
          "Conversion tracking measuring real calls, WhatsApp chats, and enquiries",
        ],
      },
    ],
  },
  {
    slug: "seo-services-google-ranking-guide",
    id: "258",
    title: "Technical & Local SEO Essentials: How Businesses Rank Higher on Google",
    category: "SEO",
    publishedAt: "December 02, 2026",
    readTime: "5 min read",
    author: "Gateway Webs Editorial Team",
    excerpt:
      "Discover practical on-page, technical, and local SEO improvements that boost search visibility and drive consistent organic leads across Andhra Pradesh & Telangana.",
    sections: [
      {
        heading: "Why SEO remains the highest-compounding traffic channel",
        paragraphs: [
          "While paid search ads deliver instant visibility, traffic halts the moment budgets pause. Organic SEO builds lasting digital equity—ensuring customers searching for your services in Visakhapatnam, Kakinada, Vijayawada, or Hyderabad find you naturally.",
        ],
      },
      {
        heading: "Technical, On-Page, and Local SEO checklists",
        paragraphs: [
          "Our SEO engagements prioritize clean fundamentals that withstand algorithm changes:",
        ],
        bullets: [
          "Clean XML sitemaps, canonical URLs, and zero broken 404 internal links",
          "Dedicated service and city pages mapped cleanly to commercial keywords",
          "Fast mobile Core Web Vitals and compressed responsive imagery",
          "Consistent Name-Address-Phone (NAP) alignment with Google Business Profile",
        ],
      },
    ],
  },
];

export const BLOG_CATEGORIES = [
  "All",
  "Web Design",
  "Mobile Apps",
  "Digital Marketing",
  "SEO",
] as const;

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
