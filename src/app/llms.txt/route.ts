import { SITE_CONFIG, OFFICE_LOCATIONS } from "@/data/site";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
import { INDUSTRIES } from "@/data/industries";
import { BLOG_ARTICLES } from "@/data/blog";

export async function GET() {
  const lines = [
    `# ${SITE_CONFIG.brandName} (${SITE_CONFIG.legalName})`,
    `> ${SITE_CONFIG.tagline}`,
    "",
    `Website: ${SITE_CONFIG.domain}`,
    `Founded: ${SITE_CONFIG.foundedYear} (${SITE_CONFIG.experienceYears} years experience, ${SITE_CONFIG.projectsCount} projects delivered, ${SITE_CONFIG.ratingValue} client rating)`,
    `Phone: ${SITE_CONFIG.primaryPhone} / ${SITE_CONFIG.secondaryPhone}`,
    `Email: ${SITE_CONFIG.primaryEmail}`,
    "",
    "## Core Engineering & Growth Services",
    ...SERVICES.map(
      (s) => `- [${s.title}](${SITE_CONFIG.domain}/services/${s.slug}): ${s.summary}`
    ),
    "",
    "## Physical Offices",
    ...OFFICE_LOCATIONS.map(
      (o) =>
        `- ${o.city}, ${o.state} (${o.badge}): ${o.address}, ${o.pincode} | Tel: ${o.phone}`
    ),
    "",
    "## Regional & Global Service Hubs",
    ...LOCATIONS.map(
      (l) =>
        `- [${l.shortName}](${SITE_CONFIG.domain}/locations/${l.slug}): ${l.seoDescription}`
    ),
    "",
    "## Industry Solutions",
    ...INDUSTRIES.map(
      (i) =>
        `- [${i.title}](${SITE_CONFIG.domain}/industries/${i.slug}): ${i.summary}`
    ),
    "",
    "## Technical Guides & Insights",
    ...BLOG_ARTICLES.map(
      (b) => `- [${b.title}](${SITE_CONFIG.domain}/blog/${b.slug}): ${b.excerpt}`
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
