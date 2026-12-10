"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/data/blog";

export function BlogFilterGrid() {
  const [category, setCategory] =
    useState<(typeof BLOG_CATEGORIES)[number]>("All");

  const items =
    category === "All"
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === category);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {BLOG_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? "bg-[#0D0F12] text-white shadow-sm"
                  : "bg-[#F4F5F7] text-[#4B5563] hover:bg-[#E8ECF1]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className="group rounded-[24px] bg-[#F4F5F7] hover:bg-white border border-transparent hover:border-[#0066CC]/30 hover:shadow-xl p-6 sm:p-7 flex flex-col justify-between transition-all"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="rounded-full bg-white px-3 py-1 text-[#0066CC] border border-[#E6E8EC]">
                  {article.category}
                </span>
                <span className="text-[#717882]">{article.readTime}</span>
              </div>

              <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#0D0F12] group-hover:text-[#0066CC] transition-colors leading-snug">
                {article.title}
              </h2>
              <p className="mt-3 text-sm text-[#525866] leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E6E8EC] flex items-center justify-between text-xs font-bold text-[#0D0F12]">
              <span>{article.publishedAt}</span>
              <span className="inline-flex items-center gap-1 text-[#0066CC]">
                Read Guide <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
