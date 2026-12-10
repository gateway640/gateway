import type { Metadata } from "next";
import { PageHero } from "@/components/HeroSkyFrame";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions | Gateway Webs IT Solutions",
  description:
    "Review the service engagement, project delivery, intellectual property, and support terms of Gateway Webs IT Solutions.",
  path: "/terms-conditions",
});

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms & Conditions", path: "/terms-conditions" },
        ])}
      />

      <PageHero
        eyebrow="Legal & Engagement Terms"
        title="Terms & Conditions"
        subtitle="Last updated: December 10, 2026 — Clear engagement terms for Gateway Webs clients."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
        primaryCtaLabel="Get In Touch"
        primaryCtaHref="/contact"
      />

      <main className="mx-auto max-w-4xl px-5 sm:px-8 py-14 sm:py-20 space-y-8 text-[#374151] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#0D0F12]">
            1. Project Scope &amp; Deliverables
          </h2>
          <p>
            All website design, web development, mobile application, custom
            software, SEO, and digital marketing engagements begin with a mutually
            agreed written scope outlining deliverables, timelines, and payment
            milestones.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#0D0F12]">
            2. Client Content &amp; Approvals
          </h2>
          <p>
            Timely launch depends on prompt client feedback and provision of
            brand logos, product catalogs, business registrations, or domain
            access where applicable.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#0D0F12]">
            3. Intellectual Property &amp; Ownership
          </h2>
          <p>
            Upon full settlement of agreed project invoices, clients receive
            full ownership of custom website assets, software codebases, and
            custom creatives developed exclusively for their engagement, subject
            to any open-source or third-party license terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#0D0F12]">
            4. Maintenance, Hosting &amp; Queries
          </h2>
          <p>
            Ongoing domain renewals, cloud hosting, Play Store / App Store fees,
            and AMC maintenance retainers are governed by the active service plan.
            For questions, contact{" "}
            <a
              href={`mailto:${SITE_CONFIG.primaryEmail}`}
              className="text-[#0066CC] font-semibold underline"
            >
              {SITE_CONFIG.primaryEmail}
            </a>
            .
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
