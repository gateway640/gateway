import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Quote } from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import {
  CHAIRMAN_MESSAGE,
  OFFICE_LOCATIONS,
  SITE_CONFIG,
  TEAM_MEMBERS,
  VISION_AND_MISSION,
  WHY_CHOOSE_PILLARS,
} from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { buildAboutSchema, buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title:
    "About Gateway Webs | Leadership, Team & 10+ Years of Web, App & SEO Engineering",
  description:
    "Meet Gateway Webs IT Solutions—founded by G. Vijay Kumar in 2016. 10+ years delivering responsive websites, Android/iOS mobile apps, custom software, and SEO across Visakhapatnam, Kakinada, Hyderabad & globally.",
  path: "/about",
  keywords: [
    "about Gateway Webs",
    "G Vijay Kumar Gateway Webs",
    "web development company Visakhapatnam team",
    "IT solutions company Andhra Pradesh Telangana",
  ],
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={[
          buildAboutSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Us", path: "/about" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="About Gateway Webs"
        title="Engineering digital products that help ambitious brands grow."
        subtitle="Founded in 2016, Gateway Webs combines clean UI/UX design, full-stack web & mobile app engineering, custom software, and measurable SEO across India and globally."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        primaryCtaLabel="Work With Us"
        primaryCtaHref="/contact"
        secondaryCtaLabel="View Portfolio"
        secondaryCtaHref="/portfolio"
      />

      <main>
        {/* Chairman's Message + Key Stats */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-[#F4F5F7] shadow-lg">
                <Image
                  src="/images/team/boss.jpeg"
                  alt="G. Vijay Kumar - Founder, Chairman & CEO of Gateway Webs"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-lg">
                  <p className="text-sm font-bold text-[#0D0F12]">
                    {CHAIRMAN_MESSAGE.name}
                  </p>
                  <p className="text-xs text-[#0066CC] font-medium">
                    {CHAIRMAN_MESSAGE.title}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F5F7] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0066CC]">
                <Quote className="h-3.5 w-3.5" /> {CHAIRMAN_MESSAGE.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D0F12]">
                Trusted technology built around measurable business outcomes.
              </h2>

              <div className="mt-6 space-y-4 text-base text-[#4B5563] leading-relaxed">
                {CHAIRMAN_MESSAGE.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {[
                  { val: SITE_CONFIG.experienceYears, label: "Years Experience" },
                  { val: SITE_CONFIG.projectsCount, label: "Projects Delivered" },
                  { val: SITE_CONFIG.industriesCount, label: "Industries Served" },
                  { val: SITE_CONFIG.ratingValue, label: "Client Rating" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-[#F4F5F7] p-4"
                  >
                    <p className="text-2xl font-bold text-[#0D0F12]">
                      {stat.val}
                    </p>
                    <p className="text-xs text-[#717882] mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="bg-[#F8FAFC] border-y border-[#ECEFF3] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[24px] bg-[#0D0F12] text-white p-8 sm:p-10">
              <span className="inline-block rounded-full bg-[#D4FA4B] text-[#0D0F12] px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest">
                Vision
              </span>
              <h2 className="mt-4 text-2xl sm:text-3xl font-semibold">
                {VISION_AND_MISSION.vision.title}
              </h2>
              <p className="mt-3 text-base text-white/75 leading-relaxed">
                {VISION_AND_MISSION.vision.description}
              </p>
            </div>

            <div className="rounded-[24px] bg-white border border-[#E6E8EC] p-8 sm:p-10">
              <span className="inline-block rounded-full bg-[#E8F3FF] text-[#0066CC] px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest">
                Mission
              </span>
              <h2 className="mt-4 text-2xl sm:text-3xl font-semibold text-[#0D0F12]">
                {VISION_AND_MISSION.mission.title}
              </h2>
              <p className="mt-3 text-base text-[#525866] leading-relaxed">
                {VISION_AND_MISSION.mission.description}
              </p>
            </div>
          </div>
        </section>

        {/* Leadership & Team */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
              &bull; Our Team
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D0F12]">
              Dedicated builders &amp; client success leaders.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-[24px] bg-[#F4F5F7] overflow-hidden border border-[#E6E8EC] flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/4.5] w-full overflow-hidden">
                    <Image
                      src={member.image}
                      alt={`${member.name} - ${member.role}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-5">
                    {member.highlight && (
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#0066CC]">
                        {member.highlight}
                      </p>
                    )}
                    <h3 className="mt-1 text-lg font-semibold text-[#0D0F12]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-medium text-[#717882]">
                      {member.role}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm text-[#525866] leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Pillars */}
        <section className="bg-[#F8FAFC] border-y border-[#ECEFF3] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0D0F12] mb-8">
              Why clients partner with Gateway Webs
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="rounded-[24px] bg-white border border-[#E6E8EC] p-6"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#D4FA4B] text-xs font-bold text-[#0D0F12]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-[#0D0F12]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Offices */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
                &bull; Our Offices
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#0D0F12]">
                Visit our teams in Andhra Pradesh &amp; Telangana.
              </h2>
            </div>
            <Link
              href="/locations"
              className="text-xs font-bold uppercase tracking-wider text-[#0066CC] hover:underline inline-flex items-center gap-1"
            >
              All 9 Service Hubs <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OFFICE_LOCATIONS.map((office) => (
              <div
                key={office.id}
                className="rounded-[24px] bg-[#F4F5F7] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0066CC]">
                    {office.badge}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-[#0D0F12] inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#0066CC]" />
                    {office.city}, {office.state}
                  </h3>
                  <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                    {office.address} - {office.pincode}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6E8EC] flex items-center justify-between">
                  <a
                    href={office.phoneHref}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D0F12] hover:text-[#0066CC]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0066CC]" />
                    {office.phone}
                  </a>
                  <Link
                    href={`/locations/${office.slug}`}
                    className="text-xs font-semibold text-[#0066CC] hover:underline inline-flex items-center gap-1"
                  >
                    City Page <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <PreFooterCta />
      <Footer />
    </div>
  );
}
