import type { Metadata } from 'next';
import { PROCESS_STAGES } from '@/lib/data';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { CtaBand, PageHero } from '@/components/editorial-blocks';
import { ActionLinkButton } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'Process — Emerald Arc Creative',
  description:
    'How Emerald Arc Creative takes projects from initial discovery and strategy through design, engineering, and launch.',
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
        eyebrow="How we work"
        title="A clear five-stage process built for steady momentum."
        description="Strong outcomes come from sharp decisions made in the right order. Every engagement follows structured milestones so stakeholders know exactly what is being approved at each turn."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Process' },
        ]}
        actions={
          <ActionLinkButton href="/start-a-project" variant="primary-light" showArrow>
            Start a Project
          </ActionLinkButton>
        }
      />

      <section className="bg-[#E9E7DE] py-20 md:py-24">
        <div className="ea-container divide-y divide-[#102A25]/16">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.number}
              className="grid grid-cols-1 gap-8 py-14 first:pt-0 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <p className="ea-num text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  Stage {stage.number} · {stage.durationNote}
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium leading-[1.15] tracking-[-0.025em] text-[#102A25]">
                  {stage.title}
                </h2>
                <p className="mt-4 text-sm leading-[1.7] text-[#202923]/84">
                  {stage.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
                <div className="border-t border-[#102A25]/16 pt-4">
                  <h3 className="text-xs font-medium tracking-[0.05em] text-[#3F4B44]">
                    Key activities
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-[1.65] text-[#202923]">
                    {stage.details.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-[#102A25]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#102A25]/16 pt-4">
                  <h3 className="text-xs font-medium tracking-[0.05em] text-[#3F4B44]">
                    Tangible outputs
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm font-medium leading-[1.65] text-[#102A25]">
                    {stage.outputs.map((output) => (
                      <li key={output}>{output}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Typical pacing"
        title="Timelines flex to fit your scope and internal review speed."
        description="A focused identity sprint or UX audit runs shorter; a multi-division brand and web flagship spans several structured milestones. Every proposal confirms dates upfront."
      />
    </>
  );
}
