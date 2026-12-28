import type { Metadata } from 'next';
import { PORTFOLIO_PROJECTS } from '@/lib/data';
import { fetchSanityOrFallback } from '@/lib/sanity';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { CtaBand, PageHero } from '@/components/editorial-blocks';
import { PortfolioExplorer } from '@/components/portfolio-explorer';

export const metadata: Metadata = buildMetadata({
  title: 'Work & Concept Studies — Emerald Arc Creative',
  description:
    'Browse Emerald Arc Creative concept studies across brand identity, web development, UI/UX design, digital marketing, and motion.',
  path: '/work',
});

export default async function WorkPage() {
  const { data: projects } = await fetchSanityOrFallback(
    '*[_type == "project"] | order(number asc)',
    PORTFOLIO_PROJECTS
  );

  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/work' },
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
        eyebrow="Selected work"
        title="Craft demonstrated clearly across every division."
        description="Every entry below is explicitly labelled. Internal concept studies illustrate our creative direction, UX discipline, and technical standards without claiming unapproved client outcomes."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-16 md:py-24">
        <div className="ea-container">
          <PortfolioExplorer projects={projects} />
        </div>
      </section>

      <CtaBand
        eyebrow="Your project could be next"
        title="Looking for this level of clarity on a real brief?"
      />
    </>
  );
}
