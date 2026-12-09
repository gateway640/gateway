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
                  Gateway Webs IT Solutions delivers responsive websites, custom
                  software, e-commerce platforms, mobile applications, and
                  measurable SEO &amp; digital marketing across India.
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
                    <p className="text-sm font-semibold">{SITE_CONFIG.primaryPhone}</p>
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
                    <p className="text-sm font-semibold">{SITE_CONFIG.primaryEmail}</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-b border-white/10">
              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D4FA4B] mb-4">
                  Services
                </h3>
                <ul className="space-y-2.5 text-sm text-white/70">
                  <li>
                    <Link href="/services" className="hover:text-white transition-colors">
                      All Services Overview
                    </Link>
                  </li>
                  {SERVICES.slice(0, 7).map((s) => (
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

              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D4FA4B] mb-4">
                  Explore
                </h3>
                <ul className="space-y-2.5 text-sm text-white/70">
                  <li>
                    <Link href="/" className="hover:text-white transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-white transition-colors">
                      About Us &amp; Team
                    </Link>
                  </li>
                  <li>
                    <Link href="/portfolio" className="hover:text-white transition-colors">
                      Portfolio &amp; Works
                    </Link>
                  </li>
                  <li>
                    <Link href="/industries" className="hover:text-white transition-colors">
                      Industries We Serve
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="hover:text-white transition-colors">
                      Insights &amp; Blog
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-white transition-colors">
                      Contact &amp; Quote
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/mobile-app-development"
                      className="hover:text-white transition-colors"
                    >
                      Mobile App Development
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/website-maintenance"
                      className="hover:text-white transition-colors"
                    >
                      Website Maintenance
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D4FA4B] mb-4">
                  Cities Served
                </h3>
                <ul className="space-y-2.5 text-sm text-white/70">
                  {LOCATIONS.map((loc) => (
                    <li key={loc.slug}>
                      <Link
                        href={`/locations/${loc.slug}`}
                        className="hover:text-white transition-colors"
                      >
                        {loc.city}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#D4FA4B] mb-4">
                  Office Hubs
                </h3>
                <div className="space-y-4 text-xs text-white/65 leading-relaxed">
                  {OFFICE_LOCATIONS.map((loc) => (
                    <div key={loc.id}>
                      <p className="font-semibold text-white flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#34B3F7] shrink-0" />
                        {loc.city}, {loc.state}
                      </p>
                      <p className="mt-0.5">{loc.phone}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Legal & Copyright */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
              <p>© 2026 {SITE_CONFIG.legalName}. All Rights Reserved.</p>
              <div className="flex items-center gap-6">
                <Link
                  href="/privacy-policy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-conditions"
                  className="hover:text-white transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Refined Subtle Quick-Action Dock */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <a
          href={SITE_CONFIG.primaryPhoneHref}
          aria-label="Call Gateway Webs"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0D0F12] text-white px-4 text-xs font-semibold shadow-lg border border-white/15 hover:bg-[#1a1f26] transition-all"
        >
          <Phone className="h-3.5 w-3.5 text-[#D4FA4B]" />
          <span className="hidden sm:inline">Call</span>
        </a>
        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Gateway Webs"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] text-[#0D0F12] px-4 text-xs font-bold shadow-lg transition-all"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </>
  );
}
