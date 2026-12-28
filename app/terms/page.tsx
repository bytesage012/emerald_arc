import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';

export const metadata: Metadata = buildMetadata({
  title: 'Terms of Service — Emerald Arc Creative',
  description:
    'Terms governing the use of the Emerald Arc Creative website and general studio enquiry process.',
  path: '/terms',
});

export default function TermsPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Terms of Service', path: '/terms' },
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
        eyebrow="Legal"
        title="Terms of Service"
        description="Placeholder framework — confirm jurisdiction, registered company details, and commercial terms with legal counsel before commercial launch."
        tone="light"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Terms of Service' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-16 md:py-24">
        <div className="ea-container">
          <div className="max-w-3xl space-y-10 text-base leading-[1.72] text-[#202923]">
            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                1. Purpose of this website
              </h2>
              <p className="mt-3">
                This website provides general information about the creative,
                design, marketing, and engineering services offered by{' '}
                {SITE_CONFIG.name}. Content published here does not constitute
                a binding proposal or service contract.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                2. Intellectual property
              </h2>
              <p className="mt-3">
                Unless stated otherwise, the Emerald Arc Creative name, marks,
                copy, code, and original concept studies on this site remain the
                intellectual property of {SITE_CONFIG.name}. Client ownership of
                commissioned deliverables is governed by each signed project
                agreement.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                3. Concept studies
              </h2>
              <p className="mt-3">
                Any portfolio entry labelled &ldquo;Concept Study&rdquo; is an
                illustrative demonstration of capability and creative direction.
                It does not imply endorsement by or affiliation with any
                real-world organisation.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                4. External links &amp; availability
              </h2>
              <p className="mt-3">
                We may link to external tools or platforms for convenience. We
                are not responsible for the content or privacy practices of
                external websites.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
