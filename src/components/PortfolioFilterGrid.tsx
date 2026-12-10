"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, MapPin } from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  PORTFOLIO_FILTERS,
} from "@/data/portfolio";

export function PortfolioFilterGrid() {
  const [filter, setFilter] =
    useState<(typeof PORTFOLIO_FILTERS)[number]>("All");

  const items =
    filter === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.filterGroup === filter);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {PORTFOLIO_FILTERS.map((tab) => {
          const active = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? "bg-[#0D0F12] text-white shadow-sm"
                  : "bg-[#F4F5F7] text-[#4B5563] hover:bg-[#E8ECF1]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((project) => (
          <article
            key={project.slug}
            className="group rounded-[24px] bg-[#F4F5F7] border border-[#E6E8EC] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:bg-white hover:shadow-xl"
          >
            <div>
              <Link
                href={`/portfolio/${project.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-[#E6E8EC]"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} - ${project.category}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#0D0F12]/85 backdrop-blur-sm text-[#D4FA4B] px-3 py-1 text-[11px] font-bold">
                  {project.index}
                </span>
              </Link>

              <div className="p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-[#717882]">
                  <span className="font-medium text-[#0066CC]">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {project.location}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-semibold text-[#0D0F12] tracking-tight">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="hover:text-[#0066CC] transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-3 border-t border-[#E6E8EC]/80 flex items-center justify-between gap-3">
              <Link
                href={`/portfolio/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D0F12] hover:text-[#0066CC]"
              >
                Case Study <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white hover:bg-[#D4FA4B] px-3 py-1.5 text-[11px] font-semibold text-[#0D0F12] border border-[#E6E8EC] transition-colors"
              >
                Live Site <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
