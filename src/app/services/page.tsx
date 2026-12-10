import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { ServiceCatalogSection } from "@/components/ServiceCatalogSection";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { TECH_STACK_GROUPS } from "@/data/site";
import { LOCATIONS } from "@/data/locations";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title:
    "Services | Website Design, Web Dev, Mobile Apps, Custom Software & SEO",
  description:
    "Explore all 12 services by Gateway Webs: responsive website design, Next.js web development, Android & iOS mobile apps, custom CRM/ERP software, e-commerce, technical SEO, Google Ads, and hosting.",
  path: "/services",
  keywords: [
    "website design services",
    "website development services",
    "mobile app development agency",
    "custom software development services",
    "e-commerce website development",
    "technical SEO services",
    "digital marketing Google Ads",
  ],
});

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <PageHero
        eyebrow="All Digital & IT Services"
        title="Full-stack web, mobile app, software & SEO solutions built to scale."
        subtitle="Filter across all 12 core capabilities engineered for startups, SMEs, and enterprises in Visakhapatnam, Srikakulam, Hyderabad, India & worldwide."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        primaryCtaLabel="Get Custom Quote"
        primaryCtaHref="/contact"
        secondaryCtaLabel="See Portfolio"
        secondaryCtaHref="/portfolio"
      />

      <main>
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <ServiceCatalogSection />
        </section>

        {/* Tech Stack Cross-Link */}
        <section className="bg-[#F8FAFC] border-y border-[#ECEFF3] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0D0F12]">
              Technologies we build with
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#525866]">
              Every project pairs modern frameworks with rock-solid SEO,
              security, and mobile performance.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {TECH_STACK_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="rounded-[24px] bg-white border border-[#E6E8EC] p-6"
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0066CC]">
                    {group.category}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-[#0D0F12]">
                    {group.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-[#F4F5F7] px-2.5 py-1 text-[11px] font-semibold text-[#0D0F12]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regional + Global Delivery Strip */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
          <div className="rounded-[24px] bg-[#0D0F12] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4FA4B]">
                Local &amp; Global Delivery
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold">
                Serving Vizag, Srikakulam, Hyderabad &amp; international clients
              </h2>
              <p className="mt-2 text-sm text-white/70">
                Explore dedicated regional service details tailored to your
                local market or global engineering requirements.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="rounded-full bg-white/10 hover:bg-[#D4FA4B] hover:text-[#0D0F12] px-3.5 py-2 text-xs font-semibold transition-colors inline-flex items-center gap-1"
                >
                  {loc.shortName} <ArrowUpRight className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <PreFooterCta />
      <Footer />
    </div>
  );
}
