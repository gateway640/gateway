import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { Navbar } from "./Navbar";
import { HeroShowcaseArc } from "./HeroShowcaseArc";
import { SITE_CONFIG } from "@/data/site";

export function HomeHero() {
  return (
    <section className="px-2.5 sm:px-5 md:px-6 pt-2.5 sm:pt-4">
      <div className="relative overflow-hidden rounded-[24px] md:rounded-[32px] bg-[#0066CC] shadow-xl">
        {/* Sky + Clouds Background Matching Reference */}
        <div className="absolute inset-0">
          <Image
            src="/images/sky-clouds.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
          {/* Rich top azure veil ensuring razor-sharp white typography legibility */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,95,196,0.92) 0%, rgba(16,134,232,0.72) 48%, rgba(45,168,244,0.18) 82%, rgba(255,255,255,0.06) 100%)",
            }}
          />
        </div>

        {/* Embedded Navbar */}
        <Navbar />

        {/* Centered Hero Content */}
        <div className="relative z-10 mx-auto max-w-5xl px-5 pt-6 sm:pt-10 pb-2 text-center">
          <h1 className="mx-auto max-w-3xl text-[36px] sm:text-[50px] md:text-[60px] font-medium tracking-[-0.03em] leading-[1.08] text-white">
            Building the future with
            <br />
            web, SEO &amp; strategy
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-[14px] sm:text-[15.5px] leading-relaxed text-white/90 font-normal">
            Gateway Webs helps businesses across India unlock digital growth
            through responsive websites, e-commerce, mobile apps, and result-driven SEO.
          </p>

          {/* Dual Pill CTAs Matching Reference */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/portfolio"
              className="rounded-full bg-[#062E5C]/55 hover:bg-[#062E5C]/80 backdrop-blur-md border border-white/25 px-7 py-3.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-white transition-all duration-200"
            >
              View Portfolio
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] pl-6 pr-2 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-[#0D0F12] shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Get Started</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0D0F12] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Signature Curved 3D Floating Card Arc over Clouds */}
        <div className="relative z-10">
          <HeroShowcaseArc />
        </div>

        {/* Rating Badge over Soft Cloud Horizon */}
        <div className="relative z-10 pb-8 sm:pb-10 pt-2 text-center">
          <p className="text-xs sm:text-[13px] font-medium text-white drop-shadow-sm">
            Rated {SITE_CONFIG.ratingValue} by {SITE_CONFIG.clientsCount} clients across India
          </p>
          <div
            className="mt-1.5 flex items-center justify-center gap-1"
            aria-label="Rated 4.9 out of 5 stars"
          >
            {[0, 1, 2, 3, 4].map((idx) => (
              <Star
                key={idx}
                className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24] drop-shadow-sm"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: { label: string; href?: string }[];
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  primaryCtaLabel = "Get Free Quote",
  primaryCtaHref = "/contact",
  secondaryCtaLabel,
  secondaryCtaHref,
}: PageHeroProps) {
  return (
    <section className="px-2.5 sm:px-5 md:px-6 pt-2.5 sm:pt-4">
      <div className="relative overflow-hidden rounded-[24px] md:rounded-[32px] bg-[#0066CC] shadow-lg">
        {/* Sky + Clouds Background */}
        <div className="absolute inset-0">
          <Image
            src="/images/sky-clouds.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,95,196,0.92) 0%, rgba(16,134,232,0.78) 60%, rgba(52,179,247,0.38) 100%)",
            }}
          />
        </div>

        <Navbar />

        <div className="relative z-10 mx-auto max-w-4xl px-5 pt-6 pb-14 sm:pt-10 sm:pb-16 text-center">
          {/* Breadcrumb + Eyebrow Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1.5 text-[11px] font-medium tracking-wide text-white/90">
            {breadcrumbs.map((bc, idx) => (
              <span key={bc.label} className="inline-flex items-center gap-2">
                {idx > 0 && <span className="text-white/50">/</span>}
                {bc.href ? (
                  <Link href={bc.href} className="hover:text-white transition-colors">
                    {bc.label}
                  </Link>
                ) : (
                  <span className="text-[#D4FA4B] font-semibold">{bc.label}</span>
                )}
              </span>
            ))}
          </div>

          <p className="mt-5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#D4FA4B]">
            • {eyebrow}
          </p>

          <h1 className="mx-auto mt-3 max-w-3xl text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.1] text-white">
            {title}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-[14px] sm:text-[15.5px] leading-relaxed text-white/90">
            {subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            {secondaryCtaLabel && secondaryCtaHref && (
              <Link
                href={secondaryCtaHref}
                className="rounded-full bg-[#062E5C]/55 hover:bg-[#062E5C]/80 backdrop-blur-md border border-white/25 px-6 py-3 text-[11px] font-semibold tracking-[0.12em] uppercase text-white transition-all"
              >
                {secondaryCtaLabel}
              </Link>
            )}

            <Link
              href={primaryCtaHref}
              className="group inline-flex items-center gap-3 rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] pl-6 pr-2 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-[#0D0F12] shadow-md transition-all hover:-translate-y-0.5"
            >
              <span>{primaryCtaLabel}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0D0F12] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
