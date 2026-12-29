import type { Metadata } from 'next';
import { INSIGHT_ARTICLES } from '@/lib/data';
import { fetchSanityOrFallback } from '@/lib/sanity';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { CtaBand, PageHero } from '@/components/editorial-blocks';
import { InsightsExplorer } from '@/components/insights-explorer';

export const metadata: Metadata = buildMetadata({
  title: 'Branding, Web Design & Marketing Insights | Emerald Arc',
  description:
    'Practical guidance on branding, websites, UI/UX and digital marketing for growing businesses.',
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
        eyebrow="Insights"
        title="Practical ideas for building your digital presence"
        description="Clear guidance for business owners, without the jargon."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Insights' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-12 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <InsightsExplorer articles={articles} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
