import type { Metadata } from "next";
import { Star } from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { PortfolioFilterGrid } from "@/components/PortfolioFilterGrid";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { TESTIMONIALS } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio & Case Studies | Website, App & SEO Projects | Gateway Webs",
  description:
    "Explore live client websites, industrial B2B catalogs, local service lead funnels, and digital case studies designed and built by Gateway Webs across Andhra Pradesh, Telangana & India.",
  path: "/portfolio",
  keywords: [
    "Gateway Webs portfolio",
    "website design portfolio Visakhapatnam",
    "web development case studies India",
    "client websites built by Gateway Webs",
  ],
});

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ])}
      />

      <PageHero
        eyebrow="Selected Work & Case Studies"
        title="Projects engineered for credibility, speed & real leads."
        subtitle="Browse real client platforms built for logistics, local services, B2B industrial safety, celebrations, and charitable foundations."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio" },
        ]}
        primaryCtaLabel="Start Your Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Our Services"
        secondaryCtaHref="/services"
      />

      <main>
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <PortfolioFilterGrid />
        </section>

        {/* Client Reviews */}
        <section className="bg-[#F8FAFC] border-y border-[#ECEFF3] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#0D0F12] mb-8">
              What clients say after launch
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="rounded-[24px] bg-white border border-[#E6E8EC] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-0.5 mb-3">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-[#374151] leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#ECEFF3]">
                    <p className="text-xs font-bold text-[#0D0F12]">{t.name}</p>
                    <p className="text-[11px] text-[#717882]">
                      {t.projectType} &bull; {t.location}
                    </p>
                  </div>
                </div>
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
