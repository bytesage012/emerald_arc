import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import type { ServiceDivision } from '@/lib/types';
import { SERVICE_DIVISIONS } from '@/lib/data';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from '@/lib/seo';
import {
  CtaBand,
  FaqAccordion,
  PageHero,
} from './editorial-blocks';
import { ActionLinkButton, SectionHeading } from './ui-primitives';

export function ServiceDetailView({ service }: { service: ServiceDivision }) {
  const path = `/services/${service.slug}`;
  const related = SERVICE_DIVISIONS.filter((s) => s.slug !== service.slug).slice(
    0,
    3
  );

  const schemas = [
    serviceJsonLd({
      name: `${service.division} — ${service.name}`,
      description: service.seo.description,
      path,
      serviceType: service.name,
    }),
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: service.division, path },
    ]),
    ...(service.faqs.length > 0 ? [faqJsonLd(service.faqs)] : []),
  ];

  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      ))}

      <PageHero
        eyebrow={`${service.number}. ${service.division} — ${service.name}`}
        title={service.headline}
        description={service.intro}
        tone="dark"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.division },
        ]}
        actions={
          <>
            <ActionLinkButton
              href="/start-a-project"
              variant="primary-light"
              showArrow
            >
              Start a {service.division} project
            </ActionLinkButton>
            <ActionLinkButton href="/work" variant="secondary-light">
              View concept studies
            </ActionLinkButton>
          </>
        }
      />

      {/* Visual & Commercial Outcomes */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-20 md:py-24">
        <div className="ea-container">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="mb-4 text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                What this delivers
              </p>
              <h2 className="font-display text-3xl font-medium leading-[1.15] tracking-[-0.02em] text-[#102A25]">
                Practical outcomes built around your business goals.
              </h2>
              <ul className="mt-8 space-y-4">
                {service.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 border-t border-[#102A25]/12 pt-4 text-sm leading-[1.65] text-[#202923]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#102A25]"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.image && (
              <div className="lg:col-span-7">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#102A25] lg:h-full">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-20 md:py-24">
        <div className="ea-container">
          <SectionHeading
            number="01"
            eyebrow="Capabilities"
            title={`Core deliverables within ${service.division}.`}
            description="Scope is tailored to your stage and priorities — you only commission what genuinely serves the project."
          />

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item, idx) => (
              <div
                key={item.title}
                className="border-t border-[#102A25]/20 pt-5"
              >
                <span className="ea-num text-xs text-[#3F4B44]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium tracking-[-0.02em] text-[#102A25]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-[#202923]/84">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Approach It + Ideal For */}
      <section className="border-b border-[#102A25]/12 bg-[#E2DFD5] py-20 md:py-24">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-4 text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                02. Workflow
              </p>
              <h2 className="font-display text-3xl font-medium tracking-[-0.02em] text-[#102A25]">
                How {service.division} moves from brief to handover.
              </h2>
              <div className="mt-8 divide-y divide-[#102A25]/15 border-t border-b border-[#102A25]/15">
                {service.processHighlights.map((stage) => (
                  <div key={stage.step} className="py-6">
                    <p className="ea-num text-xs font-medium text-[#3F4B44]">
                      Step {stage.step}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-medium text-[#102A25]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.68] text-[#202923]/85">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <p className="mb-4 text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                03. Best fit
              </p>
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25]">
                Who typically commissions this division.
              </h2>
              <ul className="mt-6 space-y-3 border-t border-[#102A25]/15 pt-6">
                {service.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-[1.65] text-[#202923]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 bg-[#102A25]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      {service.faqs.length > 0 && (
        <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-20">
          <div className="ea-container">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="mb-3 text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  Questions
                </p>
                <h2 className="font-display text-2xl font-medium text-[#102A25]">
                  {service.division} FAQs
                </h2>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <FaqAccordion items={service.faqs} tone="light" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Related Divisions */}
      <section className="bg-[#E9E7DE] py-20">
        <div className="ea-container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-medium text-[#102A25]">
              Explore connected Arc divisions
            </h2>
            <Link
              href="/services"
              className="ea-link-underline text-sm font-medium text-[#102A25]"
            >
              All services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group border-t border-[#102A25]/18 pt-5 transition-colors hover:border-[#102A25]"
              >
                <p className="ea-num text-xs text-[#3F4B44]">
                  {item.number}. {item.division}
                </p>
                <h3 className="mt-2 font-display text-xl font-medium text-[#102A25]">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#202923]/80">
                  {item.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={`Enquire about ${service.division}`}
        title={`Planning a ${service.name.toLowerCase()} project?`}
        description="Outline your timeline and goals in our concise brief. We will follow up with honest feedback on scope and next steps."
      />
    </>
  );
}
