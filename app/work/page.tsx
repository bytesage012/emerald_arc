import type { Metadata } from 'next';
import { PORTFOLIO_PROJECTS } from '@/lib/data';
import { fetchSanityOrFallback } from '@/lib/sanity';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { CtaBand, PageHero } from '@/components/editorial-blocks';
import { PortfolioExplorer } from '@/components/portfolio-explorer';

export const metadata: Metadata = buildMetadata({
  title: 'Our Design & Web Development Portfolio | Emerald Arc',
  description:
    'See branding, website, product design, marketing and motion projects from Emerald Arc Creative.',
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
        eyebrow="Portfolio"
        title="Work with a purpose"
        description="Explore how we approach brand, digital and content challenges. Client projects and self-initiated concepts are clearly labelled."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Work' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-12 md:py-24 dark:bg-[#091916]">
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
