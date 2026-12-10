import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG, OFFICE_LOCATIONS } from "@/data/site";
import { SERVICES } from "@/data/services";
import { LOCATIONS } from "@/data/locations";

export function Footer() {
  return (
    <>
      <footer className="px-2.5 sm:px-5 md:px-6 pb-4">
        <div className="rounded-[24px] md:rounded-[32px] bg-[#0D0F12] text-white px-6 py-12 sm:px-10 sm:py-16">
          <div className="mx-auto max-w-7xl">
            {/* Top Brand + Direct Contact Row */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 pb-10 border-b border-white/10">
              <div className="max-w-md">
                <BrandLogo variant="light" />
                <p className="mt-4 text-sm text-white/65 leading-relaxed">
                  Gateway Webs IT Solutions engineers fast websites, Android &amp;
                  iOS mobile apps, custom CRM/ERP software, e-commerce platforms,
                  and #1 SEO campaigns across India and worldwide.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SITE_CONFIG.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-white/8 hover:bg-[#D4FA4B] hover:text-[#0D0F12] px-3.5 py-1.5 text-xs font-medium text-white/80 transition-colors"
                    >
                      {s.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="inline-flex items-center gap-3 rounded-2xl bg-white/6 hover:bg-white/12 border border-white/10 px-5 py-3.5 transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D4FA4B]" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/50">
                      Call Helpline
                    </p>
                    <p className="text-sm font-semibold">
                      {SITE_CONFIG.primaryPhone}
                    </p>
                  </div>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.primaryEmail}`}
                  className="inline-flex items-center gap-3 rounded-2xl bg-white/6 hover:bg-white/12 border border-white/10 px-5 py-3.5 transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#34B3F7]" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/50">
                      Email Us
                    </p>
                    <p className="text-sm font-semibold">
                      {SITE_CONFIG.primaryEmail}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-10 border-b border-white/10">
              {/* Column 1: Core Engineering */}
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4FA4B] mb-4">
                  Web, App &amp; Software
                </h3>
                <ul className="space-y-2.5 text-sm text-white/70">
                  {SERVICES.slice(0, 6).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="hover:text-white transition-colors"
                      >
                        {s.shortTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: SEO, Growth & Care */}
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4FA4B] mb-4">
                  SEO, Growth &amp; Care
                </h3>
                <ul className="space-y-2.5 text-sm text-white/70">
                  {SERVICES.slice(6).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="hover:text-white transition-colors"
                      >
                        {s.shortTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Cities & Global */}
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4FA4B] mb-4">
                  Service Locations
                </h3>
                <ul className="space-y-2.5 text-sm text-white/70">
                  {LOCATIONS.map((loc) => (
                    <li key={loc.slug}>
                      <Link
                        href={`/locations/${loc.slug}`}
                        className="hover:text-white transition-colors"
                      >
                        {loc.shortName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Company & Resources */}
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4FA4B] mb-4">
                  Company &amp; Links
                </h3>
                <ul className="space-y-2.5 text-sm text-white/70">
                  <li>
                    <Link href="/about" className="hover:text-white transition-colors">
                      About Gateway Webs
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services"
                      className="hover:text-white transition-colors"
                    >
                      All Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/portfolio"
                      className="hover:text-white transition-colors"
                    >
                      Portfolio &amp; Case Studies
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/industries"
                      className="hover:text-white transition-colors"
                    >
                      Industries We Serve
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/locations"
                      className="hover:text-white transition-colors"
                    >
                      India &amp; Global Hubs
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="hover:text-white transition-colors">
                      SEO &amp; Tech Blog
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="hover:text-white transition-colors"
                    >
                      Contact &amp; Free Quote
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/privacy-policy"
                      className="hover:text-white transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/terms-conditions"
                      className="hover:text-white transition-colors"
                    >
                      Terms &amp; Conditions
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Physical Offices Compact Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-8 border-b border-white/10">
              {OFFICE_LOCATIONS.map((office) => (
                <div
                  key={office.id}
                  className="rounded-2xl bg-white/5 border border-white/8 p-4"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-sm font-semibold text-white inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#D4FA4B]" />
                      {office.city}, {office.state}
                    </span>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/10 text-white/75">
                      {office.badge}
                    </span>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">
                    {office.address} - {office.pincode}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <a
                      href={office.phoneHref}
                      className="text-[#D4FA4B] font-medium hover:underline"
                    >
                      {office.phone}
                    </a>
                    <a
                      href={office.mapQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-white/65 hover:text-white"
                    >
                      Maps <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Copyright */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
              <p>
                &copy; 2026 {SITE_CONFIG.legalName}. All Rights Reserved.
              </p>
              <p>
                Website Development &bull; Mobile Apps &bull; Custom Software
                &bull; SEO &bull; India &amp; Global
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Clean Floating Quick-Action WhatsApp & Call Pill */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <a
          href={SITE_CONFIG.primaryPhoneHref}
          aria-label="Call Gateway Webs"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0D0F12] text-white shadow-lg border border-white/15 hover:scale-105 transition-transform"
        >
          <Phone className="h-4 w-4 text-[#D4FA4B]" />
        </a>
        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white px-4 h-11 text-xs font-bold shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </>
  );
}
