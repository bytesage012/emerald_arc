import type { Metadata } from 'next';
import { INSIGHT_ARTICLES } from '@/lib/data';
import { fetchSanityOrFallback } from '@/lib/sanity';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { CtaBand, PageHero } from '@/components/editorial-blocks';
import { InsightsExplorer } from '@/components/insights-explorer';

export const metadata: Metadata = buildMetadata({
  title: 'Insights — Emerald Arc Creative',
  description:
    'Editorial notes on brand strategy, web architecture, UI/UX restraint, and running clearer creative projects.',
  path: '/insights',
});

export default async function InsightsPage() {
  const { data: articles } = await fetchSanityOrFallback(
    '*[_type == "article"] | order(publishedAt desc)',
    INSIGHT_ARTICLES
  );

  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(crumbSchema).replace(/</g, '\\u003c'),
        }}
      />

      <PageHero
        eyebrow="Journal & perspectives"
        title="Practical thinking on brand, design, and engineering."
        description="Concise notes written for founders, marketing leads, and creative teams navigating identity refreshes, web rebuilds, and multi-discipline launches."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Insights' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-16 md:py-24">
        <div className="ea-container">
          <InsightsExplorer articles={articles} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
