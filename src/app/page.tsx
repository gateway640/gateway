import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Globe,
  Lightbulb,
  MapPin,
  Star,
} from "lucide-react";
import { HomeHero } from "@/components/HeroSkyFrame";
import { LogoMarquee } from "@/components/LogoMarquee";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import {
  GLOBAL_MARKETS,
  HOME_FAQS,
  OFFICE_LOCATIONS,
  SITE_CONFIG,
  TECH_STACK_GROUPS,
  TESTIMONIALS,
  WHY_CHOOSE_PILLARS,
} from "@/data/site";
import { SERVICES } from "@/data/services";
import { INDUSTRIES } from "@/data/industries";
import { LOCATIONS } from "@/data/locations";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { BLOG_ARTICLES } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title:
    "Gateway Webs | Website Development, Mobile Apps, Custom Software & Global SEO Agency",
  description:
    "World-class website development, Android & iOS mobile app development, custom CRM/ERP software, e-commerce, and #1 technical SEO agency serving Visakhapatnam (Vizag), Srikakulam, Hyderabad, India & worldwide.",
  path: "/",
  keywords: [
    "website development company",
    "mobile app development agency",
    "custom software development company",
    "best SEO services agency",
    "web development in Vizag",
    "app development in Vizag",
    "web development in Srikakulam",
    "app development in Srikakulam",
    "Next.js React agency India",
  ],
});

export default function HomePage() {
  const featuredServices = SERVICES.slice(0, 6);
  const featuredWork = PORTFOLIO_PROJECTS.slice(0, 3);
  const latestPosts = BLOG_ARTICLES.slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd data={buildFaqSchema(HOME_FAQS)} />

      {/* 1. Reference Sky-Cloud Hero Card */}
      <HomeHero />

      {/* 2. Muted Client & Engineering Trust Strip */}
      <LogoMarquee />

      <main>
        {/* 3. Editorial About Bento Section (Exact Reference Layout) */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
          <div className="text-center max-w-4xl mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#717882]">
              &bull; About Us
            </p>
            <h2 className="mt-4 text-3xl sm:text-5xl md:text-[52px] font-medium tracking-[-0.03em] leading-[1.12] text-[#0D0F12]">
              A global engineering partner
              <br className="hidden sm:inline" /> dedicated to building{" "}
              <span className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#34B3F7] text-white align-middle mx-1 shadow-sm">
                <Globe className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>{" "}
              smarter
              <br />
              <span className="text-[#8A9099]">
                and{" "}
                <span className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#D4FA4B] text-[#0D0F12] align-middle mx-1 shadow-sm">
                  <Lightbulb className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>{" "}
                faster digital products
              </span>
            </h2>
          </div>

          {/* 3-Column Bento Grid Matching Reference */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Left Tall Sky Portrait Metric Card */}
            <div className="relative min-h-[340px] rounded-[24px] overflow-hidden bg-[#168EEA] shadow-sm group">
              <Image
                src="/images/team/vishalakshi.jpeg"
                alt="Gateway Webs Operations & Engineering Leadership"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062E5C]/80 via-[#0066CC]/20 to-[#0066CC]/35" />

              <div className="relative z-10 h-full flex flex-col justify-between p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-tight text-white">
                    GATEWAY WEBS
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0D0F12] shadow-sm">
                    <BarChart3 className="h-4 w-4" />
                  </span>
                </div>

                <div className="rounded-2xl bg-white p-5 shadow-lg">
                  <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D0F12]">
                    {SITE_CONFIG.projectsCount}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[#525866] leading-relaxed">
                    Websites, Android &amp; iOS apps, custom software, and SEO
                    campaigns delivered across 10+ industries.
                  </p>
                </div>
              </div>
            </div>

            {/* Center Tall Light-Gray Client Satisfaction Card */}
            <div className="rounded-[24px] bg-[#F4F5F7] p-6 sm:p-7 flex flex-col justify-between min-h-[340px]">
              <div>
                <p className="text-xs font-medium text-[#717882]">
                  Client satisfaction score
                </p>
                <p className="mt-1.5 text-4xl sm:text-5xl font-semibold tracking-tight text-[#0D0F12]">
                  {SITE_CONFIG.ratingValue}
                </p>
              </div>

              <div className="my-6 flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {[
                    "/images/team/boss.jpeg",
                    "/images/team/vishalakshi.jpeg",
                    "/images/team/sirisha.jpeg",
                    "/images/team/bharati.jpeg",
                  ].map((src, idx) => (
                    <div
                      key={src}
                      className="relative h-10 w-10 rounded-full overflow-hidden border-2 border-white shadow-sm"
                    >
                      <Image
                        src={src}
                        alt={`Gateway Webs specialist ${idx + 1}`}
                        fill
                        sizes="40px"
                        className="object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#0066CC]">
                  150+ Happy Clients
                </span>
              </div>

              <p className="text-sm text-[#374151] leading-relaxed">
                &ldquo;{TESTIMONIALS[1].quote}&rdquo;
              </p>
            </div>

            {/* Right Stacked Lime + Obsidian Dark Pair */}
            <div className="flex flex-col gap-5">
              <div className="flex-1 rounded-[24px] bg-[#D4FA4B] p-6 sm:p-7 flex flex-col justify-between">
                <p className="text-xs font-semibold text-[#0D0F12]/75">
                  Engineering Track Record
                </p>
                <p className="my-3 text-4xl sm:text-5xl font-semibold tracking-tight text-[#0D0F12]">
                  {SITE_CONFIG.experienceYears} Years
                </p>
                <p className="text-xs sm:text-[13px] text-[#0D0F12]/80 leading-relaxed font-medium">
                  Full-stack websites, mobile apps, CRM/ERP software, and local
                  to global search optimization since 2016.
                </p>
              </div>

              <div className="rounded-[24px] bg-[#0D0F12] text-white px-6 py-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-white/60">Regional &amp; Global</p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    India &amp; Worldwide
                  </p>
                </div>
                <p className="text-3xl sm:text-4xl font-semibold tracking-tight">
                  8+ Hubs
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Core Services Bento Section */}
        <section className="bg-[#F8FAFC] border-y border-[#ECEFF3] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
                  &bull; Core Services
                </p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0D0F12]">
                  Websites, mobile apps, software &amp; SEO engineered to rank first.
                </h2>
                <p className="mt-3 text-base text-[#525866] leading-relaxed">
                  End-to-end product engineering and search growth solutions built
                  for startups, SMEs, and enterprises.
                </p>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#0D0F12] hover:bg-[#0066CC] text-white px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors self-start md:self-auto"
              >
                Explore All 12 Services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group rounded-[24px] bg-white border border-[#E6E8EC] hover:border-[#0066CC]/30 hover:shadow-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F4F5F7] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0066CC]">
                        {service.category}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F7] group-hover:bg-[#D4FA4B] text-[#0D0F12] transition-colors">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#0D0F12] group-hover:text-[#0066CC] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#525866] leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-[#ECEFF3] space-y-1.5">
                    {service.highlights.slice(0, 2).map((h) => (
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

            {/* Compact Links to Remaining 6 Services */}
            <div className="mt-6 rounded-[24px] bg-white border border-[#E6E8EC] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#717882]">
                Additional Growth &amp; Care Services:
              </span>
              <div className="flex flex-wrap gap-2">
                {SERVICES.slice(6).map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="rounded-full bg-[#F4F5F7] hover:bg-[#D4FA4B] px-4 py-2 text-xs font-semibold text-[#0D0F12] transition-colors inline-flex items-center gap-1"
                  >
                    {s.shortTitle} <ArrowUpRight className="h-3 w-3" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Technology Stack & Engineering Depth */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
              &bull; Engineering Stack
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0D0F12]">
              Modern technologies powering websites, mobile apps &amp; software.
            </h2>
            <p className="mt-3 text-base text-[#525866] leading-relaxed">
              We build with proven, search-friendly frameworks selected around
              speed, security, and long-term scalability.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TECH_STACK_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-[24px] bg-[#F4F5F7] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0066CC]">
                    {group.category}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-[#0D0F12]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#525866] leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-white border border-[#E6E8EC] px-2.5 py-1 text-[11px] font-semibold text-[#0D0F12]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Featured Portfolio Work */}
        <section className="bg-[#0D0F12] text-white py-16 sm:py-24 mx-2.5 sm:mx-5 md:mx-6 rounded-[24px] md:rounded-[32px]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#D4FA4B]">
                  &bull; Selected Work
                </p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em]">
                  Real client platforms launched &amp; ranking across India.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-white/70">
                  Explore live production websites and digital solutions built
                  for logistics, local services, B2B industrial, events, and NGOs.
                </p>
              </div>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] text-[#0D0F12] px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors self-start md:self-auto"
              >
                View All Case Studies <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredWork.map((project) => (
                <Link
                  key={project.slug}
                  href={`/portfolio/${project.slug}`}
                  className="group rounded-[24px] bg-white/6 border border-white/10 overflow-hidden hover:border-[#D4FA4B]/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={project.image}
                        alt={`${project.title} website design`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#0D0F12]/85 px-3 py-1 text-[11px] font-bold text-[#D4FA4B]">
                        {project.index}
                      </span>
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-[#D4FA4B] font-medium">
                        {project.category} &bull; {project.location}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-white group-hover:text-[#D4FA4B] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-white/70 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 flex items-center justify-between text-xs font-semibold text-white/80">
                    <span>Read Case Study</span>
                    <ArrowUpRight className="h-4 w-4 text-[#D4FA4B]" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Why Choose Gateway Webs + Locations & Global Reach */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
                &bull; Why Gateway Webs
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0D0F12]">
                Local presence in Andhra &amp; Telangana. Engineering built for the world.
              </h2>
              <p className="mt-4 text-base text-[#525866] leading-relaxed">
                With physical offices in Visakhapatnam (Vizag HQ), Kakinada, and
                Hyderabad, we serve North Coastal AP including Srikakulam and
                Vizianagaram, pan-India brands, and international clients cleanly.
              </p>

              <div className="mt-6 space-y-3">
                {GLOBAL_MARKETS.map((m) => (
                  <div
                    key={m.region}
                    className="rounded-2xl bg-[#F4F5F7] px-4 py-3.5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0066CC]">
                      {m.region}
                    </p>
                    <p className="mt-1 text-xs text-[#374151] leading-relaxed">
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-[24px] bg-[#F4F5F7] p-6"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-[#0066CC] shadow-sm">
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

              {/* City Hub Links */}
              <div className="rounded-[24px] border border-[#E6E8EC] p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-sm font-semibold text-[#0D0F12] inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#0066CC]" />
                    Dedicated Web, App &amp; SEO Hubs
                  </h3>
                  <Link
                    href="/locations"
                    className="text-xs font-semibold text-[#0066CC] hover:underline"
                  >
                    All Locations
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {LOCATIONS.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                        loc.slug === "visakhapatnam" ||
                        loc.slug === "srikakulam" ||
                        loc.slug === "global"
                          ? "bg-[#E8F3FF] text-[#0066CC] hover:bg-[#D4FA4B] hover:text-[#0D0F12]"
                          : "bg-[#F4F5F7] text-[#374151] hover:bg-[#D4FA4B] hover:text-[#0D0F12]"
                      }`}
                    >
                      {loc.shortName}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Industries Strip */}
        <section className="bg-[#F8FAFC] border-y border-[#ECEFF3] py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
                  &bull; Industries We Serve
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#0D0F12]">
                  Tailored digital platforms for 10+ verticals.
                </h2>
              </div>
              <Link
                href="/industries"
                className="text-xs font-bold uppercase tracking-wider text-[#0066CC] hover:underline inline-flex items-center gap-1"
              >
                All Industries <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {INDUSTRIES.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="group rounded-2xl bg-white border border-[#E6E8EC] hover:border-[#0066CC]/40 p-4 flex items-center justify-between transition-all hover:shadow-md"
                >
                  <span className="text-sm font-semibold text-[#0D0F12] group-hover:text-[#0066CC]">
                    {ind.shortTitle}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] group-hover:text-[#0066CC]" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Verified Client Testimonials */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
              &bull; Client Testimonials
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0D0F12]">
              Trusted by founders &amp; businesses across India.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-[24px] bg-[#F4F5F7] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-0.5 mb-4">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#272D37] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6E8EC] flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0D0F12] text-xs font-bold text-[#D4FA4B]">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#0D0F12]">{t.name}</p>
                    <p className="text-[11px] text-[#717882]">
                      {t.projectType} &bull; {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 10. Deep SEO FAQ Section */}
        <section className="bg-[#F8FAFC] border-y border-[#ECEFF3] py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <div className="text-center mb-10">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
                &bull; Frequently Asked Questions
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0D0F12]">
                Everything about our web, app, software &amp; SEO work
              </h2>
            </div>

            <FaqAccordion items={HOME_FAQS} />
          </div>
        </section>

        {/* 11. Latest Engineering & SEO Insights */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
                &bull; Insights &amp; Playbooks
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#0D0F12]">
                Guides on web, mobile apps, software &amp; #1 SEO.
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-xs font-bold uppercase tracking-wider text-[#0066CC] hover:underline inline-flex items-center gap-1"
            >
              Read All Articles <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-[24px] bg-[#F4F5F7] hover:bg-white border border-transparent hover:border-[#0066CC]/25 hover:shadow-lg p-6 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-[#0066CC] uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span className="text-[#717882]">{post.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-[#0D0F12] group-hover:text-[#0066CC] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#525866] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6E8EC] flex items-center justify-between text-xs font-bold text-[#0D0F12]">
                  <span>{post.publishedAt}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#0066CC]" />
                </div>
              </Link>
            ))}
          </div>

          {/* Subtle Offices Quick Strip */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
            {OFFICE_LOCATIONS.map((office) => (
              <Link
                key={office.id}
                href={`/locations/${office.slug}`}
                className="rounded-2xl border border-[#E6E8EC] hover:border-[#0066CC]/40 p-5 flex items-center justify-between transition-colors"
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#0066CC]">
                    {office.badge}
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#0D0F12]">
                    {office.city}, {office.state}
                  </p>
                  <p className="mt-1 text-xs text-[#525866]">{office.phone}</p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F5F7] text-[#0D0F12]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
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
