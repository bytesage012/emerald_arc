import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PACKAGE_AREAS } from '@/lib/data';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { CtaBand, PageHero } from '@/components/editorial-blocks';
import { ActionLinkButton } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'Branding, Website & Social Media Packages Nigeria',
  description:
    'Compare branding, website, social media, design and video packages, then request a quote matched to your scope.',
  path: '/packages',
});

export default function PackagesPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Packages', path: '/packages' },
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
        eyebrow="Packages"
        title="Packages that give your project a starting point"
        description="Choose the closest fit. We confirm the final scope and price in writing."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Packages' },
        ]}
        actions={
          <ActionLinkButton href="/start-a-project" variant="primary-light" showArrow>
            Request a quote
          </ActionLinkButton>
        }
      />

      <section className="bg-[#E9E7DE] py-14 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="hidden grid-cols-12 gap-8 border-b border-[#102A25]/25 pb-4 text-xs font-medium tracking-[0.06em] text-[#3F4B44] md:grid dark:border-[#E9E7DE]/20 dark:text-[#B9D6B8]/85">
            <div className="col-span-3">Area</div>
            <div className="col-span-7">Packages and contents</div>
            <div className="col-span-2 text-right">Next step</div>
          </div>

          <div className="divide-y divide-[#102A25]/15 border-b border-[#102A25]/15 dark:divide-[#E9E7DE]/14 dark:border-[#E9E7DE]/14">
            {PACKAGE_AREAS.map((area) => (
              <div
                key={area.number}
                className="grid grid-cols-1 gap-5 py-8 sm:gap-6 sm:py-10 md:grid-cols-12 md:items-start md:gap-8"
              >
                <div className="md:col-span-3">
                  <p className="ea-num text-xs font-medium text-[#3F4B44] dark:text-[#C5A46D]">
                    {area.number}
                  </p>
                  <h2 className="mt-2 font-display text-[clamp(1.65rem,3vw,2rem)] font-medium tracking-[-0.025em] text-[#102A25] dark:text-[#E9E7DE]">
                    {area.area}
                  </h2>
                </div>

                <div className="space-y-4 md:col-span-7">
                  {area.tiers.map((tier) => (
                    <div
                      key={tier.name}
                      className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4"
                    >
                      <p className="text-sm font-medium text-[#102A25] sm:col-span-4 dark:text-[#E9E7DE]">
                        {tier.name}
                      </p>
                      <p className="text-sm leading-[1.65] text-[#202923]/84 sm:col-span-8 dark:text-[#E9E7DE]/78">
                        {tier.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="md:col-span-2 md:text-right">
                  <Link
                    href={area.href}
                    className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#102A25] hover:underline underline-offset-4 dark:text-[#B9D6B8]"
                  >
                    <span>Request a quote</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand primaryLabel="Request a quote" />
    </>
  );
}
