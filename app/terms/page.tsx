import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';

export const metadata: Metadata = buildMetadata({
  title: 'Website Terms of Use | Emerald Arc Creative',
  description:
    'Terms governing the use of the Emerald Arc Creative website and general service information.',
  path: '/terms',
});

export default function TermsPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Terms of Use', path: '/terms' },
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
        title="Terms of use"
        description={`Last updated: ${SITE_CONFIG.placeholders.legalUpdated}`}
        tone="light"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Terms of Use' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-12 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="max-w-3xl space-y-8 text-[0.95rem] leading-[1.72] text-[#202923] sm:space-y-10 sm:text-base dark:text-[#E9E7DE]/84">
            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <h2 className="font-display text-xl font-medium text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                Using this site
              </h2>
              <p className="mt-3">
                Use it lawfully and do not disrupt, copy at scale or attempt
                unauthorised access.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <h2 className="font-display text-xl font-medium text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                Content
              </h2>
              <p className="mt-3">
                Text, designs and branding belong to Emerald Arc or their
                respective owners. Do not reuse them without permission.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <h2 className="font-display text-xl font-medium text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                Services
              </h2>
              <p className="mt-3">
                Information here is general and is not an offer. Projects are
                governed by a written proposal or agreement.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <h2 className="font-display text-xl font-medium text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                Links and liability
              </h2>
              <p className="mt-3">
                We are not responsible for external sites. We aim for accuracy
                but do not promise the site is error-free or always available.
                Nothing excludes liability that cannot be excluded by law.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <h2 className="font-display text-xl font-medium text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                Law and contact
              </h2>
              <p className="mt-3 break-words">
                {SITE_CONFIG.placeholders.governingLaw}. Questions:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="underline underline-offset-4 hover:text-[#102A25] dark:text-[#B9D6B8] dark:hover:text-[#E9E7DE]"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
                .
              </p>
            </section>

            <p className="border-t border-[#102A25]/14 pt-6 text-xs text-[#3F4B44] dark:border-[#E9E7DE]/14 dark:text-[#E9E7DE]/65">
              Have a qualified person review these terms and replace all
              bracketed placeholders before launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
