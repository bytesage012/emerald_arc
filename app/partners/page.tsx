import type { Metadata } from 'next';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { PartnerForm } from '@/components/partner-form';

export const metadata: Metadata = buildMetadata({
  title: 'White-Label Design & Development Partner | Emerald Arc',
  description:
    'Add design, development and content capacity to your agency through agreed white-label partnerships.',
  path: '/partners',
});

export default function PartnersPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Partners', path: '/partners' },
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
        eyebrow="White-label partnerships"
        title="A white-label partner for extra capacity"
        description="When your pipeline is full or a client needs a skill you lack, we can work behind your brand."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Partners' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-14 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <aside className="space-y-7 sm:space-y-8 lg:col-span-4">
              <div className="border-t border-[#102A25]/20 pt-5 dark:border-[#E9E7DE]/18">
                <h2 className="font-display text-xl font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  We support
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#202923]/86 dark:text-[#E9E7DE]/80">
                  Design, websites and software, UI/UX, marketing content, video
                  and motion.
                </p>
              </div>
              <div className="border-t border-[#102A25]/20 pt-5 dark:border-[#E9E7DE]/18">
                <h2 className="font-display text-xl font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  How it works
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#202923]/86 dark:text-[#E9E7DE]/80">
                  <li>Agree the brief, confidentiality and ownership.</li>
                  <li>Decide who contacts the client.</li>
                  <li>Deliver and review through your team.</li>
                </ul>
              </div>
            </aside>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-[#102A25]/20 pt-6 dark:border-[#E9E7DE]/18">
                <h2 className="mb-6 font-display text-2xl font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  Introduce your agency
                </h2>
                <PartnerForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
