import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICE_DIVISIONS, SERVICES_OVERVIEW_FAQS } from '@/lib/data';
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from '@/lib/seo';
import { CtaBand, FaqAccordion, PageHero } from '@/components/editorial-blocks';
import { ActionLinkButton, SectionHeading, TextActionLink } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'Digital Agency Services in Nigeria | Emerald Arc',
  description:
    'Explore branding, web development, UI/UX design, digital marketing, video and motion services from Emerald Arc Creative.',
  path: '/services',
});

export default function ServicesPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]);
  const faqSchema = faqJsonLd(SERVICES_OVERVIEW_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(crumbSchema).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />

      <PageHero
        eyebrow="Services overview"
        title="Digital agency services that move your business forward"
        description="One creative and technology partner, with five connected disciplines. Choose what you need today and add more as you grow."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services' },
        ]}
        actions={
          <>
            <ActionLinkButton href="/start-a-project" variant="primary-light" showArrow>
              Start a project
            </ActionLinkButton>
            <ActionLinkButton href="/packages" variant="secondary-light">
              View packages
            </ActionLinkButton>
          </>
        }
      />

      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-14 md:py-24 dark:border-[#E9E7DE]/12 dark:bg-[#091916]">
        <div className="ea-container divide-y divide-[#102A25]/16 dark:divide-[#E9E7DE]/14">
          {SERVICE_DIVISIONS.map((service) => (
            <article
              key={service.slug}
              className="grid grid-cols-1 gap-7 py-10 first:pt-0 sm:gap-8 sm:py-14 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <p className="ea-num text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  {service.number}. {service.division}
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.65rem,3vw,2rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[#102A25] dark:text-[#E9E7DE]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:underline underline-offset-4"
                  >
                    {service.name}
                  </Link>
                </h2>
                <p className="mt-3.5 text-sm leading-[1.68] text-[#202923]/84 sm:mt-4 dark:text-[#E9E7DE]/78">
                  {service.shortDescription}
                </p>
                <div className="mt-5 sm:mt-6">
                  <TextActionLink href={`/services/${service.slug}`} tone="dark">
                    Explore {service.division}
                  </TextActionLink>
                </div>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                <p className="text-[0.95rem] leading-[1.7] text-[#102A25] sm:text-base dark:text-[#E9E7DE]/88">
                  {service.intro}
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-2">
                  {service.deliverables.slice(0, 4).map((del) => (
                    <div
                      key={del.title}
                      className="border-t border-[#102A25]/14 pt-3.5 dark:border-[#E9E7DE]/14"
                    >
                      <h3 className="text-sm font-medium text-[#102A25] dark:text-[#E9E7DE]">
                        {del.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#3F4B44] dark:text-[#E9E7DE]/72">
                        {del.description}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#102A25] hover:underline underline-offset-4 dark:text-[#B9D6B8]"
                  >
                    <span>Explore deliverables &amp; FAQs</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Ways to work together */}
      <section className="border-b border-[#102A25]/12 bg-[#E2DFD5] py-14 md:py-24 dark:border-[#E9E7DE]/12 dark:bg-[#0D211D]">
        <div className="ea-container">
          <SectionHeading
            number="01"
            eyebrow="Engagement models"
            title="Ways to work together"
          />
          <div className="mt-10 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-3 md:gap-10">
            {[
              {
                number: '01',
                title: 'Project',
                detail: 'A defined deliverable with an agreed scope.',
              },
              {
                number: '02',
                title: 'Monthly retainer',
                detail: 'Ongoing design, content, marketing or support.',
              },
              {
                number: '03',
                title: 'White-label',
                detail: 'Extra production capacity for agencies.',
              },
            ].map((mode) => (
              <div
                key={mode.number}
                className="border-t border-[#102A25]/22 pt-5 sm:pt-6 dark:border-[#E9E7DE]/18"
              >
                <p className="ea-num text-xs text-[#3F4B44] dark:text-[#C5A46D]">{mode.number}</p>
                <h3 className="mt-3 font-display text-2xl font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  {mode.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.68] text-[#202923]/84 dark:text-[#E9E7DE]/78">
                  {mode.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Questions we hear often */}
      <section className="bg-[#E9E7DE] py-14 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="ea-num mb-3 text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                02. FAQ
              </p>
              <h2 className="font-display text-2xl font-medium text-[#102A25] dark:text-[#E9E7DE]">
                Questions we hear often
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <FaqAccordion items={SERVICES_OVERVIEW_FAQS} tone="light" />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
