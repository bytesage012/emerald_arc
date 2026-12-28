import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  HOMEPAGE_FAQS,
  INDUSTRIES_SERVED,
  PORTFOLIO_PROJECTS,
  PROCESS_STAGES,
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
  ServiceCard,
  TestimonialSection,
} from '@/components/editorial-blocks';
import { ArcGeometryAccent, Reveal } from '@/components/motion-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'Emerald Arc Creative — Strategy, Design & Engineering Agency',
  description:
    'A full-service digital creative agency combining brand identity, web development, UI/UX design, digital marketing, and motion under one connected direction.',
  path: '/',
});

export default function HomePage() {
  const featuredWork = PORTFOLIO_PROJECTS.filter((p) => p.featured);
  const faqSchema = faqJsonLd(HOMEPAGE_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />

      {/* 2. Hero Section */}
      <section className="ea-arc-grid relative overflow-hidden bg-[#102A25] text-[#E9E7DE]">
        <ArcGeometryAccent
          tone="dark"
          className="pointer-events-none absolute top-0 right-0 hidden h-full w-1/3 lg:block"
        />
        <div className="ea-container relative z-10 py-10 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="mb-4 text-xs font-medium tracking-[0.06em] text-[#B9D6B8] md:mb-5">
                Emerald Arc Creative — Five connected divisions
              </p>

              <h1 className="font-display text-[clamp(2.3rem,4.6vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#E9E7DE]">
                Brand, design, and engineering built as one system.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-[1.68] text-[#E9E7DE]/82 md:mt-6 md:text-lg">
                We combine strategy, creative direction, and technical
                execution to help ambitious businesses build clearer brands,
                faster websites, and more effective digital experiences.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4 md:mt-9">
                <ActionLinkButton
                  href="/start-a-project"
                  variant="primary-light"
                  showArrow
                >
                  Start a Project
                </ActionLinkButton>
                <ActionLinkButton href="/work" variant="secondary-light">
                  Explore Selected Work
                </ActionLinkButton>
              </div>
            </div>

            {/* Studio Visual Column */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] w-full overflow-hidden bg-[#14332D] sm:min-h-[380px] lg:min-h-[470px]">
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
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102A25]/30 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Division Index Strip */}
          <div className="mt-14 border-t border-[#E9E7DE]/16 pt-6">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5">
              {SERVICE_DIVISIONS.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex items-baseline gap-2 text-xs text-[#E9E7DE]/80 transition-colors hover:text-[#B9D6B8]"
                  >
                    <span className="ea-num text-[#C5A46D]">
                      {service.number}
                    </span>
                    <span className="font-medium tracking-[0.01em] text-[#E9E7DE] group-hover:text-[#B9D6B8]">
                      {service.division}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Problem Statement */}
      <section className="ea-arc-grid-light border-b border-[#102A25]/12 bg-[#E9E7DE] py-20 md:py-28">
        <div className="ea-container">
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="ea-num mb-4 text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  01. The problem we solve
                </p>
                <h2 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.09] tracking-[-0.025em] text-[#102A25]">
                  Too many providers. Not enough direction.
                </h2>
              </div>
              <div className="space-y-6 lg:col-span-6 lg:col-start-7">
                <p className="text-lg leading-[1.68] text-[#102A25]">
                  A logo from one studio, a website from another, social posts
                  managed separately, and video cut to a different brief. By the
                  time everything reaches your customer, the coherence is gone.
                </p>
                <p className="text-base leading-[1.7] text-[#202923]/85">
                  Emerald Arc Creative replaces fragmented handoffs with one
                  connected team. Whether you engage a single division or bring
                  multiple capabilities together, strategy, design, and
                  technology answer to the same standard.
                </p>
                <div className="pt-2">
                  <TextActionLink href="/process" tone="dark">
                    See how we work together
                  </TextActionLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Services Overview (All 5 Arc Divisions) */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-20 md:py-28">
        <div className="ea-container">
          <SectionHeading
            number="02"
            eyebrow="Our divisions"
            title="Five specialist disciplines, one shared direction."
            description="Engage one division for a focused milestone, or connect several to carry your brand from positioning through launch and ongoing visibility."
            align="split"
            action={
              <TextActionLink href="/services" tone="dark">
                View services overview
              </TextActionLink>
            }
          />

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_DIVISIONS.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.04} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}

            {/* 6th Grid Slot: Integrated Package Link */}
            <Reveal delay={0.2} className="h-full">
              <div className="flex h-full flex-col justify-between bg-[#102A25] p-8 text-[#E9E7DE]">
                <div>
                  <p className="text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
                    Multi-division support
                  </p>
                  <h3 className="mt-4 font-display text-2xl font-medium leading-[1.2] tracking-[-0.02em] text-[#E9E7DE]">
                    Need more than one division working in sync?
                  </h3>
                  <p className="mt-3 text-sm leading-[1.68] text-[#E9E7DE]/78">
                    Explore our structured engagement formats or outline your
                    goals for a tailored proposal.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link
                    href="/packages"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#E9E7DE] transition-colors hover:text-[#B9D6B8]"
                  >
                    <span>Explore packages</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Selected Work */}
      <section className="ea-arc-grid bg-[#102A25] py-20 text-[#E9E7DE] md:py-28">
        <div className="ea-container">
          <SectionHeading
            number="03"
            eyebrow="Selected work"
            title="Concept studies illustrating our craft across disciplines."
            description="Every entry below is transparently labelled as an internal concept study created to show Emerald Arc's visual, UX, and engineering standards."
            tone="dark"
            align="split"
            action={
              <TextActionLink href="/work" tone="light">
                Explore all work
              </TextActionLink>
            }
          />

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
            {featuredWork.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <PortfolioCard project={project} tone="dark" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Emerald Arc */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-20 md:py-28">
        <div className="ea-container">
          <SectionHeading
            number="04"
            eyebrow="Why Emerald Arc"
            title="An editorial creative studio with engineering discipline."
            description="Our work sits between pure creative intuition and careful technical execution — designed for businesses that value substance over noise."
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
                <h3 className="mt-4 font-display text-xl font-medium leading-[1.25] tracking-[-0.02em] text-[#102A25]">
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

      {/* 7. Process Overview */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-20 md:py-28">
        <div className="ea-container">
          <SectionHeading
            number="05"
            eyebrow="Our process"
            title="Clear milestones from first brief to launch."
            description="You always know what is being decided, what comes next, and what you receive at every stage."
            align="split"
            action={
              <TextActionLink href="/process" tone="dark">
                Full process breakdown
              </TextActionLink>
            }
          />

          <div className="mt-14 divide-y divide-[#102A25]/14 border-t border-b border-[#102A25]/14">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.number}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="md:col-span-2">
                  <span className="ea-num text-sm font-medium text-[#102A25]">
                    {stage.number}
                  </span>
                  <span className="ml-3 text-xs text-[#3F4B44]">
                    {stage.durationNote}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-[#102A25]">
                    {stage.title}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-sm leading-[1.68] text-[#202923]/85">
                    {stage.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Industries & Audiences Served */}
      <section className="border-b border-[#102A25]/12 bg-[#E2DFD5] py-20 md:py-24">
        <div className="ea-container">
          <SectionHeading
            number="06"
            eyebrow="Who we work with"
            title="Built for businesses where clarity and trust carry weight."
          />

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_SERVED.map((industry) => (
              <div
                key={industry.name}
                className="border-t border-[#102A25]/16 pt-5"
              >
                <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-[#102A25]">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#202923]/82">
                  {industry.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Testimonials — renders only when real quotes are populated */}
      <TestimonialSection testimonials={TESTIMONIALS} />

      {/* 9. FAQ Section */}
      <section className="bg-[#E9E7DE] py-20 md:py-28">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="ea-num mb-4 text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                07. Common questions
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#102A25]">
                Straight answers before we start.
              </h2>
              <p className="mt-4 text-sm leading-[1.68] text-[#202923]/82">
                Have a specific question about scope, timelines, or white-label
                partnerships?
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

      {/* 10. Final Conversion Band */}
      <CtaBand />
    </>
  );
}
