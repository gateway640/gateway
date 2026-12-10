import type { Metadata } from "next";
import { PageHero } from "@/components/HeroSkyFrame";
import { BlogFilterGrid } from "@/components/BlogFilterGrid";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title:
    "Blog & Guides | Web Development, Mobile Apps, Custom Software & Technical SEO",
  description:
    "Actionable engineering playbooks and SEO strategies from Gateway Webs—covering Next.js web development, Android & iOS apps, custom CRM/ERP software, e-commerce, and #1 Google rankings.",
  path: "/blog",
  keywords: [
    "web development blog India",
    "mobile app development guide",
    "technical SEO playbook",
    "custom software development guide",
  ],
});

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <PageHero
        eyebrow="Gateway Webs Insights"
        title="Engineering & SEO guides built for real commercial growth."
        subtitle="Deep playbooks on website engineering, Android & iOS mobile apps, custom software, technical SEO, and conversion strategy."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
        primaryCtaLabel="Start a Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Services"
        secondaryCtaHref="/services"
      />

      <main>
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <BlogFilterGrid />
        </section>
      </main>

      <PreFooterCta />
      <Footer />
    </div>
  );
}
