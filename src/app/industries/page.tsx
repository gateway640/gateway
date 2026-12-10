import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { INDUSTRIES } from "@/data/industries";
import { SERVICES } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title:
    "Industries We Serve | Healthcare, Real Estate, Education & E-Commerce | Gateway Webs",
  description:
    "Industry-tailored website development, mobile apps, custom software, and SEO solutions for Healthcare, Real Estate, Education, Logistics, Pest Control, Construction, Retail & Travel.",
  path: "/industries",
  keywords: [
    "healthcare website development India",
    "real estate website and app solutions",
    "education school college website design",
    "retail ecommerce website development",
    "packers movers pest control web design",
  ],
});

export default function IndustriesPage() {
  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />

      <PageHero
        eyebrow="Industry Expertise"
        title="Sector-specific websites, mobile apps & software built to convert."
        subtitle="Explore how Gateway Webs tailors UX architecture, booking workflows, and local-to-global SEO for 8+ core business verticals."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries" },
        ]}
        primaryCtaLabel="Discuss Your Industry"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Services"
        secondaryCtaHref="/services"
      />

      <main>
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group rounded-[24px] bg-[#F4F5F7] hover:bg-white border border-transparent hover:border-[#0066CC]/30 hover:shadow-xl p-7 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0066CC]">
                      {industry.eyebrow}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white group-hover:bg-[#D4FA4B] text-[#0D0F12] transition-colors">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-semibold text-[#0D0F12] group-hover:text-[#0066CC] transition-colors">
                    {industry.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#525866] leading-relaxed">
                    {industry.summary}
                  </p>
                </div>

                <ul className="mt-6 pt-4 border-t border-[#E6E8EC] grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {industry.highlights.slice(0, 4).map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs text-[#374151]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#0066CC] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-[24px] bg-[#0D0F12] text-white p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D4FA4B]">
                Core Engineering Capabilities
              </p>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-semibold">
                Every industry solution backed by full-stack engineering &amp; SEO
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {SERVICES.slice(0, 6).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-full bg-white/10 hover:bg-[#D4FA4B] hover:text-[#0D0F12] px-4 py-2 text-xs font-semibold transition-colors"
                >
                  {s.shortTitle}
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
