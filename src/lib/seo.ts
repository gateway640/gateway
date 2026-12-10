import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const GLOBAL_CORE_KEYWORDS: string[] = [
  "Gateway Webs",
  "Gateway Webs IT Solutions",
  "website development company",
  "web development agency",
  "mobile app development company",
  "app development agency",
  "custom software development company",
  "Next.js development agency",
  "React Native app development",
  "Flutter app development",
  "Android and iOS app developers",
  "e-commerce website development",
  "technical SEO services",
  "best SEO agency India",
  "web development in Vizag",
  "website design Visakhapatnam",
  "app development in Vizag",
  "web development in Srikakulam",
  "app development in Srikakulam",
  "website development Hyderabad",
  "mobile app development Hyderabad",
  "digital marketing agency Andhra Pradesh",
];

export const SERVICE_KEYWORDS: Record<string, string[]> = {
  "website-design": [
    "website design company",
    "responsive web design agency",
    "custom business website design",
    "UI UX web design Visakhapatnam",
    "web design Srikakulam",
    "corporate website redesign",
  ],
  "website-development": [
    "website development company",
    "full stack web development agency",
    "Next.js React web development",
    "PHP MySQL web development",
    "WordPress development India",
    "web development Visakhapatnam Vizag",
    "web development Srikakulam",
  ],
  "software-development": [
    "custom software development company",
    "CRM ERP software development",
    "SaaS product engineering",
    "billing and inventory software India",
    "enterprise web software Visakhapatnam",
    "business automation software",
  ],
  "mobile-app-development": [
    "mobile app development company",
    "Android app development India",
    "iOS app development agency",
    "React Native Flutter app developers",
    "app development in Vizag",
    "mobile app development Srikakulam",
    "app development Hyderabad",
  ],
  "ecommerce-development": [
    "ecommerce website development company",
    "online store developers India",
    "Shopify WooCommerce development",
    "UPI Razorpay payment integration",
    "multi-vendor marketplace development",
  ],
  "seo-services": [
    "best SEO services agency",
    "technical SEO optimization",
    "local SEO Visakhapatnam Vizag",
    "Google Business Profile SEO Srikakulam",
    "global organic search growth",
    "Schema markup Core Web Vitals SEO",
  ],
  "digital-marketing": [
    "digital marketing agency India",
    "full funnel growth marketing",
    "lead generation agency Visakhapatnam",
    "performance marketing Hyderabad",
  ],
  "social-media-marketing": [
    "social media marketing agency",
    "Instagram Facebook LinkedIn ads India",
    "brand creative campaigns",
  ],
  "google-ads": [
    "Google Ads PPC agency India",
    "search display shopping ads management",
    "high ROI lead generation PPC",
  ],
  "graphic-design": [
    "graphic design and branding agency",
    "logo design India",
    "brochure packaging social creatives",
  ],
  "domain-hosting": [
    "domain registration India",
    "fast SSD web hosting",
    "SSL setup website migration",
  ],
  "website-maintenance": [
    "website maintenance agency India",
    "24/7 website support security",
    "WordPress Next.js AMC care plans",
  ],
};

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
}

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return SITE_CONFIG.domain;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.domain}${clean}`;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
  publishedTime,
  authors,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const mergedKeywords = Array.from(
    new Set([...keywords, ...GLOBAL_CORE_KEYWORDS])
  );
  const normalizedTitle = title
    .replace(/\s*\|\s*Gateway Webs(?:\s+IT Solutions)?$/i, "")
    .trim();
  const isHome = path === "/" || path === "";

  return {
    title: isHome ? { absolute: title } : normalizedTitle,
    description,
    keywords: mergedKeywords,
    authors: authors
      ? authors.map((name) => ({ name, url: SITE_CONFIG.domain }))
      : [{ name: SITE_CONFIG.brandName, url: SITE_CONFIG.domain }],
    creator: SITE_CONFIG.legalName,
    publisher: SITE_CONFIG.legalName,
    category: "Technology & Software Development",
    alternates: {
      canonical: url,
      languages: {
        en: url,
        "en-IN": url,
        "en-US": url,
        "x-default": url,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type,
      siteName: SITE_CONFIG.brandName,
      locale: "en_IN",
      alternateLocale: ["en_US", "en_GB"],
      title: isHome ? title : `${normalizedTitle} | ${SITE_CONFIG.brandName}`,
      description,
      url,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && authors ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: isHome ? title : `${normalizedTitle} | ${SITE_CONFIG.brandName}`,
      description,
      creator: "@Gatewaywebs2016",
    },
  };
}
