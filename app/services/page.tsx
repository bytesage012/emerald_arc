import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICE_DIVISIONS } from '@/lib/data';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { CtaBand, PageHero } from '@/components/editorial-blocks';
import { ActionLinkButton, TextActionLink } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'Services — Emerald Arc Creative',
  description:
    'Explore Emerald Arc Creative’s five connected divisions: Arc Identity, Arc Digital, Arc Experience, Arc Marketing, and Arc Motion.',
  path: '/services',
});

export default function ServicesPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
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
        eyebrow="Services overview"
        title="Five connected divisions built to move together."
        description="Commission a single discipline when your need is specific, or combine several divisions under one creative and technical lead when alignment matters most."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services' },
        ]}
        actions={
          <>
            <ActionLinkButton href="/start-a-project" variant="primary-light" showArrow>
              Start a Project
            </ActionLinkButton>
            <ActionLinkButton href="/packages" variant="secondary-light">
              View Packages
            </ActionLinkButton>
          </>
        }
      />

      <section className="bg-[#E9E7DE] py-20 md:py-24">
        <div className="ea-container divide-y divide-[#102A25]/16">
          {SERVICE_DIVISIONS.map((service) => (
            <article
              key={service.slug}
              className="grid grid-cols-1 gap-8 py-14 first:pt-0 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <p className="ea-num text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  {service.number}. {service.division}
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium leading-[1.15] tracking-[-0.025em] text-[#102A25]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:underline underline-offset-4"
                  >
                    {service.name}
                  </Link>
                </h2>
                <p className="mt-4 text-sm leading-[1.68] text-[#202923]/84">
                  {service.shortDescription}
                </p>
                <div className="mt-6">
                  <TextActionLink href={`/services/${service.slug}`} tone="dark">
                    Explore {service.division}
                  </TextActionLink>
                </div>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                <p className="text-base leading-[1.7] text-[#102A25]">
                  {service.intro}
                </p>
                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {service.deliverables.slice(0, 4).map((del) => (
                    <div
                      key={del.title}
                      className="border-t border-[#102A25]/14 pt-3.5"
                    >
                      <h3 className="text-sm font-medium text-[#102A25]">
                        {del.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#3F4B44]">
                        {del.description}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#102A25] hover:underline underline-offset-4"
                  >
                    <span>See full deliverables &amp; FAQs</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure which divisions you need?"
        title="Share your goal and we will recommend the right starting scope."
        primaryLabel="Start a Project"
      />
    </>
  );
}
