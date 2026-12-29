import type { Metadata } from 'next';
import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/config';
import { TESTIMONIALS } from '@/lib/data';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import {
  CtaBand,
  PageHero,
  TestimonialSection,
} from '@/components/editorial-blocks';
import { ActionLinkButton, SectionHeading, TextActionLink } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'About Our Creative Agency in Nigeria | Emerald Arc',
  description:
    'Meet Emerald Arc Creative: a founder-led agency combining creative thinking, design and technology for ambitious businesses.',
  path: '/about',
});

const CORE_VALUES = [
  { name: 'Creativity', detail: 'original, thoughtful ways to solve problems.' },
  { name: 'Excellence', detail: 'high standards in every deliverable.' },
  { name: 'Innovation', detail: 'new tools used where they add value.' },
  { name: 'Reliability', detail: 'we honour commitments.' },
  { name: 'Collaboration', detail: 'we work with you, not around you.' },
  { name: 'Growth', detail: 'we keep improving.' },
  { name: 'Integrity', detail: 'honest advice, always.' },
];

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
        eyebrow="About Emerald Arc"
        title="Creative thinking. Purposeful execution."
        description="Emerald Arc Creative is a full-service digital creative agency based in Nigeria. We help businesses establish, strengthen and grow their digital presence through strategy, design and technology."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About' },
        ]}
        actions={
          <>
            <ActionLinkButton href="/start-a-project" variant="primary-light" showArrow>
              Start a project
            </ActionLinkButton>
            <ActionLinkButton href="/services" variant="secondary-light">
              Explore our services
            </ActionLinkButton>
          </>
        }
      />

      {/* Why We Exist — Mission & Vision */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-14 md:py-28 dark:border-[#E9E7DE]/12 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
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
            <div className="flex flex-col justify-center space-y-7 sm:space-y-8 lg:col-span-5 lg:col-start-8">
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  Why we exist
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.6rem,3vw,2rem)] font-medium leading-[1.14] tracking-[-0.025em] text-[#102A25] dark:text-[#E9E7DE]">
                  Closing the gap between vision and delivery.
                </h2>
                <p className="mt-4 text-sm leading-[1.7] text-[#202923]/88 sm:text-base dark:text-[#E9E7DE]/82">
                  Good ideas often stall between the vision and the delivery. We
                  exist to close that gap, turning opportunities into purposeful
                  digital solutions.
                </p>
              </div>

              <div className="space-y-5 border-t border-[#102A25]/16 pt-6 dark:border-[#E9E7DE]/16">
                <div>
                  <h3 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                    Mission
                  </h3>
                  <p className="mt-2 text-sm leading-[1.68] text-[#102A25] dark:text-[#E9E7DE]/88">
                    To help businesses communicate, connect and grow through
                    thoughtful design, reliable technology and effective digital
                    solutions.
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                    Vision
                  </h3>
                  <p className="mt-2 text-sm leading-[1.68] text-[#102A25] dark:text-[#E9E7DE]/88">
                    To become a trusted international creative and digital
                    partner known for exceptional execution, meaningful
                    innovation and lasting client relationships.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Value — 7 Core Values */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-14 md:py-24 dark:border-[#E9E7DE]/12 dark:bg-[#091916]">
        <div className="ea-container">
          <SectionHeading
            number="01"
            eyebrow="What we value"
            title="Seven standards behind every project."
          />

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-14 md:gap-y-10 lg:grid-cols-4">
            {CORE_VALUES.map((item, idx) => (
              <div
                key={item.name}
                className="border-t border-[#102A25]/22 pt-5 dark:border-[#E9E7DE]/18"
              >
                <span className="ea-num text-xs font-medium text-[#3F4B44] dark:text-[#C5A46D]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-[1.68] text-[#202923]/84 dark:text-[#E9E7DE]/78">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Our Team Works & Meet The Founder */}
      <section className="border-b border-[#102A25]/12 bg-[#E2DFD5] py-14 md:py-24 dark:border-[#E9E7DE]/12 dark:bg-[#0D211D]">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="ea-num text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                02. How our team works
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.6rem,3vw,2rem)] font-medium leading-[1.14] tracking-[-0.025em] text-[#102A25] dark:text-[#E9E7DE]">
                Founder-led, shaped to the job.
              </h2>
              <p className="mt-4 text-sm leading-[1.7] text-[#202923]/88 sm:text-base dark:text-[#E9E7DE]/82">
                Emerald Arc is founder-led. For each project we bring together
                the specialists it needs from our network of designers,
                developers, marketers and video creators. You get one point of
                contact and a team shaped to the job.
              </p>
              <div className="mt-7 flex flex-wrap gap-6">
                <TextActionLink href="/partners" tone="dark">
                  White-label partnerships
                </TextActionLink>
                <TextActionLink href="/join" tone="dark">
                  Join our network
                </TextActionLink>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div className="border-t border-[#102A25]/25 pt-6 dark:border-[#E9E7DE]/20">
                <p className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  Meet the founder
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  {SITE_CONFIG.placeholders.founderName}, Founder and Creative Director.
                </h3>
                <p className="mt-4 text-sm leading-[1.7] text-[#202923]/85 dark:text-[#E9E7DE]/80">
                  {SITE_CONFIG.placeholders.founderBio}
                </p>
                <p className="mt-5 text-xs text-[#3F4B44] dark:text-[#E9E7DE]/62">
                  Add a real founder portrait and approved biography before launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection testimonials={TESTIMONIALS} />
      <CtaBand />
    </>
  );
}
