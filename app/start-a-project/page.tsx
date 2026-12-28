import type { Metadata } from 'next';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { ProjectEnquiryForm } from '@/components/project-enquiry-form';

export const metadata: Metadata = buildMetadata({
  title: 'Start a Project — Emerald Arc Creative',
  description:
    'Share your project brief in four concise steps across brand identity, web development, UI/UX design, marketing, and motion.',
  path: '/start-a-project',
});

export default function StartAProjectPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Start a Project', path: '/start-a-project' },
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
        eyebrow="Project enquiry"
        title="Tell us what you are building."
        description="Complete four concise steps covering your goals, organisation, indicative budget, and preferred start window. Your answers stay preserved as you move between steps."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Start a Project' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-16 md:py-24">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ProjectEnquiryForm />
            </div>

            <aside className="space-y-8 lg:col-span-3 lg:col-start-10">
              <div className="border-t border-[#102A25]/20 pt-5">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  What happens next
                </h2>
                <ol className="mt-4 space-y-4 text-sm leading-relaxed text-[#202923]/86">
                  <li>
                    <span className="ea-num font-medium text-[#102A25]">01.</span>{' '}
                    We review your brief carefully against studio availability.
                  </li>
                  <li>
                    <span className="ea-num font-medium text-[#102A25]">02.</span>{' '}
                    If it looks like a mutual fit, we propose a short discovery call.
                  </li>
                  <li>
                    <span className="ea-num font-medium text-[#102A25]">03.</span>{' '}
                    You receive a transparent written scope and milestone plan.
                  </li>
                </ol>
              </div>
              <div className="border-t border-[#102A25]/20 pt-5">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  Privacy assurance
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-[#3F4B44]">
                  Information shared here is used strictly to evaluate and
                  respond to your enquiry. We never sell or share prospect
                  details with third-party brokers.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
