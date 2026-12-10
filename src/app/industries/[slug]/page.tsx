import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { INDUSTRIES, getIndustryBySlug } from "@/data/industries";
import { SERVICES } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildIndustrySchema,
} from "@/lib/schema";

interface IndustryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return buildMetadata({
    title: industry.seoTitle,
    description: industry.seoDescription,
    path: `/industries/${industry.slug}`,
    keywords: [
      industry.title,
      `${industry.shortTitle} website development`,
      `${industry.shortTitle} mobile app development`,
      `${industry.shortTitle} SEO India`,
    ],
  });
}

export default async function IndustryDetailPage({
  params,
}: IndustryPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const otherIndustries = INDUSTRIES.filter((i) => i.slug !== industry.slug);

  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={[
          buildIndustrySchema(industry),
          buildFaqSchema(industry.faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: industry.shortTitle, path: `/industries/${industry.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={industry.eyebrow}
        title={industry.heroTitle}
        subtitle={industry.heroSubtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry.shortTitle },
        ]}
        primaryCtaLabel={`Build for ${industry.shortTitle}`}
        primaryCtaHref="/contact"
        secondaryCtaLabel="All Industries"
        secondaryCtaHref="/industries"
      />

      <main>
        {/* Overview */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
                &bull; {industry.title}
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D0F12]">
                {industry.overviewHeading}
              </h2>
              <div className="mt-5 space-y-4 text-base text-[#4B5563] leading-relaxed">
                {industry.overviewParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[24px] bg-[#0D0F12] text-white p-7 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D4FA4B]">
                Built-In Industry Highlights
              </p>
              <ul className="mt-5 space-y-3">
                {industry.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-[#D4FA4B] mt-0.5 shrink-0" />
                    <span className="text-white/90">{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2.5">
                  Organizations We Serve
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {industry.organizations.map((org) => (
                    <span
                      key={org}
                      className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/85"
                    >
                      {org}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section className="bg-[#F8FAFC] border-y border-[#ECEFF3] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#0D0F12] mb-8">
              Specialized {industry.shortTitle} capabilities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {industry.solutions.map((sol) => (
                <div
                  key={sol.title}
                  className="rounded-[24px] bg-white border border-[#E6E8EC] p-6"
                >
                  <h3 className="text-lg font-semibold text-[#0D0F12]">
                    {sol.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                    {sol.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {industry.keyFeatures.map((feat) => (
                <div key={feat.title} className="rounded-2xl bg-[#F4F5F7] p-5">
                  <h3 className="text-sm font-bold text-[#0D0F12]">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#525866] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-20">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center text-[#0D0F12] mb-8">
            {industry.shortTitle} Solution FAQs
          </h2>
          <FaqAccordion items={industry.faqs} />
        </section>

        {/* Cross Links */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pb-14 space-y-4">
          <div className="rounded-[24px] bg-[#F4F5F7] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <span className="text-sm font-semibold text-[#0D0F12]">
              Core services for {industry.shortTitle}:
            </span>
            <div className="flex flex-wrap gap-2">
              {SERVICES.slice(0, 6).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-full bg-white hover:bg-[#D4FA4B] border border-[#E6E8EC] px-3.5 py-1.5 text-xs font-semibold text-[#0D0F12] transition-colors inline-flex items-center gap-1"
                >
                  {s.shortTitle} <ArrowUpRight className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-[#E6E8EC] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <span className="text-sm font-semibold text-[#0D0F12]">
              Other industries we serve:
            </span>
            <div className="flex flex-wrap gap-2">
              {otherIndustries.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="rounded-full bg-[#F4F5F7] hover:bg-[#D4FA4B] px-3.5 py-1.5 text-xs font-semibold text-[#0D0F12] transition-colors"
                >
                  {ind.shortTitle}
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
