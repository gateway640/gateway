import {
  SITE_CONFIG,
  OFFICE_LOCATIONS,
  TEAM_MEMBERS,
  type FAQItem,
} from "@/data/site";
import { SERVICES, type ServiceData } from "@/data/services";
import type { LocationData } from "@/data/locations";
import type { IndustryData } from "@/data/industries";
import type { PortfolioProject } from "@/data/portfolio";
import type { BlogArticle } from "@/data/blog";
import { absoluteUrl } from "./seo";

export function buildBreadcrumbSchema(
  items: { name: string; path?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

export function buildFaqSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildGlobalGraphSchema() {
  const orgId = `${SITE_CONFIG.domain}/#organization`;
  const websiteId = `${SITE_CONFIG.domain}/#website`;

  const officeNodes = OFFICE_LOCATIONS.map((loc) => ({
    "@type": "LocalBusiness",
    "@id": `${SITE_CONFIG.domain}/#office-${loc.id}`,
    name: `${SITE_CONFIG.brandName} — ${loc.city}`,
    parentOrganization: { "@id": orgId },
    url: absoluteUrl(`/locations/${loc.slug}`),
    telephone: loc.phone,
    email: loc.email,
    priceRange: "$$",
    image: `${SITE_CONFIG.domain}/images/brand/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: loc.address,
      addressLocality: loc.city,
      addressRegion: loc.state,
      postalCode: loc.pincode,
      addressCountry: loc.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: loc.latitude,
      longitude: loc.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "19:30",
      },
    ],
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: SITE_CONFIG.brandName,
        legalName: SITE_CONFIG.legalName,
        url: SITE_CONFIG.domain,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_CONFIG.domain}/images/brand/favicon.png`,
        },
        foundingDate: String(SITE_CONFIG.foundedYear),
        founder: {
          "@type": "Person",
          name: "G. Vijay Kumar",
          jobTitle: "Founder, Chairman & CEO",
        },
        description:
          "Gateway Webs is a full-stack website development, mobile app development, custom software engineering, e-commerce, and technical SEO agency serving Visakhapatnam (Vizag), Srikakulam, Hyderabad, India, and clients worldwide.",
        telephone: SITE_CONFIG.primaryPhone,
        email: SITE_CONFIG.primaryEmail,
        sameAs: SITE_CONFIG.socials.map((s) => s.href),
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: SITE_CONFIG.ratingNumeric,
          bestRating: "5",
          worstRating: "1",
          reviewCount: SITE_CONFIG.reviewCount,
        },
        areaServed: [
          { "@type": "City", name: "Visakhapatnam" },
          { "@type": "City", name: "Srikakulam" },
          { "@type": "City", name: "Vizianagaram" },
          { "@type": "City", name: "Kakinada" },
          { "@type": "City", name: "Rajahmundry" },
          { "@type": "City", name: "Vijayawada" },
          { "@type": "City", name: "Hyderabad" },
          { "@type": "City", name: "Secunderabad" },
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "Singapore" },
          { "@type": "Country", name: "Australia" },
          "Worldwide",
        ],
        knowsAbout: [
          "Website Design",
          "Website Development",
          "Next.js",
          "React",
          "TypeScript",
          "Mobile App Development",
          "Android App Development",
          "iOS App Development",
          "Flutter",
          "React Native",
          "Custom Software Development",
          "SaaS Architecture",
          "CRM and ERP Software",
          "E-Commerce Development",
          "Technical SEO",
          "Local SEO",
          "Digital Marketing",
          "Google Ads PPC",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Web, Mobile App, Custom Software & SEO Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.summary,
              url: absoluteUrl(`/services/${service.slug}`),
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_CONFIG.domain,
        name: SITE_CONFIG.brandName,
        publisher: { "@id": orgId },
        inLanguage: "en",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_CONFIG.domain}/services?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      ...officeNodes,
    ],
  };
}

export function buildServiceSchema(service: ServiceData) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: {
      "@id": `${SITE_CONFIG.domain}/#organization`,
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.domain,
    },
    areaServed: [
      "Visakhapatnam",
      "Srikakulam",
      "Vizianagaram",
      "Kakinada",
      "Rajahmundry",
      "Vijayawada",
      "Hyderabad",
      "Secunderabad",
      "India",
      "Worldwide",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.solutionsHeading,
      itemListElement: service.solutions.map((sol) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: sol.title,
          description: sol.description,
        },
      })),
    },
  };
}

export function buildLocationSchema(location: LocationData) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${SITE_CONFIG.brandName} — ${location.shortName}`,
    description: location.seoDescription,
    url: absoluteUrl(`/locations/${location.slug}`),
    telephone: location.nearestOfficePhone,
    email: SITE_CONFIG.primaryEmail,
    parentOrganization: {
      "@id": `${SITE_CONFIG.domain}/#organization`,
    },
    areaServed: [
      {
        "@type": location.slug === "global" ? "Place" : "City",
        name: location.city,
      },
      ...location.nearbyAreas.map((area) => ({
        "@type": "Place",
        name: area,
      })),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Digital & IT Solutions in ${location.city}`,
      itemListElement: location.serviceHighlights.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description: item.description,
        },
      })),
    },
  };
}

export function buildIndustrySchema(industry: IndustryData) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: industry.title,
    description: industry.seoDescription,
    url: absoluteUrl(`/industries/${industry.slug}`),
    provider: {
      "@id": `${SITE_CONFIG.domain}/#organization`,
    },
    audience: {
      "@type": "Audience",
      audienceType: industry.organizations.join(", "),
    },
  };
}

export function buildProjectSchema(project: PortfolioProject) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: absoluteUrl(`/portfolio/${project.slug}`),
    sameAs: project.liveUrl,
    image: absoluteUrl(project.image),
    creator: {
      "@id": `${SITE_CONFIG.domain}/#organization`,
    },
    keywords: [project.category, project.location, ...project.techStack],
  };
}

export function buildArticleSchema(article: BlogArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedIso,
    dateModified: article.publishedIso,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${article.slug}`),
    },
    author: {
      "@type": "Organization",
      name: article.author,
      url: SITE_CONFIG.domain,
    },
    publisher: {
      "@id": `${SITE_CONFIG.domain}/#organization`,
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}/images/brand/favicon.png`,
      },
    },
    keywords: article.keywords.join(", "),
  };
}

export function buildAboutSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `About ${SITE_CONFIG.brandName}`,
    url: absoluteUrl("/about"),
    mainEntity: {
      "@id": `${SITE_CONFIG.domain}/#organization`,
    },
    significantLink: TEAM_MEMBERS.map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      worksFor: { "@id": `${SITE_CONFIG.domain}/#organization` },
    })),
  };
}

export function buildContactSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${SITE_CONFIG.brandName}`,
    url: absoluteUrl("/contact"),
    mainEntity: {
      "@id": `${SITE_CONFIG.domain}/#organization`,
    },
  };
}
