import type { Metadata } from 'next';
import { Suspense } from 'react';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { ProjectEnquiryForm } from '@/components/project-enquiry-form';

export const metadata: Metadata = buildMetadata({
  title: 'Start a Project | Emerald Arc Creative',
  description:
    'Tell us about your brand, website, product, marketing or video project and request a proposal.',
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
        eyebrow="Start a project"
        title="Tell us about your project"
        description="Four short steps. A rough idea is enough."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Start a project' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-12 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <Suspense fallback={null}>
                <ProjectEnquiryForm />
              </Suspense>
            </div>

            <aside className="space-y-7 sm:space-y-8 lg:col-span-3 lg:col-start-10">
              <div className="border-t border-[#102A25]/20 pt-5 dark:border-[#E9E7DE]/18">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  What happens next
                </h2>
                <ol className="mt-4 space-y-4 text-sm leading-relaxed text-[#202923]/86 dark:text-[#E9E7DE]/80">
                  <li>
                    <span className="ea-num font-medium text-[#102A25] dark:text-[#C5A46D]">01.</span>{' '}
                    We review your brief carefully against studio availability.
                  </li>
                  <li>
                    <span className="ea-num font-medium text-[#102A25] dark:text-[#C5A46D]">02.</span>{' '}
                    If it looks like a mutual fit, we propose a short discovery call.
                  </li>
                  <li>
                    <span className="ea-num font-medium text-[#102A25] dark:text-[#C5A46D]">03.</span>{' '}
                    You receive a transparent written scope and milestone plan.
                  </li>
                </ol>
              </div>
              <div className="border-t border-[#102A25]/20 pt-5 dark:border-[#E9E7DE]/18">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  Privacy assurance
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-[#3F4B44] dark:text-[#E9E7DE]/72">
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
