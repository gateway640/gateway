import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/HeroSkyFrame";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PreFooterCta } from "@/components/PreFooterCta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_ARTICLES, getBlogBySlug } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/schema";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) return {};

  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    keywords: article.keywords,
    type: "article",
    publishedTime: article.publishedIso,
    authors: [article.author],
  });
}

export default async function BlogDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) notFound();

  const relatedPosts = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <div className="min-h-screen bg-white text-[#0D0F12]">
      <JsonLd
        data={[
          buildArticleSchema(article),
          buildFaqSchema(article.faqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: article.category, path: `/blog/${article.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow={`${article.category} • ${article.readTime}`}
        title={article.title}
        subtitle={article.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: article.category },
        ]}
        primaryCtaLabel="Get Free Consultation"
        primaryCtaHref="/contact"
        secondaryCtaLabel={article.relatedServiceLabel}
        secondaryCtaHref={article.relatedServiceHref}
      />

      <main>
        <article className="mx-auto max-w-4xl px-5 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#E6E8EC] text-xs text-[#717882]">
            <span>
              By <strong className="text-[#0D0F12]">{article.author}</strong>
            </span>
            <span>
              Published {article.publishedAt} &bull; {article.readTime}
            </span>
          </div>

          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0D0F12]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-base text-[#374151] leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="rounded-2xl bg-[#F4F5F7] p-6 space-y-3">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm sm:text-base text-[#0D0F12]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#0066CC] mt-1 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Related Service Callout */}
          <div className="mt-12 rounded-[24px] bg-[#0D0F12] text-white p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#D4FA4B]">
                Need Execution Support?
              </p>
              <h3 className="mt-1.5 text-xl font-semibold">
                Explore Gateway Webs {article.relatedServiceLabel}
              </h3>
            </div>
            <Link
              href={article.relatedServiceHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#D4FA4B] hover:bg-[#c5ee31] text-[#0D0F12] px-5 py-3 text-xs font-bold uppercase tracking-wider shrink-0 transition-colors"
            >
              View Service <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {article.faqs.length > 0 && (
            <div className="mt-14">
              <h2 className="text-2xl font-semibold text-[#0D0F12] mb-6">
                Quick Answers
              </h2>
              <FaqAccordion items={article.faqs} />
            </div>
          )}

          {/* More Guides */}
          <div className="mt-16 pt-10 border-t border-[#E6E8EC]">
            <h2 className="text-xl font-semibold text-[#0D0F12] mb-6">
              Continue reading
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group rounded-2xl bg-[#F4F5F7] hover:bg-white border border-transparent hover:border-[#0066CC]/30 p-5 transition-all"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#0066CC]">
                    {post.category}
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold text-[#0D0F12] group-hover:text-[#0066CC] leading-snug">
                    {post.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>

      <PreFooterCta />
      <Footer />
    </div>
  );
}
