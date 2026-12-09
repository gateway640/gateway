"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Phone,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SERVICES } from "@/data/services";
import { INDUSTRIES } from "@/data/industries";
import { LOCATIONS } from "@/data/locations";
import { SITE_CONFIG } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "more" | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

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

  return (
    <>
      {/* Integrated Hero Navbar */}
      <header ref={navRef} className="relative z-40 w-full">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <BrandLogo variant="light" />

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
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
                  setOpenDropdown(openDropdown === "services" ? null : "services")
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
                <div className="absolute left-1/2 top-full pt-2 -translate-x-1/2 w-[540px]">
                  <div className="rounded-2xl bg-white p-5 shadow-2xl border border-black/5 text-[#0D0F12]">
                    <div className="flex items-center justify-between border-b border-[#E6E8EC] pb-3 mb-3">
                      <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#717882]">
                        All Digital &amp; IT Services
                      </span>
                      <Link
                        href="/services"
                        className="text-xs font-semibold text-[#0066CC] hover:underline inline-flex items-center gap-1"
                      >
                        Overview <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {SERVICES.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="group rounded-xl px-3 py-2 hover:bg-[#F4F5F7] transition-colors flex items-center justify-between"
                        >
                          <span className="text-[13px] font-medium text-[#0D0F12] group-hover:text-[#0066CC]">
                            {service.shortTitle}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#9CA3AF] opacity-0 group-hover:opacity-100 transition-opacity" />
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

            {/* More Links Dropdown (Industries, Locations, Blog, Contact) */}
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
                <div className="absolute left-1/2 top-full pt-2 -translate-x-1/2 w-[560px]">
                  <div className="rounded-2xl bg-white p-5 shadow-2xl border border-black/5 text-[#0D0F12]">
                    <div className="grid grid-cols-3 gap-5">
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#717882] mb-2.5">
                          Industries
                        </p>
                        <div className="flex flex-col gap-1">
                          <Link
                            href="/industries"
                            className="text-[13px] font-semibold text-[#0066CC] py-1 hover:underline"
                          >
                            All Industries
                          </Link>
                          {INDUSTRIES.slice(0, 6).map((ind) => (
                            <Link
                              key={ind.slug}
                              href={`/industries/${ind.slug}`}
                              className="text-[13px] text-[#0D0F12]/80 hover:text-[#0066CC] py-1 transition-colors"
                            >
                              {ind.shortTitle}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#717882] mb-2.5">
                          Locations
                        </p>
                        <div className="flex flex-col gap-1">
                          {LOCATIONS.map((loc) => (
                            <Link
                              key={loc.slug}
                              href={`/locations/${loc.slug}`}
                              className="text-[13px] text-[#0D0F12]/80 hover:text-[#0066CC] py-1 transition-colors"
                            >
                              {loc.city}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#717882] mb-2.5">
                          Company
                        </p>
                        <div className="flex flex-col gap-1">
                          <Link
                            href="/blog"
                            className="text-[13px] text-[#0D0F12]/80 hover:text-[#0066CC] py-1 transition-colors"
                          >
                            Insights &amp; Blog
                          </Link>
                          <Link
                            href="/contact"
                            className="text-[13px] text-[#0D0F12]/80 hover:text-[#0066CC] py-1 transition-colors"
                          >
                            Contact Us
                          </Link>
                          <Link
                            href="/privacy-policy"
                            className="text-[13px] text-[#0D0F12]/80 hover:text-[#0066CC] py-1 transition-colors"
                          >
                            Privacy Policy
                          </Link>
                          <Link
                            href="/terms-conditions"
                            className="text-[13px] text-[#0D0F12]/80 hover:text-[#0066CC] py-1 transition-colors"
                          >
                            Terms &amp; Conditions
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Action CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] text-[#0D0F12] text-[11px] font-bold tracking-[0.1em] uppercase px-5 py-2.5 transition-all duration-200 shadow-sm hover:-translate-y-0.5"
            >
              Get Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 border border-white/25 text-white hover:bg-white/25 transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mx-4 mb-4 rounded-2xl bg-white p-5 text-[#0D0F12] shadow-2xl border border-black/5">
            <div className="flex flex-col divide-y divide-[#E6E8EC]">
              <Link href="/" className="py-3 text-sm font-semibold">
                Home
              </Link>
              <Link href="/about" className="py-3 text-sm font-semibold">
                About Us
              </Link>

              {/* Mobile Services Accordion */}
              <div className="py-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(mobileAccordion === "services" ? null : "services")
                  }
                  className="flex w-full items-center justify-between py-1.5 text-sm font-semibold"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "services" && (
                  <div className="mt-2 grid grid-cols-1 gap-1 pl-3 pb-2">
                    <Link
                      href="/services"
                      className="py-1.5 text-xs font-semibold text-[#0066CC]"
                    >
                      All Services Overview
                    </Link>
                    {SERVICES.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="py-1.5 text-xs text-[#4B5563]"
                      >
                        {s.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/portfolio" className="py-3 text-sm font-semibold">
                Portfolio
              </Link>

              {/* Mobile Industries Accordion */}
              <div className="py-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(
                      mobileAccordion === "industries" ? null : "industries"
                    )
                  }
                  className="flex w-full items-center justify-between py-1.5 text-sm font-semibold"
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === "industries" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "industries" && (
                  <div className="mt-2 grid grid-cols-2 gap-1 pl-3 pb-2">
                    <Link
                      href="/industries"
                      className="col-span-2 py-1.5 text-xs font-semibold text-[#0066CC]"
                    >
                      All Industries
                    </Link>
                    {INDUSTRIES.map((i) => (
                      <Link
                        key={i.slug}
                        href={`/industries/${i.slug}`}
                        className="py-1.5 text-xs text-[#4B5563]"
                      >
                        {i.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Locations Accordion */}
              <div className="py-2">
                <button
                  type="button"
                  onClick={() =>
                    setMobileAccordion(
                      mobileAccordion === "locations" ? null : "locations"
                    )
                  }
                  className="flex w-full items-center justify-between py-1.5 text-sm font-semibold"
                >
                  <span>Locations</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === "locations" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAccordion === "locations" && (
                  <div className="mt-2 grid grid-cols-2 gap-1 pl-3 pb-2">
                    {LOCATIONS.map((l) => (
                      <Link
                        key={l.slug}
                        href={`/locations/${l.slug}`}
                        className="py-1.5 text-xs text-[#4B5563]"
                      >
                        {l.city}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/blog" className="py-3 text-sm font-semibold">
                Blog
              </Link>
              <Link href="/contact" className="py-3 text-sm font-semibold">
                Contact
              </Link>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                href="/contact"
                className="w-full rounded-full bg-[#D4FA4B] py-3 text-center text-xs font-bold uppercase tracking-wider text-[#0D0F12]"
              >
                Get Free Quote
              </Link>
              <a
                href={SITE_CONFIG.primaryPhoneHref}
                className="w-full rounded-full border border-[#E6E8EC] py-2.5 text-center text-xs font-semibold text-[#0D0F12] inline-flex items-center justify-center gap-2"
              >
                <Phone className="h-3.5 w-3.5 text-[#0066CC]" />
                {SITE_CONFIG.primaryPhone}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Subtle Sticky Floating Pill Header when scrolled deep into page */}
      <div
        className={`fixed top-3 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 hidden lg:block ${
          scrolled
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-6 rounded-full bg-white/92 backdrop-blur-md border border-black/10 px-5 py-2 shadow-lg">
          <BrandLogo variant="dark" />
          <div className="h-4 w-px bg-[#E6E8EC]" />
          <nav className="flex items-center gap-5" aria-label="Floating navigation">
            <Link
              href="/"
              className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#0D0F12]/75 hover:text-[#0066CC]"
            >
              Home
            </Link>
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
              href="/industries"
              className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#0D0F12]/75 hover:text-[#0066CC]"
            >
              Industries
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
