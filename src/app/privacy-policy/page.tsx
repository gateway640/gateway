import type { Metadata } from "next";
import { PageHero } from "@/components/HeroSkyFrame";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Gateway Webs IT Solutions",
  description:
    "Read how Gateway Webs IT Solutions collects, uses, and protects your business enquiry and website analytics information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <PageHero
        eyebrow="Legal & Compliance"
        title="Privacy Policy"
        subtitle="Last updated: December 10, 2026 — How Gateway Webs IT Solutions protects your privacy."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        primaryCtaLabel="Contact Support"
        primaryCtaHref="/contact"
      />

      <main className="mx-auto max-w-4xl px-5 sm:px-8 py-14 sm:py-20 space-y-8 text-[#374151] leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#0D0F12]">
            1. Information We Collect
          </h2>
          <p>
            When you submit an enquiry form, email {SITE_CONFIG.primaryEmail},
            or reach out via WhatsApp or phone to {SITE_CONFIG.legalName}, we
            collect only the contact details and project requirements you
            voluntarily share (such as your name, phone number, email address,
            city, and project scope).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#0D0F12]">
            2. How We Use Your Information
          </h2>
          <p>
            We use your contact and project details strictly to respond to
            consultations, prepare project estimates, deliver contracted web,
            mobile app, software, or SEO services, and provide ongoing technical
            support. We never sell or rent your personal data to third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#0D0F12]">
            3. Analytics &amp; Security
          </h2>
          <p>
            We may use privacy-respecting site telemetry to improve page speed,
            accessibility, and content relevance. All client credentials, domain
            records, and project assets shared during engagements are handled
            with strict confidentiality.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-[#0D0F12]">
            4. Contact for Privacy Requests
          </h2>
          <p>
            To update or delete your contact details from our records, please
            email{" "}
            <a
              href={`mailto:${SITE_CONFIG.primaryEmail}`}
              className="text-[#0066CC] font-semibold underline"
            >
              {SITE_CONFIG.primaryEmail}
            </a>{" "}
            or call {SITE_CONFIG.primaryPhone}.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
