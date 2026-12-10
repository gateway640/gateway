"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [service, setService] = useState("Website Development");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappSummaryHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello Gateway Webs, I am ${name || "interested"} (${phone || "contact"}${
      city ? `, ${city}` : ""
    }). I need help with ${service}. ${message}`
  )}`;

  const mailtoSummaryHref = `mailto:${SITE_CONFIG.primaryEmail}?subject=${encodeURIComponent(
    `Project Enquiry: ${service} — ${name || "New Client"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nCity/Region: ${city}\nService: ${service}\n\nProject Details:\n${message}`
  )}`;

  if (submitted) {
    return (
      <div className="rounded-[24px] bg-[#0D0F12] text-white p-8 sm:p-10">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#D4FA4B] text-[#0D0F12]">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-2xl font-semibold tracking-tight">
          Thank you, {name}! Your project brief is ready.
        </h3>
        <p className="mt-2.5 text-sm text-white/75 leading-relaxed">
          Send your brief directly via WhatsApp or email in one click so our
          engineering team in Visakhapatnam &amp; Hyderabad responds immediately:
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappSummaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors"
          >
            <MessageCircle className="h-4 w-4" /> Send on WhatsApp Now
          </a>
          <a
            href={mailtoSummaryHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0D0F12] transition-colors"
          >
            Send via Email <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-white/80 hover:text-white"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] bg-[#F4F5F7] border border-[#E6E8EC] p-6 sm:p-8 space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="gw-name"
            className="block text-xs font-semibold text-[#0D0F12] mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="gw-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border border-[#DCE0E6] bg-white px-4 py-3 text-sm text-[#0D0F12] focus:border-[#0066CC] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="gw-phone"
            className="block text-xs font-semibold text-[#0D0F12] mb-1.5"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="gw-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-[#DCE0E6] bg-white px-4 py-3 text-sm text-[#0D0F12] focus:border-[#0066CC] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="gw-email"
            className="block text-xs font-semibold text-[#0D0F12] mb-1.5"
          >
            Business Email
          </label>
          <input
            id="gw-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-[#DCE0E6] bg-white px-4 py-3 text-sm text-[#0D0F12] focus:border-[#0066CC] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="gw-city"
            className="block text-xs font-semibold text-[#0D0F12] mb-1.5"
          >
            City / Country
          </label>
          <input
            id="gw-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Visakhapatnam, Srikakulam, Global"
            className="w-full rounded-xl border border-[#DCE0E6] bg-white px-4 py-3 text-sm text-[#0D0F12] focus:border-[#0066CC] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="gw-service"
          className="block text-xs font-semibold text-[#0D0F12] mb-1.5"
        >
          What do you want to build?
        </label>
        <select
          id="gw-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full rounded-xl border border-[#DCE0E6] bg-white px-4 py-3 text-sm text-[#0D0F12] focus:border-[#0066CC] focus:outline-none"
        >
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="gw-message"
          className="block text-xs font-semibold text-[#0D0F12] mb-1.5"
        >
          Project Goals &amp; Timeline
        </label>
        <textarea
          id="gw-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your website, mobile app, custom software, or SEO goals..."
          className="w-full rounded-xl border border-[#DCE0E6] bg-white px-4 py-3 text-sm text-[#0D0F12] focus:border-[#0066CC] focus:outline-none"
        />
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="group inline-flex items-center gap-3 rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] pl-6 pr-2 py-2 text-[11px] font-bold tracking-[0.12em] uppercase text-[#0D0F12] shadow-sm transition-all"
        >
          <span>Request Free Quote</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0D0F12] text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </button>

        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#0D0F12] hover:text-white border border-[#DCE0E6] px-5 py-3 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0D0F12] transition-colors"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" /> Instant WhatsApp
        </a>
      </div>
    </form>
  );
}
