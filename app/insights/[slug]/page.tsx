import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { INSIGHT_ARTICLES } from '@/lib/data';
import { findInsightBySlug } from '@/lib/portfolio';
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand } from '@/components/editorial-blocks';

export function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = findInsightBySlug(slug);
  if (!article) {
    return buildMetadata({
      title: 'Article Not Found — Emerald Arc Creative',
      description: 'Requested insight article could not be found.',
      path: `/insights/${slug}`,
      noIndex: true,
    });
  }
  const isChecklist = article.slug === 'website-checklist-for-small-businesses';
  return buildMetadata({
    title: isChecklist
      ? 'Small Business Website Checklist | Emerald Arc'
      : `${article.title} | Emerald Arc`,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: 'article',
    publishedTime: article.publishedAt,
  });
}

const CATEGORY_SERVICE_LINK: Record<string, { label: string; href: string }> = {
  Websites: {
    label: 'Explore web design & development',
    href: '/services/web-development',
  },
  Branding: {
    label: 'Explore brand identity services',
    href: '/services/brand-identity',
  },
  Design: {
    label: 'Explore UI/UX design services',
    href: '/services/ui-ux-design',
  },
  Marketing: {
    label: 'Explore digital marketing services',
    href: '/services/digital-marketing',
  },
  Video: {
    label: 'Explore content & motion services',
    href: '/services/content-motion',
  },
};

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = findInsightBySlug(slug);
  if (!article) notFound();

  const serviceLink = CATEGORY_SERVICE_LINK[article.category];

  const schemas = [
    articleJsonLd({
      headline: article.title,
      description: article.excerpt,
      path: `/insights/${article.slug}`,
      datePublished: article.publishedAt,
    }),
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Insights', path: '/insights' },
      { name: article.title, path: `/insights/${article.slug}` },
    ]),
  ];

  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}

      <article>
        <header className="ea-arc-grid border-b border-[#E9E7DE]/12 bg-[#102A25] py-12 text-[#E9E7DE] sm:py-16 md:py-24 dark:bg-[#0D221E]">
          <div className="ea-container">
            <Breadcrumbs
              tone="dark"
              items={[
                { label: 'Home', href: '/' },
                { label: 'Insights', href: '/insights' },
                { label: article.category },
              ]}
            />
            <p className="ea-num text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
              {article.category} · {article.publishedAt} · {article.readTime}
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-[clamp(1.8rem,4.5vw,3.4rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#E9E7DE]">
              {article.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[0.95rem] leading-[1.7] text-[#E9E7DE]/82 sm:mt-6 sm:text-base md:text-lg">
              {article.excerpt}
            </p>
            <p className="mt-5 text-xs text-[#E9E7DE]/65 sm:mt-6">
              By {article.authorRole}
            </p>
          </div>
        </header>

        <div className="bg-[#E9E7DE] py-12 md:py-24 dark:bg-[#091916]">
          <div className="ea-container">
            <div className="max-w-3xl space-y-10 sm:space-y-12">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                    {section.heading}
                  </h2>
                  <div className="mt-3.5 space-y-4 text-[0.95rem] leading-[1.75] text-[#202923]/90 sm:mt-4 sm:text-base dark:text-[#E9E7DE]/84">
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-5 space-y-2.5 border-t border-[#102A25]/14 pt-5 text-[0.95rem] leading-[1.68] text-[#202923] sm:text-base dark:border-[#E9E7DE]/14 dark:text-[#E9E7DE]/84">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1 w-1 shrink-0 bg-[#102A25] dark:bg-[#B9D6B8]"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <aside className="border-t border-b border-[#102A25]/22 py-6 sm:py-7 dark:border-[#E9E7DE]/20">
                <p className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  {article.slug === 'website-checklist-for-small-businesses'
                    ? 'Need a second opinion?'
                    : 'Key takeaway'}
                </p>
                <p className="mt-2.5 font-display text-lg font-medium leading-[1.4] text-[#102A25] sm:text-xl dark:text-[#E9E7DE]">
                  {article.takeaway}
                </p>
                {serviceLink && (
                  <p className="mt-4">
                    <Link
                      href={serviceLink.href}
                      className="text-sm font-medium text-[#102A25] underline underline-offset-4 hover:text-[#202923] dark:text-[#B9D6B8] dark:hover:text-[#E9E7DE]"
                    >
                      {serviceLink.label}
                    </Link>
                  </p>
                )}
              </aside>

              <Link
                href="/insights"
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#102A25] hover:underline underline-offset-4 dark:text-[#B9D6B8]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to all insights
              </Link>
            </div>
          </div>
        </div>
      </article>

      <CtaBand />
    </>
  );
}
