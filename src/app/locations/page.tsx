import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Globe, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { LOCATIONS } from "@/data/locations";
import { OFFICE_LOCATIONS } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title:
    "Locations | Web, App & Software Development in Vizag, Srikakulam, Hyderabad & Global",
  description:
    "Gateway Webs delivers website development, Android & iOS mobile apps, custom software, and SEO across Visakhapatnam (Vizag), Srikakulam, Vizianagaram, Kakinada, Rajahmundry, Vijayawada, Hyderabad, Secunderabad & globally.",
  path: "/locations",
  keywords: [
    "web development Visakhapatnam Vizag",
    "app development Visakhapatnam",
    "web development Srikakulam",
    "app development Srikakulam",
    "website design Kakinada Rajahmundry Vijayawada",
    "software company Hyderabad Secunderabad",
    "global web development agency",
  ],
});

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Locations", path: "/locations" },
        ])}
      />

      <PageHero
        eyebrow="Regional & Global Hubs"
        title="Local IT expertise across Andhra & Telangana. Global delivery worldwide."
        subtitle="Partner directly with our Visakhapatnam HQ, Kakinada, and Hyderabad offices—or collaborate remotely from anywhere in the world."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Locations" },
        ]}
        primaryCtaLabel="Book Consultation"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Explore Services"
        secondaryCtaHref="/services"
      />

      <main>
        {/* Physical Offices */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-16 sm:pt-20 pb-10">
          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
            &bull; Physical Branch Network
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0D0F12]">
            Our offices in Visakhapatnam, Kakinada &amp; Hyderabad
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {OFFICE_LOCATIONS.map((office) => (
              <div
                key={office.id}
                className="rounded-[24px] bg-[#0D0F12] text-white p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="rounded-full bg-[#D4FA4B] text-[#0D0F12] px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                    {office.badge}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">
                    {office.city}, {office.state}
                  </h3>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">
                    {office.address} - {office.pincode}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <a
                    href={office.phoneHref}
                    className="inline-flex items-center gap-1.5 font-bold text-[#D4FA4B]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {office.phone}
                  </a>
                  <a
                    href={office.mapQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white/75 hover:text-white"
                  >
                    Google Maps <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* All 9 Dedicated City + Global Pages */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#0D0F12] mb-8">
            Dedicated web, app, software &amp; SEO service pages
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group rounded-[24px] bg-[#F4F5F7] hover:bg-white border border-transparent hover:border-[#0066CC]/30 hover:shadow-lg p-6 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0066CC] inline-flex items-center gap-1">
                      {loc.slug === "global" ? (
                        <Globe className="h-3 w-3" />
                      ) : (
                        <MapPin className="h-3 w-3" />
                      )}
                      {loc.regionTag}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white group-hover:bg-[#D4FA4B] text-[#0D0F12] transition-colors">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-[#0D0F12] group-hover:text-[#0066CC] transition-colors">
                    {loc.shortName}
                  </h3>
                  <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                    {loc.heroSubtitle}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E6E8EC] flex flex-wrap gap-1.5">
                  {loc.nearbyAreas.slice(0, 4).map((area) => (
                    <span
                      key={area}
                      className="rounded-md bg-white px-2 py-0.5 text-[10px] font-medium text-[#374151]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <PreFooterCta />
      <Footer />
    </div>
  );
}
