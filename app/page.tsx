import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  HOME_PROCESS_STEPS,
  HOMEPAGE_FAQS,
  INDUSTRIES_SERVED,
  PORTFOLIO_PROJECTS,
  SERVICE_DIVISIONS,
  TESTIMONIALS,
  WHY_EMERALD_ARC,
} from '@/lib/data';
import { buildMetadata, faqJsonLd } from '@/lib/seo';
import {
  ActionLinkButton,
  SectionHeading,
  TextActionLink,
} from '@/components/ui-primitives';
import {
  CtaBand,
  FaqAccordion,
  PortfolioCard,
  TestimonialSection,
} from '@/components/editorial-blocks';
import { ArcGeometryAccent, Reveal } from '@/components/motion-primitives';
import { ServicesShowcase } from '@/components/services-showcase';

export const metadata: Metadata = buildMetadata({
  title: 'Creative Digital Agency in Nigeria | Emerald Arc',
  description:
    'Branding, websites, UI/UX, marketing and motion from one creative agency in Nigeria, serving businesses locally and worldwide.',
  path: '/',
});

const MODEL_COMPARISON = [
  {
    aspect: 'Direction',
    fragmented: 'Disconnected briefs across separate designers, developers and marketers',
    connected: 'One coordinated partner moving message, design and technology together',
  },
  {
    aspect: 'Consistency',
    fragmented: 'Your logo, website and social pages feel like separate businesses',
    connected: 'A single visual identity and digital system applied everywhere',
  },
  {
    aspect: 'Time & focus',
    fragmented: 'Passing files around and explaining your business again to each vendor',
    connected: 'One clear process with scope, timeline and roles agreed from the start',
  },
  {
    aspect: 'Purpose',
    fragmented: 'Deliverables built in isolation without a shared objective',
    connected: 'Every design and technical decision tied to a clear business goal',
  },
];

export default function HomePage() {
  // Blueprint specifies three selected projects on Home
  const featuredWork = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(0, 3);
  const leadProject = featuredWork[0];
  const secondaryProjects = featuredWork.slice(1, 3);
  const faqSchema = faqJsonLd(HOMEPAGE_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />

      {/* 1. Seamless Editorial Hero */}
      <section className="ea-arc-grid relative flex flex-col justify-between overflow-hidden bg-[#102A25] text-[#E9E7DE] lg:min-h-[calc(100svh-82px)] dark:bg-[#0D221E]">
        <ArcGeometryAccent
          tone="dark"
          className="pointer-events-none absolute top-0 right-0 hidden h-full w-2/5 lg:block"
        />

        <div className="ea-container relative z-10 flex flex-1 flex-col justify-center py-8 sm:py-12 md:py-14 lg:py-12">
          <div className="grid grid-cols-1 items-stretch gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="mb-5 flex items-center gap-3.5 sm:mb-6 sm:gap-4">
                <span
                  aria-hidden="true"
                  className="h-[1px] w-8 bg-[#C5A46D] sm:w-10"
                />
                <p className="text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
                  Ideas deserve exceptional execution
                </p>
              </div>

              <h1 className="font-display text-[clamp(1.95rem,7.2vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.032em] text-[#E9E7DE] sm:leading-[1.04] sm:tracking-[-0.035em] lg:text-[clamp(2.25rem,3.9vw,3.75rem)]">
                A creative digital agency for ideas that deserve exceptional execution
              </h1>

              <p className="mt-5 max-w-lg text-[0.95rem] leading-[1.68] text-[#E9E7DE]/82 sm:mt-6 sm:text-base sm:leading-[1.7] md:text-[1.0625rem]">
                We bring strategy, design and technology together to help
                ambitious businesses build a brand, a website and a digital
                presence that work as one.
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <ActionLinkButton
                  href="/start-a-project"
                  variant="primary-light"
                  showArrow
                  className="w-full sm:w-auto"
                >
                  Start a project
                </ActionLinkButton>
                <div className="flex justify-center sm:justify-start">
                  <TextActionLink href="/work" tone="light">
                    View our work
                  </TextActionLink>
                </div>
              </div>
            </div>

            {/* Studio Visual Column */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[240px] w-full overflow-hidden bg-[#14332D] sm:min-h-[380px] lg:min-h-[450px]">
                <Image
                  src="/images/hero-studio.jpg"
                  alt="Emerald Arc editorial studio environment pairing deep emerald plaster walls with warm ivory travertine and oak furniture."
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102A25]/35 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Division Index */}
        <div className="relative z-10 border-t border-[#E9E7DE]/14">
          <div className="ea-container">
            <ul className="grid grid-cols-2 gap-x-4 divide-y divide-[#E9E7DE]/10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5 lg:gap-x-0 lg:divide-x lg:divide-y-0">
              {SERVICE_DIVISIONS.map((service) => (
                <li
                  key={service.slug}
                  className="last:col-span-2 sm:last:col-span-1 lg:first:[&_a]:pl-0 lg:last:[&_a]:pr-0"
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex min-h-[48px] items-center justify-between gap-2 px-0 py-3.5 transition-colors sm:py-4 lg:px-5 lg:py-5"
                  >
                    <span className="flex min-w-0 items-baseline gap-2 text-xs sm:gap-2.5">
                      <span className="ea-num shrink-0 text-[#C5A46D]">
                        {service.number}
                      </span>
                      <span className="truncate font-medium tracking-[0.01em] text-[#E9E7DE]/88 transition-colors group-hover:text-[#B9D6B8]">
                        {service.division}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-[#E9E7DE]/35 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5A46D]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Problem Statement & Model Comparison */}
      <section className="ea-arc-grid-light border-b border-[#102A25]/12 bg-[#E9E7DE] py-16 md:py-28 lg:py-32 dark:border-[#E9E7DE]/12 dark:bg-[#091916]">
        <div className="ea-container">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="ea-num mb-4 text-xs font-medium tracking-[0.06em] text-[#3F4B44] sm:mb-5 dark:text-[#B9D6B8]/85">
                  01. The problem we solve
                </p>
                <h2 className="font-display text-[clamp(1.85rem,4.2vw,3.3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#102A25] dark:text-[#E9E7DE]">
                  Too many providers. Not enough direction.
                </h2>
              </div>
              <div className="flex flex-col justify-end space-y-4 sm:space-y-5 lg:col-span-5 lg:col-start-8">
                <p className="text-[0.95rem] leading-[1.7] text-[#202923]/88 sm:text-base md:text-[1.05rem] dark:text-[#E9E7DE]/82">
                  Your logo comes from one person, your website from another and
                  your social media from a third. Each does their part, but
                  nothing quite connects. You spend your time passing files
                  around and explaining your business again.
                </p>
                <p className="text-[0.95rem] font-medium leading-[1.68] text-[#102A25] sm:text-base dark:text-[#E9E7DE]">
                  We give you one coordinated partner, so your message, design
                  and technology move in the same direction.
                </p>
              </div>
            </div>

            {/* Editorial Comparison Ledger */}
            <div className="mt-12 border-t border-[#102A25]/22 sm:mt-16 dark:border-[#E9E7DE]/20">
              <div className="hidden grid-cols-12 gap-8 border-b border-[#102A25]/14 py-4 text-xs font-medium tracking-[0.05em] text-[#3F4B44] md:grid dark:border-[#E9E7DE]/14 dark:text-[#B9D6B8]/80">
                <div className="col-span-2">Dimension</div>
                <div className="col-span-5">Separate providers</div>
                <div className="col-span-5 text-[#102A25] dark:text-[#E9E7DE]">
                  One coordinated partner
                </div>
              </div>
              <div className="divide-y divide-[#102A25]/14 border-b border-[#102A25]/14 dark:divide-[#E9E7DE]/14 dark:border-[#E9E7DE]/14">
                {MODEL_COMPARISON.map((row) => (
                  <div
                    key={row.aspect}
                    className="grid grid-cols-1 gap-2.5 py-5 sm:gap-3 sm:py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                  >
                    <p className="font-display text-base font-medium text-[#102A25] md:col-span-2 dark:text-[#E9E7DE]">
                      {row.aspect}
                    </p>
                    <div className="md:col-span-5">
                      <span className="mb-0.5 block text-[11px] font-medium text-[#3F4B44] md:hidden dark:text-[#E9E7DE]/55">
                        Separate providers
                      </span>
                      <p className="text-sm leading-relaxed text-[#3F4B44] dark:text-[#E9E7DE]/70">
                        {row.fragmented}
                      </p>
                    </div>
                    <div className="md:col-span-5">
                      <span className="mb-0.5 block text-[11px] font-medium text-[#102A25] md:hidden dark:text-[#B9D6B8]">
                        One coordinated partner
                      </span>
                      <p className="text-sm font-medium leading-relaxed text-[#102A25] dark:text-[#E9E7DE]">
                        {row.connected}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Interactive Services Showcase */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-16 md:py-28 lg:py-32 dark:border-[#E9E7DE]/12 dark:bg-[#091916]">
        <div className="ea-container">
          <SectionHeading
            number="02"
            eyebrow="What we do"
            title="Five connected disciplines, built to work as one."
            description="Hover or select a discipline below to preview scope, or explore all services together."
            align="split"
            action={
              <TextActionLink href="/services" tone="dark">
                Explore our services
              </TextActionLink>
            }
          />

          <ServicesShowcase divisions={SERVICE_DIVISIONS} />
        </div>
      </section>

      {/* 4. Asymmetric Selected Work Gallery (3 Featured Projects) */}
      <section className="ea-arc-grid bg-[#102A25] py-16 text-[#E9E7DE] md:py-28 lg:py-32 dark:bg-[#0D221E]">
        <div className="ea-container">
          <SectionHeading
            number="03"
            eyebrow="Selected work"
            title="Work with a purpose."
            description="Explore how we approach brand, digital and content challenges. Client projects and self-initiated concept studies are clearly labelled."
            tone="dark"
            align="split"
            action={
              <TextActionLink href="/work" tone="light">
                View our work
              </TextActionLink>
            }
          />

          {/* Lead Featured Study */}
          {leadProject && (
            <Reveal className="mt-16 border-t border-[#E9E7DE]/16 pt-10">
              <Link
                href={`/work/${leadProject.slug}`}
                className="group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div className="lg:col-span-7">
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#14332D]">
                    {leadProject.image && (
                      <Image
                        src={leadProject.image}
                        alt={leadProject.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 680px"
                        referrerPolicy="no-referrer"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="ea-num text-xs font-medium text-[#B9D6B8]">
                    {leadProject.number}. {leadProject.division} · {leadProject.label} · {leadProject.year}
                  </p>
                  <h3 className="mt-4 font-display text-[clamp(1.9rem,3vw,2.65rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#E9E7DE] transition-colors group-hover:text-[#B9D6B8]">
                    {leadProject.title}
                  </h3>
                  <p className="mt-4 text-base leading-[1.7] text-[#E9E7DE]/78">
                    {leadProject.summary}
                  </p>

                  <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-[#E9E7DE]/14 pt-5 text-xs">
                    <div>
                      <dt className="text-[#E9E7DE]/58">Industry</dt>
                      <dd className="mt-1 font-medium text-[#E9E7DE]">
                        {leadProject.sector}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#E9E7DE]/58">Primary scope</dt>
                      <dd className="mt-1 font-medium text-[#E9E7DE]">
                        {leadProject.deliverables[0]}
                      </dd>
                    </div>
                  </dl>

                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#E9E7DE] group-hover:text-[#B9D6B8]">
                    <span>Read case study</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Secondary Two-Column Spread */}
          <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-14 border-t border-[#E9E7DE]/14 pt-12 md:grid-cols-2">
            {secondaryProjects.map((project, idx) => (
              <Reveal
                key={project.slug}
                delay={idx * 0.06}
                className={idx === 1 ? 'md:mt-10' : ''}
              >
                <PortfolioCard project={project} tone="dark" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Emerald Arc — Open 2x2 Manifesto */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-16 md:py-28 lg:py-32 dark:border-[#E9E7DE]/12 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="ea-num mb-3.5 text-xs font-medium tracking-[0.06em] text-[#3F4B44] sm:mb-4 dark:text-[#B9D6B8]/85">
                  04. Why Emerald Arc
                </p>
                <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#102A25] dark:text-[#E9E7DE]">
                  An editorial studio with engineering discipline.
                </h2>
                <p className="mt-4 text-[0.95rem] leading-[1.68] text-[#202923]/82 sm:mt-5 sm:text-base dark:text-[#E9E7DE]/78">
                  Based in Nigeria and working with ambitious businesses locally
                  and worldwide.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2 sm:gap-y-12 lg:col-span-7 lg:col-start-6">
              {WHY_EMERALD_ARC.map((item) => (
                <div
                  key={item.number}
                  className="border-t border-[#102A25]/25 pt-5 sm:pt-6 dark:border-[#E9E7DE]/20"
                >
                  <p className="ea-num font-display text-3xl font-medium tracking-[-0.04em] text-[#102A25]/28 sm:text-4xl dark:text-[#B9D6B8]/35">
                    {item.number}
                  </p>
                  <h3 className="mt-4 font-display text-xl font-medium leading-[1.25] tracking-[-0.02em] text-[#102A25] sm:mt-5 dark:text-[#E9E7DE]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#202923]/84 sm:mt-3 dark:text-[#E9E7DE]/78">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. How We Work — 5 Core Steps */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-16 md:py-28 dark:border-[#E9E7DE]/12 dark:bg-[#091916]">
        <div className="ea-container">
          <SectionHeading
            number="05"
            eyebrow="How we work"
            title="Discover. Plan. Create. Check. Deliver."
            description="A structured process means you know what is happening, what we need from you and what comes next."
            align="split"
            action={
              <TextActionLink href="/process" tone="dark">
                See all 10 stages
              </TextActionLink>
            }
          />

          <div className="mt-10 divide-y divide-[#102A25]/14 border-t border-b border-[#102A25]/14 md:mt-14 dark:divide-[#E9E7DE]/14 dark:border-[#E9E7DE]/14">
            {HOME_PROCESS_STEPS.map((stage) => (
              <Link
                key={stage.number}
                href="/process"
                className="group grid grid-cols-1 gap-2.5 py-5 transition-colors hover:bg-[#102A25]/[0.025] sm:gap-4 sm:py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:px-2 dark:hover:bg-[#E9E7DE]/[0.03]"
              >
                <div className="md:col-span-2">
                  <span className="ea-num text-sm font-medium text-[#102A25] dark:text-[#C5A46D]">
                    {stage.number}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                    {stage.title}
                  </h3>
                </div>
                <div className="flex items-start justify-between gap-4 md:col-span-6">
                  <p className="text-sm leading-[1.68] text-[#202923]/84 md:text-base dark:text-[#E9E7DE]/78">
                    {stage.summary}
                  </p>
                  <ArrowRight
                    className="mt-1 hidden h-4 w-4 shrink-0 text-[#102A25]/35 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#102A25] md:block dark:text-[#E9E7DE]/35 dark:group-hover:text-[#B9D6B8]"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Who We Help — 9 Approved Industries */}
      <section className="border-b border-[#102A25]/12 bg-[#E2DFD5] py-16 md:py-24 dark:border-[#E9E7DE]/12 dark:bg-[#0D211D]">
        <div className="ea-container">
          <SectionHeading
            number="06"
            eyebrow="Who we help"
            title="Supporting ambitious teams across key sectors."
          />

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 sm:gap-y-8 md:mt-12 lg:grid-cols-3">
            {INDUSTRIES_SERVED.map((industry) => (
              <div
                key={industry.name}
                className="border-t border-[#102A25]/18 pt-4 sm:pt-5 dark:border-[#E9E7DE]/16"
              >
                <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-[#102A25] dark:text-[#E9E7DE]">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#202923]/82 dark:text-[#E9E7DE]/76">
                  {industry.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Testimonials — renders strictly when real quotes exist */}
      <TestimonialSection testimonials={TESTIMONIALS} />

      {/* 8. FAQ Section */}
      <section className="bg-[#E9E7DE] py-16 md:py-28 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="ea-num mb-3.5 text-xs font-medium tracking-[0.06em] text-[#3F4B44] sm:mb-4 dark:text-[#B9D6B8]/85">
                07. Questions
              </p>
              <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#102A25] dark:text-[#E9E7DE]">
                Questions we hear often
              </h2>
              <p className="mt-4 text-sm leading-[1.68] text-[#202923]/82 dark:text-[#E9E7DE]/76">
                Straight answers on how we scope, price, and collaborate across
                Nigeria and international markets.
              </p>
              <div className="mt-6">
                <TextActionLink href="/contact" tone="dark">
                  Ask us directly
                </TextActionLink>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <FaqAccordion items={HOMEPAGE_FAQS} tone="light" />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Final Conversion Band */}
      <CtaBand />
    </>
  );
}
