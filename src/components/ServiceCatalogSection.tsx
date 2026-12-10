"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Search } from "lucide-react";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from "@/data/services";

interface ServiceCatalogSectionProps {
  initialQuery?: string;
}

function ServiceCatalogInner({ initialQuery = "" }: ServiceCatalogSectionProps) {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? initialQuery;
  const [activeCategory, setActiveCategory] = useState<
    "All" | ServiceCategory
  >("All");
  const [search, setSearch] = useState(urlQuery);

  const filtered = SERVICES.filter((service) => {
    const matchesCategory =
      activeCategory === "All" || service.category === activeCategory;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      service.title.toLowerCase().includes(q) ||
      service.summary.toLowerCase().includes(q) ||
      service.eyebrow.toLowerCase().includes(q) ||
      service.highlights.some((h) => h.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {SERVICE_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  active
                    ? "bg-[#0D0F12] text-white shadow-sm"
                    : "bg-[#F4F5F7] text-[#4B5563] hover:bg-[#E8ECF1]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="h-4 w-4 text-[#717882] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter services (e.g. App, SEO, SaaS)..."
            aria-label="Filter services"
            className="w-full rounded-full border border-[#E6E8EC] bg-white pl-10 pr-4 py-2 text-xs text-[#0D0F12] placeholder:text-[#8A9099] focus:border-[#0066CC] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[24px] bg-[#F4F5F7] p-10 text-center">
          <p className="text-base font-semibold text-[#0D0F12]">
            No services match &ldquo;{search}&rdquo;.
          </p>
          <p className="text-sm text-[#525866] mt-1">
            Try searching for Web, Mobile App, Software, SEO, or E-Commerce.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group rounded-[24px] bg-[#F4F5F7] hover:bg-white border border-transparent hover:border-[#0066CC]/25 hover:shadow-lg p-6 flex flex-col justify-between transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] font-semibold tracking-[0.1em] uppercase text-[#0066CC] border border-[#E6E8EC]">
                    {service.category}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0D0F12] group-hover:bg-[#D4FA4B] transition-colors">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#0D0F12] group-hover:text-[#0066CC] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                  {service.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E6E8EC] flex flex-wrap gap-1.5">
                {service.highlights.slice(0, 2).map((item) => (
                  <span
                    key={item}
                    className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-medium text-[#374151]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function ServiceCatalogSection({
  initialQuery = "",
}: ServiceCatalogSectionProps) {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="rounded-[24px] bg-[#F4F5F7] p-6 block"
            >
              <h3 className="text-xl font-semibold text-[#0D0F12]">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-[#525866]">{service.summary}</p>
            </Link>
          ))}
        </div>
      }
    >
      <ServiceCatalogInner initialQuery={initialQuery} />
    </Suspense>
  );
}
