import type { Metadata } from 'next';
import { PROCESS_STAGES } from '@/lib/data';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { CtaBand, PageHero } from '@/components/editorial-blocks';
import { ActionLinkButton } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'Our Design and Development Process | Emerald Arc',
  description:
    'See how Emerald Arc takes a project from discovery to delivery with clear scope, feedback and quality checks.',
  path: '/process',
});

export default function ProcessPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Process', path: '/process' },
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
        eyebrow="Process"
        title="Clear from brief to delivery"
        description="Good work needs a clear path. Here is what happens and what we need from you."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Process' },
        ]}
        actions={
          <ActionLinkButton href="/start-a-project" variant="primary-light" showArrow>
            Start with discovery
          </ActionLinkButton>
        }
      />

      <section className="border-b border-[#102A25]/12 bg-[#E9E7DE] py-14 md:py-24 dark:border-[#E9E7DE]/12 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="hidden grid-cols-12 gap-8 border-b border-[#102A25]/25 pb-4 text-xs font-medium tracking-[0.06em] text-[#3F4B44] md:grid dark:border-[#E9E7DE]/20 dark:text-[#B9D6B8]/85">
            <div className="col-span-4">Stage</div>
            <div className="col-span-4">What we do</div>
            <div className="col-span-4">What you do</div>
          </div>

          <div className="divide-y divide-[#102A25]/14 border-b border-[#102A25]/14 dark:divide-[#E9E7DE]/14 dark:border-[#E9E7DE]/14">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.number}
                className="grid grid-cols-1 gap-3.5 py-5 sm:gap-4 sm:py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="md:col-span-4">
                  <p className="font-display text-xl font-medium tracking-[-0.015em] text-[#102A25] dark:text-[#E9E7DE]">
                    <span className="ea-num mr-3 text-xs font-medium text-[#3F4B44] dark:text-[#C5A46D]">
                      {stage.number}
                    </span>
                    {stage.title}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <p className="mb-1 text-[11px] font-medium text-[#3F4B44] md:hidden dark:text-[#B9D6B8]/80">
                    What we do
                  </p>
                  <p className="text-sm leading-[1.65] text-[#202923] dark:text-[#E9E7DE]/82">
                    {stage.whatWeDo}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <p className="mb-1 text-[11px] font-medium text-[#3F4B44] md:hidden dark:text-[#B9D6B8]/80">
                    What you do
                  </p>
                  <p className="text-sm leading-[1.65] text-[#102A25] dark:text-[#E9E7DE]">
                    {stage.whatYouDo}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 border-t border-[#102A25]/18 pt-7 md:mt-14 md:grid-cols-3 md:gap-8 md:pt-8 dark:border-[#E9E7DE]/16">
            <div>
              <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                Deposits
              </h2>
              <p className="mt-2.5 text-sm leading-[1.68] text-[#202923]/86 dark:text-[#E9E7DE]/80">
                Project work begins once the proposal is approved in writing and
                the agreed deposit is settled.
              </p>
            </div>
            <div>
              <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                Revisions
              </h2>
              <p className="mt-2.5 text-sm leading-[1.68] text-[#202923]/86 dark:text-[#E9E7DE]/80">
                The number of revision rounds included is stated clearly in your
                written proposal before work starts.
              </p>
            </div>
            <div>
              <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                Scope changes
              </h2>
              <p className="mt-2.5 text-sm leading-[1.68] text-[#202923]/86 dark:text-[#E9E7DE]/80">
                Changes outside the agreed scope are priced and approved before
                we start them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand primaryLabel="Start with discovery" />
    </>
  );
}
