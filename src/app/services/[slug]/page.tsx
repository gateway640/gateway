import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { LOCATIONS } from "@/data/locations";
import { buildMetadata, SERVICE_KEYWORDS } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/schema";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    keywords: SERVICE_KEYWORDS[service.slug] ?? [service.title, service.eyebrow],
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    4
  );

  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={[
          buildServiceSchema(service),
          buildFaqSchema(service.faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={service.eyebrow}
        title={service.heroTitle}
        subtitle={service.heroSubtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
        primaryCtaLabel={`Start ${service.shortTitle}`}
        primaryCtaHref="/contact"
        secondaryCtaLabel="All Services"
        secondaryCtaHref="/services"
      />

      <main>
        {/* Overview & Highlights */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
                &bull; {service.title}
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D0F12]">
                {service.overviewHeading}
              </h2>
              <div className="mt-5 space-y-4 text-base text-[#4B5563] leading-relaxed">
                {service.overviewParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[24px] bg-[#0D0F12] text-white p-7 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D4FA4B]">
                Key Deliverables
              </p>
              <ul className="mt-5 space-y-3.5">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-[#D4FA4B] mt-0.5 shrink-0" />
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 pt-6 border-t border-white/10">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] text-[#0D0F12] px-6 py-3 text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Request Estimate <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="bg-[#F8FAFC] border-y border-[#ECEFF3] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-[#0D0F12]">
                {service.solutionsHeading}
              </h2>
              <p className="mt-2.5 text-base text-[#525866]">
                {service.solutionsSubheading}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.solutions.map((sol) => (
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
          </div>
        </section>

        {/* Approach / Stack + Why Us */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#0D0F12]">
                {service.techOrTypesHeading}
              </h2>
              <p className="mt-2 text-sm text-[#525866]">
                {service.techOrTypesSubheading}
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.techOrTypes.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#F4F5F7] p-5"
                  >
                    <h3 className="text-sm font-bold text-[#0D0F12]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#525866] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#0D0F12]">
                {service.whyHeading}
              </h2>
              <div className="mt-6 space-y-3.5">
                {service.whyPoints.map((pt, idx) => (
                  <div
                    key={pt.title}
                    className="rounded-2xl border border-[#E6E8EC] p-5 flex items-start gap-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D4FA4B] text-xs font-bold text-[#0D0F12]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#0D0F12]">
                        {pt.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#525866] leading-relaxed">
                        {pt.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section className="bg-[#0D0F12] text-white py-16 sm:py-20 mx-2.5 sm:mx-5 md:mx-6 rounded-[24px] md:rounded-[32px]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4FA4B]">
              &bull; Our Process
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              {service.processHeading}
            </h2>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-[24px] bg-white/6 border border-white/10 p-6"
                >
                  <span className="inline-block rounded-full bg-[#D4FA4B] text-[#0D0F12] px-3 py-1 text-xs font-bold">
                    Step {step.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-white/70 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Local & Global Availability Links */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
          <div className="rounded-[24px] bg-[#F4F5F7] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-lg font-semibold text-[#0D0F12] inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#0066CC]" />
                {service.shortTitle} Available Across India &amp; Worldwide
              </h2>
              <p className="mt-1 text-sm text-[#525866]">
                Dedicated local support in Visakhapatnam (Vizag), Srikakulam,
                Kakinada, Hyderabad &amp; global remote execution.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {LOCATIONS.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="rounded-full bg-white hover:bg-[#D4FA4B] border border-[#E6E8EC] px-3.5 py-1.5 text-xs font-semibold text-[#0D0F12] transition-colors"
                >
                  {loc.shortName}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Service FAQs */}
        <section className="bg-[#F8FAFC] border-y border-[#ECEFF3] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-center text-[#0D0F12] mb-8">
              {service.shortTitle} FAQs
            </h2>
            <FaqAccordion items={service.faqs} />
          </div>
        </section>

        {/* Related Services */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#0D0F12]">
              Explore complementary services
            </h2>
            <Link
              href="/services"
              className="text-xs font-bold uppercase tracking-wider text-[#0066CC] hover:underline"
            >
              View All 12
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group rounded-2xl bg-[#F4F5F7] hover:bg-white border border-transparent hover:border-[#0066CC]/30 p-5 flex flex-col justify-between transition-all"
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#0066CC]">
                    {rel.category}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#0D0F12] group-hover:text-[#0066CC]">
                    {rel.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#525866] line-clamp-2">
                    {rel.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0D0F12]">
                  Explore <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <PreFooterCta
        title={`Ready to launch ${service.shortTitle.toLowerCase()} with Gateway Webs?`}
      />
      <Footer />
    </div>
  );
}
