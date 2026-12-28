import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { PACKAGES } from '@/lib/data';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { CtaBand, PageHero } from '@/components/editorial-blocks';
import { ActionLinkButton } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'Packages & Engagement Models — Emerald Arc Creative',
  description:
    'Explore structured ways to engage Emerald Arc Creative — from focused foundation sprints to flagship digital builds and ongoing studio retainers.',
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
        eyebrow="Engagement formats"
        title="Structured starting points, tailored to your real scope."
        description="Every business arrives at a different stage. These three frameworks show how our Arc divisions typically combine — final investment is always quoted transparently after reviewing your brief."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Packages' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-20 md:py-24">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {PACKAGES.map((pkg, idx) => {
              const isHighlighted = idx === 1;
              return (
                <article
                  key={pkg.number}
                  className={
                    isHighlighted
                      ? 'flex flex-col justify-between bg-[#102A25] p-8 text-[#E9E7DE]'
                      : 'flex flex-col justify-between border-t border-[#102A25]/25 pt-7 pb-4'
                  }
                >
                  <div>
                    <p
                      className={`ea-num text-xs font-medium tracking-[0.06em] ${
                        isHighlighted ? 'text-[#B9D6B8]' : 'text-[#3F4B44]'
                      }`}
                    >
                      {pkg.number}. {pkg.divisionsIncluded.join(' · ')}
                    </p>
                    <h2
                      className={`mt-4 font-display text-3xl font-medium tracking-[-0.025em] ${
                        isHighlighted ? 'text-[#E9E7DE]' : 'text-[#102A25]'
                      }`}
                    >
                      {pkg.name}
                    </h2>
                    <p
                      className={`mt-2 text-xs ${
                        isHighlighted ? 'text-[#E9E7DE]/70' : 'text-[#3F4B44]'
                      }`}
                    >
                      {pkg.audience}
                    </p>
                    <p
                      className={`mt-5 text-sm leading-[1.68] ${
                        isHighlighted ? 'text-[#E9E7DE]/84' : 'text-[#202923]/86'
                      }`}
                    >
                      {pkg.summary}
                    </p>

                    <ul
                      className={`mt-7 space-y-3 border-t pt-6 text-sm ${
                        isHighlighted
                          ? 'border-[#E9E7DE]/16 text-[#E9E7DE]/90'
                          : 'border-[#102A25]/14 text-[#202923]'
                      }`}
                    >
                      {pkg.scope.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isHighlighted ? 'text-[#C5A46D]' : 'text-[#102A25]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9 pt-6">
                    <p
                      className={`mb-5 text-xs ${
                        isHighlighted ? 'text-[#E9E7DE]/68' : 'text-[#3F4B44]'
                      }`}
                    >
                      {pkg.engagementFormat}
                    </p>
                    <ActionLinkButton
                      href={pkg.ctaHref}
                      variant={isHighlighted ? 'primary-light' : 'primary-dark'}
                      showArrow
                      className="w-full"
                    >
                      {pkg.ctaLabel}
                    </ActionLinkButton>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Custom scoping"
        title="Need a combination outside these three frameworks?"
        description="Most projects blend deliverables from across divisions. Tell us what matters most and we will draft a tailored scope."
      />
    </>
  );
}
