import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { OFFICE_LOCATIONS, SITE_CONFIG } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildContactSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Contact Gateway Webs | Free Web, App, Software & SEO Quote",
  description:
    "Contact Gateway Webs IT Solutions in Visakhapatnam, Kakinada & Hyderabad. Call +91 93911 15006 or request a free project quote for website development, mobile apps, software, or SEO.",
  path: "/contact",
  keywords: [
    "contact Gateway Webs",
    "website quote Visakhapatnam",
    "app development enquiry Hyderabad",
    "SEO consultation India",
  ],
});

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={[
          buildContactSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Get In Touch"
        title="Let's build your next website, app or growth engine."
        subtitle="Share your requirements with our team—receive a clear project scope, timeline, and transparent quote within 24 hours."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        primaryCtaLabel="WhatsApp Direct"
        primaryCtaHref={SITE_CONFIG.whatsappUrl}
        secondaryCtaLabel="Call +91 93911 15006"
        secondaryCtaHref={SITE_CONFIG.primaryPhoneHref}
      />

      <main>
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0066CC]">
                  &bull; Direct Channels
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0D0F12]">
                  Speak directly with our engineering &amp; SEO team
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed">
                  Serving clients locally in Visakhapatnam (Vizag), Srikakulam,
                  Kakinada, Vijayawada, and Hyderabad, plus remote teams
                  worldwide.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="rounded-2xl bg-[#F4F5F7] hover:bg-[#E8F3FF] p-5 flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0D0F12] text-[#D4FA4B]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#717882]">
                        Call Primary Helpline
                      </p>
                      <p className="text-base font-semibold text-[#0D0F12]">
                        {SITE_CONFIG.primaryPhone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#0066CC]" />
                </a>

                <a
                  href={SITE_CONFIG.secondaryPhoneHref}
                  className="rounded-2xl bg-[#F4F5F7] hover:bg-[#E8F3FF] p-5 flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0066CC] border border-[#E6E8EC]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#717882]">
                        Kakinada &amp; Hyderabad Desk
                      </p>
                      <p className="text-base font-semibold text-[#0D0F12]">
                        {SITE_CONFIG.secondaryPhone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#0066CC]" />
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.primaryEmail}`}
                  className="rounded-2xl bg-[#F4F5F7] hover:bg-[#E8F3FF] p-5 flex items-center justify-between transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0066CC] border border-[#E6E8EC]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#717882]">
                        Email Enquiries
                      </p>
                      <p className="text-base font-semibold text-[#0D0F12]">
                        {SITE_CONFIG.primaryEmail}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#0066CC]" />
                </a>

                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-[#0D0F12] text-white p-5 flex items-center justify-between hover:bg-[#1a1e24] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4FA4B]">
                        Fastest Response
                      </p>
                      <p className="text-base font-semibold">
                        Chat on WhatsApp Now
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#D4FA4B]" />
                </a>
              </div>
            </div>

            {/* Right Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactEnquiryForm />
            </div>
          </div>
        </section>

        {/* Physical Branches */}
        <section className="bg-[#F8FAFC] border-t border-[#ECEFF3] py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#0D0F12] mb-8">
              Our physical offices
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {OFFICE_LOCATIONS.map((office) => (
                <div
                  key={office.id}
                  className="rounded-[24px] bg-white border border-[#E6E8EC] p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="rounded-full bg-[#E8F3FF] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0066CC]">
                      {office.badge}
                    </span>
                    <h3 className="mt-4 text-xl font-semibold text-[#0D0F12] inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#0066CC]" />
                      {office.city}, {office.state}
                    </h3>
                    <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                      {office.address} - {office.pincode}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#ECEFF3] flex items-center justify-between text-xs">
                    <a
                      href={office.mapQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0066CC] hover:underline inline-flex items-center gap-1"
                    >
                      Open in Maps <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <Link
                      href={`/locations/${office.slug}`}
                      className="font-semibold text-[#0D0F12] hover:text-[#0066CC]"
                    >
                      City Services
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
