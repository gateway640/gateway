"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, TrendingUp, Globe, Code2, Sparkles } from "lucide-react";

export function HeroShowcaseArc() {
  return (
    <div className="relative w-full pt-7 pb-3">
      {/* Desktop Curved 3D Perspective Arc matching reference */}
      <div className="hidden lg:flex items-center justify-center gap-3.5 px-4 gw-perspective-stage max-w-[1260px] mx-auto">
        {/* Card 1: Far Left (SEO Ranking Bar Chart) */}
        <Link
          href="/services/seo-services"
          style={{ transform: "rotateY(22deg) translateZ(18px) translateY(8px)" }}
          className="w-[155px] h-[175px] shrink-0 rounded-2xl bg-white/95 backdrop-blur-md p-3.5 shadow-xl border border-white/60 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-[#0D0F12] leading-tight">
              Visibility in
              <br />
              Every Search
            </span>
            <TrendingUp className="h-3.5 w-3.5 text-[#0066CC]" />
          </div>
          <div className="flex items-end gap-1.5 h-16 pt-2">
            {[38, 52, 46, 68, 84, 100].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-md ${
                  i >= 4 ? "bg-[#168EEA]" : "bg-[#D5EBFD]"
                }`}
              />
            ))}
          </div>
          <p className="text-[10px] font-semibold text-[#0066CC]">
            +185% Traffic
          </p>
        </Link>

        {/* Card 2: Mid Left (Full-Stack Capabilities) */}
        <Link
          href="/services/website-development"
          style={{ transform: "rotateY(14deg) translateZ(6px) translateY(2px)" }}
          className="w-[162px] h-[170px] shrink-0 rounded-2xl bg-white/95 backdrop-blur-md p-3.5 shadow-xl border border-white/60 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        >
          <div className="flex items-baseline justify-between">
            <span className="text-lg font-bold tracking-tight text-[#0D0F12]">
              10+ Yrs
            </span>
            <span className="text-[10px] font-medium text-[#717882]">
              Global
            </span>
          </div>
          <div className="space-y-2">
            {[
              { label: "Web & Next.js", val: "99%" },
              { label: "Mobile Apps", val: "97%" },
              { label: "SEO Rank", val: "95%" },
            ].map((item) => (
              <div key={item.label} className="space-y-0.5">
                <div className="flex justify-between text-[9px] text-[#5A606A]">
                  <span>{item.label}</span>
                  <span className="font-semibold text-[#0D0F12]">
                    {item.val}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#ECEFF3] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0066CC]"
                    style={{ width: item.val }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Link>

        {/* Card 3: Inner Left (Founder Portrait + Floating Stats Pill) */}
        <Link
          href="/about"
          style={{ transform: "rotateY(7deg) translateZ(0px)" }}
          className="relative w-[172px] h-[168px] shrink-0 rounded-2xl overflow-hidden shadow-xl border border-white/50 group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        >
          <Image
            src="/images/team/boss.jpeg"
            alt="G. Vijay Kumar - Founder & CEO of Gateway Webs"
            fill
            sizes="180px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute inset-x-2 bottom-2 rounded-xl bg-white/95 backdrop-blur-sm px-2.5 py-2 flex items-center justify-between shadow">
            <div>
              <p className="text-[9px] text-[#717882]">Delivered</p>
              <p className="text-xs font-bold text-[#0D0F12]">150+ Apps</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] text-[#717882]">Sectors</p>
              <p className="text-xs font-bold text-[#0066CC]">10+ Ind.</p>
            </div>
          </div>
        </Link>

        {/* Card 4: Center Left (Speed & Core Web Vitals Area Chart) */}
        <Link
          href="/services/website-design"
          style={{ transform: "rotateY(2deg) translateZ(-6px)" }}
          className="w-[180px] h-[165px] shrink-0 rounded-2xl bg-white p-4 shadow-xl border border-white/70 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        >
          <div className="flex items-start justify-between">
            <p className="text-xs font-semibold leading-snug text-[#0D0F12]">
              Speed in Every
              <br />
              Experience
            </p>
            <Globe className="h-4 w-4 text-[#168EEA]" />
          </div>
          <svg
            viewBox="0 0 160 65"
            className="w-full h-16 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="gwAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#168EEA" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#168EEA" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path
              d="M0 56 C 28 52, 42 40, 68 42 C 92 44, 112 20, 160 8 L 160 64 L 0 64 Z"
              fill="url(#gwAreaGrad)"
            />
            <path
              d="M0 56 C 28 52, 42 40, 68 42 C 92 44, 112 20, 160 8"
              fill="none"
              stroke="#0066CC"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="160" cy="8" r="3.5" fill="#0066CC" />
          </svg>
        </Link>

        {/* Card 5: Center Right (Obsidian Black High-Contrast Statement Card) */}
        <Link
          href="/services/software-development"
          style={{ transform: "rotateY(-2deg) translateZ(-6px)" }}
          className="w-[180px] h-[165px] shrink-0 rounded-2xl bg-[#0D0F12] p-4 shadow-xl border border-white/15 text-white flex flex-col justify-between transition-all duration-300 hover:-translate-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#D4FA4B] text-[#0D0F12]">
              <Code2 className="h-3.5 w-3.5" />
            </span>
            <span className="text-[9px] uppercase tracking-widest text-white/50">
              Full-Stack
            </span>
          </div>
          <p className="text-[13px] font-medium leading-snug tracking-tight">
            Expertise{" "}
            <span className="inline-block h-2 w-2 rounded-full bg-[#D4FA4B] align-middle mx-0.5" />{" "}
            that blends{" "}
            <span className="text-white/60">Web, Apps,</span> and Custom Software
          </p>
          <span className="text-[10px] font-semibold text-[#D4FA4B]">
            Next.js • Flutter • Cloud
          </span>
        </Link>

        {/* Card 6: Inner Right (Glassy Sky-Blue Launch Card) */}
        <Link
          href="/contact"
          style={{ transform: "rotateY(-8deg) translateZ(2px)" }}
          className="w-[168px] h-[168px] shrink-0 rounded-2xl bg-gradient-to-br from-[#2EA5F7]/90 to-[#0B6CD9]/90 backdrop-blur-md p-4 shadow-xl border border-white/35 text-white flex flex-col items-center justify-center text-center gap-2.5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0066CC] shadow-md">
            <Plus className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold">Launch Your Build</p>
            <p className="text-[10px] text-white/80 mt-0.5">
              Custom Quotes in 24h
            </p>
          </div>
        </Link>

        {/* Card 7: Far Right (Global & Local Reach Card) */}
        <Link
          href="/locations"
          style={{ transform: "rotateY(-18deg) translateZ(14px) translateY(6px)" }}
          className="w-[165px] h-[174px] shrink-0 rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-xl border border-white/60 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
        >
          <div className="flex flex-wrap gap-1">
            {["Web", "Apps", "SaaS", "SEO"].map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[#F2F4F7] px-2 py-0.5 text-[9px] font-semibold text-[#374151]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div>
            <p className="text-2xl font-bold tracking-tight text-[#0D0F12]">
              150+
            </p>
            <p className="text-[10px] text-[#717882] leading-tight mt-0.5">
              Vizag, Srikakulam, Hyderabad &amp; Global Clients
            </p>
          </div>
        </Link>
      </div>

      {/* Mobile & Tablet Clean Horizontal Snap Cards */}
      <div className="lg:hidden flex gap-3.5 overflow-x-auto px-5 pb-2 snap-x snap-mandatory no-scrollbar">
        <Link
          href="/services/seo-services"
          className="snap-center shrink-0 w-52 rounded-2xl bg-white p-4 shadow-lg"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#0D0F12]">
              SEO &amp; Growth
            </span>
            <TrendingUp className="h-4 w-4 text-[#0066CC]" />
          </div>
          <p className="text-2xl font-bold text-[#0D0F12]">+185%</p>
          <p className="text-[11px] text-[#717882] mt-1">
            Organic global &amp; local search growth
          </p>
        </Link>

        <Link
          href="/services/mobile-app-development"
          className="snap-center shrink-0 w-52 rounded-2xl bg-[#0D0F12] text-white p-4 shadow-lg"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="h-5 w-5 rounded-full bg-[#D4FA4B] text-[#0D0F12] inline-flex items-center justify-center">
              <Sparkles className="h-3 w-3" />
            </span>
            <span className="text-[10px] uppercase tracking-wider text-white/60">
              Full-Stack
            </span>
          </div>
          <p className="text-sm font-medium leading-snug">
            Websites, Android/iOS Apps &amp; Software built to scale.
          </p>
        </Link>

        <Link
          href="/portfolio"
          className="snap-center shrink-0 w-52 rounded-2xl bg-white p-4 shadow-lg"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#0D0F12]">
              Track Record
            </span>
            <Globe className="h-4 w-4 text-[#168EEA]" />
          </div>
          <p className="text-2xl font-bold text-[#0D0F12]">150+</p>
          <p className="text-[11px] text-[#717882] mt-1">
            Projects shipped across 10+ industries
          </p>
        </Link>
      </div>
    </div>
  );
}
