import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { LOCATIONS, getLocationBySlug } from "@/data/locations";
import { SERVICES } from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocationSchema,
} from "@/lib/schema";

interface LocationPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};

  return buildMetadata({
    title: location.seoTitle,
    description: location.seoDescription,
    path: `/locations/${location.slug}`,
    keywords: location.seoKeywords,
  });
}

export default async function LocationDetailPage({
  params,
}: LocationPageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const otherLocations = LOCATIONS.filter((l) => l.slug !== location.slug);

  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={[
          buildLocationSchema(location),
          buildFaqSchema(location.faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: location.shortName, path: `/locations/${location.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={location.regionTag}
        title={location.heroTitle}
        subtitle={location.heroSubtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: location.city },
        ]}
        primaryCtaLabel={`Start Project in ${location.city}`}
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Services"
        secondaryCtaHref="/services"
      />

      <main>
        {/* Local Overview & Office Info */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
                &bull; {location.city}, {location.state}
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D0F12]">
                Website, mobile app &amp; software engineering in {location.city}
              </h2>
              <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
                {location.localIntro}
              </p>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#717882] mb-2.5">
                  Areas &amp; Markets Covered
                </p>
                <div className="flex flex-wrap gap-2">
                  {location.nearbyAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-[#F4F5F7] px-3.5 py-1.5 text-xs font-semibold text-[#0D0F12]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[24px] bg-[#0D0F12] text-white p-7 sm:p-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4FA4B] text-[#0D0F12] px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                <MapPin className="h-3 w-3" /> {location.nearestOfficeTitle}
              </span>
              <p className="mt-4 text-sm text-white/80 leading-relaxed">
                {location.nearestOfficeAddress}
              </p>
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-3">
                <a
                  href={location.nearestOfficePhoneHref}
                  className="inline-flex items-center gap-2 text-base font-bold text-[#D4FA4B]"
                >
                  <Phone className="h-4 w-4" />
                  {location.nearestOfficePhone}
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] text-[#0D0F12] px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Request Free Local Quote <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Delivered in This City */}
        <section className="bg-[#F8FAFC] border-y border-[#ECEFF3] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#0D0F12] mb-8">
              Digital &amp; engineering services available in {location.city}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {location.serviceHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] bg-white border border-[#E6E8EC] p-6"
                >
                  <h3 className="text-base font-semibold text-[#0D0F12]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct Links to Deep Service Pages */}
            <div className="mt-8 flex flex-wrap gap-2">
              {SERVICES.slice(0, 6).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-full bg-white hover:bg-[#D4FA4B] border border-[#E6E8EC] px-4 py-2 text-xs font-semibold text-[#0D0F12] transition-colors inline-flex items-center gap-1"
                >
                  {s.shortTitle} <ArrowUpRight className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Location FAQs */}
        <section className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-20">
          <h2 className="text-2xl sm:text-3xl font-semibold text-center text-[#0D0F12] mb-8">
            FAQs — {location.city} Web, App &amp; SEO Services
          </h2>
          <FaqAccordion items={location.faqs} />
        </section>

        {/* Other Hubs */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pb-14">
          <div className="rounded-[24px] bg-[#F4F5F7] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-[#0D0F12]">
              Explore other Gateway Webs regions
            </h2>
            <div className="flex flex-wrap gap-2">
              {otherLocations.map((loc) => (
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
      </main>

      <PreFooterCta
        title={`Grow your business in ${location.city} with Gateway Webs.`}
      />
      <Footer />
    </div>
  );
}
