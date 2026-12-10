import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <PageHero
        eyebrow="404 Not Found"
        title="This page has moved or doesn't exist."
        subtitle="Explore our website development, mobile app, custom software, SEO services, or local hubs below."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "404" }]}
        primaryCtaLabel="Back to Home"
        primaryCtaHref="/"
        secondaryCtaLabel="View Services"
        secondaryCtaHref="/services"
      />

      <main className="mx-auto max-w-4xl px-5 py-14 text-center">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Services (12)", href: "/services" },
            { label: "Portfolio", href: "/portfolio" },
            { label: "Vizag & Srikakulam Hubs", href: "/locations" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl bg-[#F4F5F7] hover:bg-[#D4FA4B] p-5 text-sm font-semibold text-[#0D0F12] inline-flex items-center justify-center gap-2 transition-colors"
            >
              {item.label} <ArrowUpRight className="h-4 w-4" />
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
