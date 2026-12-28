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
  return buildMetadata({
    title: `${article.title} — Emerald Arc Creative`,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: 'article',
    publishedTime: article.publishedAt,
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = findInsightBySlug(slug);
  if (!article) notFound();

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
        <header className="ea-arc-grid border-b border-[#E9E7DE]/12 bg-[#102A25] py-16 text-[#E9E7DE] md:py-24">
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
            <h1 className="mt-4 max-w-4xl font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.09] tracking-[-0.03em] text-[#E9E7DE]">
              {article.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-[1.7] text-[#E9E7DE]/82 md:text-lg">
              {article.excerpt}
            </p>
            <p className="mt-6 text-xs text-[#E9E7DE]/65">
              By {article.authorRole}
            </p>
          </div>
        </header>

        <div className="bg-[#E9E7DE] py-16 md:py-24">
          <div className="ea-container">
            <div className="max-w-3xl space-y-12">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-[1.75] text-[#202923]/90">
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-5 space-y-2.5 border-t border-[#102A25]/14 pt-5 text-base leading-[1.68] text-[#202923]">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1 w-1 shrink-0 bg-[#102A25]"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <aside className="border-t border-b border-[#102A25]/22 py-7">
                <p className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  Key takeaway
                </p>
                <p className="mt-2.5 font-display text-xl font-medium leading-[1.4] text-[#102A25]">
                  {article.takeaway}
                </p>
              </aside>

              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#102A25] hover:underline underline-offset-4"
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
