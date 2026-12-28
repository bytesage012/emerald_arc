import type { Metadata } from 'next';
import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/config';
import { SERVICE_DIVISIONS, TESTIMONIALS, WHY_EMERALD_ARC } from '@/lib/data';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import {
  CtaBand,
  PageHero,
  TestimonialSection,
} from '@/components/editorial-blocks';
import { ActionLinkButton, SectionHeading, TextActionLink } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'About — Emerald Arc Creative',
  description:
    'Learn how Emerald Arc Creative brings strategy, editorial design, and technical engineering together across five specialist divisions.',
  path: '/about',
});

export default function AboutPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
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
        eyebrow="About Emerald Arc Creative"
        title="Built for businesses that expect design and engineering to agree."
        description="Emerald Arc Creative is a full-service digital creative agency combining five connected divisions under one direction — replacing fragmented vendor chains with coherent, commercially focused craft."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
        actions={
          <>
            <ActionLinkButton href="/start-a-project" variant="primary-light" showArrow>
              Start a Project
            </ActionLinkButton>
            <ActionLinkButton href="/services" variant="secondary-light">
              Explore Services
            </ActionLinkButton>
          </>
        }
      />

      {/* Studio Perspective Split */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-20 md:py-28">
        <div className="ea-container">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#102A25] lg:h-full">
                <Image
                  src="/images/hero-studio.jpg"
                  alt="Emerald Arc Creative studio architecture in deep emerald plaster and warm ivory limestone."
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center space-y-6 lg:col-span-5 lg:col-start-8">
              <p className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                Our studio thesis
              </p>
              <h2 className="font-display text-3xl font-medium leading-[1.14] tracking-[-0.025em] text-[#102A25]">
                Editorial poise, technical rigour, zero unnecessary theatre.
              </h2>
              <p className="text-base leading-[1.7] text-[#202923]/88">
                Too often, businesses are forced to pick between expressive
                design studios that neglect speed and maintainability, or
                technical agencies that deliver bland templates lacking brand
                character.
              </p>
              <p className="text-base leading-[1.7] text-[#202923]/88">
                We structured Emerald Arc around five coordinated divisions so
                positioning, visual identity, UI/UX, development, marketing, and
                motion stay aligned from the earliest conversation through final
                handover.
              </p>
              <p className="border-t border-[#102A25]/14 pt-5 text-xs leading-relaxed text-[#3F4B44]">
                Studio base: {SITE_CONFIG.placeholders.studioLocation}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-20 md:py-24">
        <div className="ea-container">
          <SectionHeading
            number="01"
            eyebrow="How we think"
            title="Four operating principles that shape every engagement."
          />

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {WHY_EMERALD_ARC.map((item) => (
              <div
                key={item.number}
                className="border-t border-[#102A25]/22 pt-6"
              >
                <span className="ea-num text-xs font-medium text-[#3F4B44]">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-medium text-[#102A25]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.68] text-[#202923]/84">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five Divisions Snapshot */}
      <section className="border-b border-[#102A25]/12 bg-[#E2DFD5] py-20 md:py-24">
        <div className="ea-container">
          <SectionHeading
            number="02"
            eyebrow="Structure"
            title="One agency, five focused Arc divisions."
            align="split"
            action={
              <TextActionLink href="/services" tone="dark">
                Explore capabilities
              </TextActionLink>
            }
          />
          <div className="mt-12 divide-y divide-[#102A25]/15 border-t border-b border-[#102A25]/15">
            {SERVICE_DIVISIONS.map((service) => (
              <div
                key={service.slug}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline"
              >
                <p className="ea-num text-xs font-medium text-[#3F4B44] md:col-span-3">
                  {service.number}. {service.division}
                </p>
                <p className="font-display text-lg font-medium text-[#102A25] md:col-span-4">
                  {service.name}
                </p>
                <p className="text-sm text-[#202923]/84 md:col-span-5">
                  {service.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Honesty / Transparency Note */}
      <section className="bg-[#E9E7DE] py-20">
        <div className="ea-container">
          <div className="max-w-3xl border-t border-[#102A25]/20 pt-8">
            <p className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
              A note on transparency
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium text-[#102A25]">
              No fabricated logos, quotes, or performance claims.
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-[#202923]/85">
              We publish only real work and verified attribution. Until client
              case studies and testimonials are approved for public release, all
              showcase entries across this website are clearly marked as concept
              studies.
            </p>
            <div className="mt-6 flex flex-wrap gap-6">
              <TextActionLink href="/partners" tone="dark">
                White-label agency partnerships
              </TextActionLink>
              <TextActionLink href="/join" tone="dark">
                Collaborate as a freelancer
              </TextActionLink>
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection testimonials={TESTIMONIALS} />
      <CtaBand />
    </>
  );
}
