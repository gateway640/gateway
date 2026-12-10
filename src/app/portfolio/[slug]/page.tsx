import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import {
  PORTFOLIO_PROJECTS,
  getPortfolioBySlug,
} from "@/data/portfolio";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildProjectSchema } from "@/lib/schema";

interface PortfolioDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PortfolioDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) return {};

  return buildMetadata({
    title: `${project.title} Case Study | ${project.category}`,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
    keywords: [
      project.title,
      project.category,
      `website design ${project.location}`,
      ...project.techStack,
    ],
  });
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailProps) {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) notFound();

  const others = PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug).slice(
    0,
    3
  );

  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={[
          buildProjectSchema(project),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
            { name: project.title, path: `/portfolio/${project.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={`Case Study ${project.index} • ${project.category}`}
        title={project.title}
        subtitle={project.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title },
        ]}
        primaryCtaLabel="Build Similar Project"
        primaryCtaHref="/contact"
        secondaryCtaLabel="Visit Live Website"
        secondaryCtaHref={project.liveUrl}
      />

      <main>
        <section className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-20">
          <div className="relative aspect-[16/9] w-full rounded-[28px] overflow-hidden border border-[#E6E8EC] shadow-lg bg-[#F4F5F7]">
            <Image
              src={project.image}
              alt={`${project.title} live website screenshot`}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1100px"
              className="object-cover object-top"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-[#F4F5F7] p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#717882]">
                Client Location
              </p>
              <p className="mt-1.5 text-base font-semibold inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#0066CC]" />
                {project.location}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F4F5F7] p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#717882]">
                Sector
              </p>
              <p className="mt-1.5 text-base font-semibold">
                {project.category}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F4F5F7] p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#717882]">
                Delivery Timeline
              </p>
              <p className="mt-1.5 text-base font-semibold">
                {project.timeline}
              </p>
            </div>
            <div className="rounded-2xl bg-[#0D0F12] text-white p-5 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4FA4B]">
                  Live Website
                </p>
                <p className="mt-1 text-xs text-white/75 truncate max-w-[140px]">
                  {project.liveUrl.replace("https://", "")}
                </p>
              </div>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4FA4B] text-[#0D0F12]"
                aria-label={`Visit ${project.title}`}
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-[24px] bg-[#F4F5F7] p-7 sm:p-8">
              <h2 className="text-xl font-semibold text-[#0D0F12]">
                The Business Challenge
              </h2>
              <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
                {project.challenge}
              </p>

              <h2 className="mt-8 text-xl font-semibold text-[#0D0F12]">
                Our Engineering &amp; Design Solution
              </h2>
              <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
                {project.solution}
              </p>
            </div>

            <div className="space-y-6">
              <div className="rounded-[24px] border border-[#E6E8EC] p-7">
                <h2 className="text-lg font-semibold text-[#0D0F12]">
                  Key Deliverables
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-center gap-2.5 text-sm text-[#374151]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#0066CC] shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-[#717882]">
                  Observed Outcomes
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.results.map((r) => (
                    <li
                      key={r}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#0D0F12]"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#D4FA4B] ring-2 ring-[#0D0F12]" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[24px] bg-[#F4F5F7] p-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#717882]">
                  Related Gateway Webs Services
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.servicesUsed.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="rounded-full bg-white hover:bg-[#D4FA4B] border border-[#E6E8EC] px-4 py-2 text-xs font-semibold text-[#0D0F12] transition-colors inline-flex items-center gap-1"
                    >
                      {s.label} <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* More Case Studies */}
          <div className="mt-16 pt-12 border-t border-[#E6E8EC]">
            <h2 className="text-2xl font-semibold text-[#0D0F12] mb-6">
              More client projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/portfolio/${item.slug}`}
                  className="group rounded-[24px] bg-[#F4F5F7] hover:bg-white border border-transparent hover:border-[#0066CC]/30 p-5 transition-all"
                >
                  <p className="text-xs font-semibold text-[#0066CC]">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold text-[#0D0F12] group-hover:text-[#0066CC]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#525866] line-clamp-2">
                    {item.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <PreFooterCta />
      <Footer />
    </div>
  );
}
