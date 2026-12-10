"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SERVICES } from "@/data/services";
import { INDUSTRIES } from "@/data/industries";
import { LOCATIONS } from "@/data/locations";
import { SITE_CONFIG } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "more" | null>(
    null
  );
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 340);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinkClass =
    "text-[11px] font-semibold tracking-[0.12em] uppercase text-white/90 hover:text-white transition-colors inline-flex items-center gap-1 py-2";

  const closeAll = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Integrated Hero Navbar matching Reference Design */}
      <header ref={navRef} className="relative z-40 w-full">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <BrandLogo variant="light" />

          {/* Center Minimalist Nav */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Main navigation"
          >
            <Link href="/" className={navLinkClass}>
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("services")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === "services" ? null : "services"
                  )
                }
                className={navLinkClass}
                aria-expanded={openDropdown === "services"}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "services" && (
                <div className="absolute left-1/2 top-full pt-2.5 -translate-x-1/2 w-[560px]">
                  <div className="rounded-2xl bg-white p-5 shadow-2xl border border-black/5 text-[#0D0F12]">
                    <div className="flex items-center justify-between border-b border-[#E6E8EC] pb-3 mb-3">
                      <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#717882]">
                        Web, App, Software &amp; SEO Services
                      </span>
                      <Link
                        href="/services"
                        onClick={closeAll}
                        className="text-xs font-semibold text-[#0066CC] hover:underline inline-flex items-center gap-1"
                      >
                        All 12 Services <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={closeAll}
                          className="group rounded-xl px-3 py-2 hover:bg-[#F4F5F7] transition-colors flex items-center justify-between"
                        >
                          <span className="text-[13px] font-medium text-[#0D0F12] group-hover:text-[#0066CC]">
                            {service.shortTitle}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#9CA3AF] group-hover:text-[#0066CC]" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/about" className={navLinkClass}>
              About Us
            </Link>

            <Link href="/portfolio" className={navLinkClass}>
              Portfolio
            </Link>

            {/* More Links Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("more")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown(openDropdown === "more" ? null : "more")
                }
                className={navLinkClass}
                aria-expanded={openDropdown === "more"}
              >
                <span>More Links</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === "more" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === "more" && (
                <div className="absolute left-1/2 top-full pt-2.5 -translate-x-1/2 w-[560px]">
                  <div className="rounded-2xl bg-white p-5 shadow-2xl border border-black/5 text-[#0D0F12]">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className="flex items-center justify-between border-b border-[#E6E8EC] pb-2 mb-2.5">
                          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#717882]">
                            Locations &amp; Global
                          </span>
                          <Link
                            href="/locations"
                            onClick={closeAll}
                            className="text-[11px] font-semibold text-[#0066CC] hover:underline"
                          >
                            All Hubs
                          </Link>
                        </div>
                        <div className="grid grid-cols-1 gap-1">
                          {LOCATIONS.map((loc) => (
                            <Link
                              key={loc.slug}
                              href={`/locations/${loc.slug}`}
                              onClick={closeAll}
                              className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-[#0D0F12] hover:bg-[#F4F5F7] hover:text-[#0066CC] transition-colors flex items-center justify-between"
                            >
                              <span>{loc.shortName}</span>
                              {loc.slug === "visakhapatnam" && (
                                <span className="text-[10px] font-semibold text-[#0066CC] bg-[#E8F3FF] px-1.5 py-0.5 rounded">
                                  HQ
                                </span>
                              )}
                              {loc.slug === "global" && (
                                <span className="text-[10px] font-semibold text-[#0D0F12] bg-[#D4FA4B] px-1.5 py-0.5 rounded">
                                  Global
                                </span>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between border-b border-[#E6E8EC] pb-2 mb-2.5">
                            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#717882]">
                              Industries
                            </span>
                            <Link
                              href="/industries"
                              onClick={closeAll}
                              className="text-[11px] font-semibold text-[#0066CC] hover:underline"
                            >
                              View All
                            </Link>
                          </div>
                          <div className="grid grid-cols-1 gap-1">
                            {INDUSTRIES.slice(0, 6).map((ind) => (
                              <Link
                                key={ind.slug}
                                href={`/industries/${ind.slug}`}
                                onClick={closeAll}
                                className="rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-[#0D0F12] hover:bg-[#F4F5F7] hover:text-[#0066CC] transition-colors"
                              >
                                {ind.shortTitle}
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="border-t border-[#E6E8EC] pt-3 mt-3 grid grid-cols-2 gap-1.5">
                          <Link
                            href="/blog"
                            onClick={closeAll}
                            className="rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-[#0D0F12] bg-[#F4F5F7] hover:bg-[#E8F3FF] hover:text-[#0066CC] text-center"
                          >
                            Blog &amp; Guides
                          </Link>
                          <Link
                            href="/contact"
                            onClick={closeAll}
                            className="rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-[#0D0F12] bg-[#D4FA4B] hover:bg-[#c5ee31] text-center"
                          >
                            Contact Us
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Electric Lime Pill CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] text-[#0D0F12] text-[11px] font-bold tracking-[0.12em] uppercase px-5 py-2.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              Get A Quote
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mx-4 mb-4 rounded-2xl bg-white text-[#0D0F12] p-5 shadow-2xl border border-black/5">
            <div className="space-y-1">
              <Link
                href="/"
                onClick={closeAll}
                className="block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-[#F4F5F7]"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={closeAll}
                className="block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-[#F4F5F7]"
              >
                About Us
              </Link>

              {/* Services Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(
                      mobileAccordion === "services" ? null : "services"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-[#F4F5F7]"
                >
                  <span>Services (12)</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "services" && (
                  <div className="pl-3 pt-1 pb-2 space-y-1">
                    <Link
                      href="/services"
                      onClick={closeAll}
                      className="block rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0066CC]"
                    >
                      All Services Overview
                    </Link>
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        onClick={closeAll}
                        className="block rounded-lg px-3 py-1.5 text-xs font-medium text-[#525866] hover:text-[#0D0F12]"
                      >
                        {s.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/portfolio"
                onClick={closeAll}
                className="block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-[#F4F5F7]"
              >
                Portfolio
              </Link>

              {/* Industries Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(
                      mobileAccordion === "industries" ? null : "industries"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-[#F4F5F7]"
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === "industries" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "industries" && (
                  <div className="pl-3 pt-1 pb-2 space-y-1">
                    <Link
                      href="/industries"
                      onClick={closeAll}
                      className="block rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0066CC]"
                    >
                      All Industries
                    </Link>
                    {INDUSTRIES.map((i) => (
                      <Link
                        key={i.slug}
                        href={`/industries/${i.slug}`}
                        onClick={closeAll}
                        className="block rounded-lg px-3 py-1.5 text-xs font-medium text-[#525866] hover:text-[#0D0F12]"
                      >
                        {i.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Locations Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(
                      mobileAccordion === "locations" ? null : "locations"
                    )
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-[#F4F5F7]"
                >
                  <span>Locations &amp; Global</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === "locations" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "locations" && (
                  <div className="pl-3 pt-1 pb-2 space-y-1">
                    <Link
                      href="/locations"
                      onClick={closeAll}
                      className="block rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0066CC]"
                    >
                      All Hubs &amp; Global Delivery
                    </Link>
                    {LOCATIONS.map((l) => (
                      <Link
                        key={l.slug}
                        href={`/locations/${l.slug}`}
                        onClick={closeAll}
                        className="block rounded-lg px-3 py-1.5 text-xs font-medium text-[#525866] hover:text-[#0D0F12]"
                      >
                        {l.shortName}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/blog"
                onClick={closeAll}
                className="block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-[#F4F5F7]"
              >
                Blog &amp; SEO Guides
              </Link>
              <Link
                href="/contact"
                onClick={closeAll}
                className="block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-[#F4F5F7]"
              >
                Contact
              </Link>
            </div>

            <div className="mt-4 pt-4 border-t border-[#E6E8EC] grid grid-cols-2 gap-2.5">
              <a
                href={SITE_CONFIG.primaryPhoneHref}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F4F5F7] px-4 py-2.5 text-xs font-semibold text-[#0D0F12]"
              >
                <Phone className="h-3.5 w-3.5" /> Call Now
              </a>
              <Link
                href="/contact"
                onClick={closeAll}
                className="inline-flex items-center justify-center gap-1 rounded-full bg-[#D4FA4B] px-4 py-2.5 text-xs font-bold text-[#0D0F12]"
              >
                Get Quote <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Sticky Floating Glass Pill Bar on Scroll */}
      <div
        className={`hidden lg:flex fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          scrolled
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-7 rounded-full bg-white/90 backdrop-blur-xl px-6 py-2.5 shadow-xl border border-black/8">
          <BrandLogo variant="dark" />
          <nav className="flex items-center gap-6" aria-label="Sticky navigation">
            <Link
              href="/services"
              className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#0D0F12]/75 hover:text-[#0066CC]"
            >
              Services
            </Link>
            <Link
              href="/about"
              className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#0D0F12]/75 hover:text-[#0066CC]"
            >
              About
            </Link>
            <Link
              href="/portfolio"
              className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#0D0F12]/75 hover:text-[#0066CC]"
            >
              Portfolio
            </Link>
            <Link
              href="/locations"
              className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#0D0F12]/75 hover:text-[#0066CC]"
            >
              Locations
            </Link>
            <Link
              href="/blog"
              className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#0D0F12]/75 hover:text-[#0066CC]"
            >
              Blog
            </Link>
          </nav>
          <Link
            href="/contact"
            className="rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] text-[#0D0F12] text-[11px] font-bold tracking-[0.08em] uppercase px-4 py-2 transition-colors"
          >
            Get Quote
          </Link>
        </div>
      </div>
    </>
  );
}
