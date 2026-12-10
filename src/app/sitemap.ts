import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { SERVICES } from "@/data/services";
import { INDUSTRIES } from "@/data/industries";
import { LOCATIONS } from "@/data/locations";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { BLOG_ARTICLES } from "@/data/blog";
import { SITE_CONFIG } from "@/data/site";

const BASE = SITE_CONFIG.domain;
const BUILD_DATE = "2026-12-10";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const corePages: MetadataRoute.Sitemap = [
    {
      url: BASE,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE}/services`,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE}/about`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE}/portfolio`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE}/industries`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE}/locations`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE}/blog`,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE}/contact`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE}/privacy-policy`,
      lastModified: BUILD_DATE,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${BASE}/terms-conditions`,
      lastModified: BUILD_DATE,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const highPriorityServices = new Set([
    "website-design",
    "website-development",
    "mobile-app-development",
    "software-development",
    "ecommerce-development",
    "seo-services",
  ]);

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    lastModified: BUILD_DATE,
    changeFrequency: "monthly",
    priority: highPriorityServices.has(s.slug) ? 0.95 : 0.88,
  }));

  const locationRoutes: MetadataRoute.Sitemap = LOCATIONS.map((l) => ({
    url: `${BASE}/locations/${l.slug}`,
    lastModified: BUILD_DATE,
    changeFrequency: "monthly",
    priority:
      l.slug === "visakhapatnam" ||
      l.slug === "srikakulam" ||
      l.slug === "hyderabad" ||
      l.slug === "global"
        ? 0.92
        : 0.85,
  }));

  const industryRoutes: MetadataRoute.Sitemap = INDUSTRIES.map((i) => ({
    url: `${BASE}/industries/${i.slug}`,
    lastModified: BUILD_DATE,
    changeFrequency: "monthly",
    priority: 0.82,
  }));

  const portfolioRoutes: MetadataRoute.Sitemap = PORTFOLIO_PROJECTS.map(
    (p) => ({
      url: `${BASE}/portfolio/${p.slug}`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((b) => ({
    url: `${BASE}/blog/${b.slug}`,
    lastModified: b.publishedIso,
    changeFrequency: "monthly",
    priority: 0.82,
  }));

  return [
    ...corePages,
    ...serviceRoutes,
    ...locationRoutes,
    ...industryRoutes,
    ...portfolioRoutes,
    ...blogRoutes,
  ];
}
