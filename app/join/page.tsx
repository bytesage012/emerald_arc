import type { Metadata } from 'next';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { JoinForm } from '@/components/join-form';

export const metadata: Metadata = buildMetadata({
  title: 'Freelance Design & Developer Network | Emerald Arc',
  description:
    'Designers, developers, marketers, writers and video creators can apply to join Emerald Arc’s project network.',
  path: '/join',
});

export default function JoinPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Join our network', path: '/join' },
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
        eyebrow="Join our network"
        title="Build good work with us"
        description="We collaborate with specialists on a project basis. Applying does not guarantee work, but it helps us find you when a suitable project arrives."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Join our network' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-14 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <aside className="space-y-6 lg:col-span-4">
              <div className="border-t border-[#102A25]/20 pt-5 dark:border-[#E9E7DE]/18">
                <h2 className="font-display text-xl font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  Disciplines we regularly work with
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#202923]/86 dark:text-[#E9E7DE]/80">
                  <li>Brand &amp; typographic designers</li>
                  <li>UI/UX &amp; design systems specialists</li>
                  <li>Next.js, React &amp; TypeScript engineers</li>
                  <li>Editorial copywriters &amp; brand strategists</li>
                  <li>Motion designers &amp; video editors</li>
                </ul>
              </div>
              <p className="border-t border-[#102A25]/14 pt-5 text-xs leading-relaxed text-[#3F4B44] dark:border-[#E9E7DE]/14 dark:text-[#E9E7DE]/70">
                We review every link personally. We reach out as soon as a
                relevant project window matches your craft and availability.
              </p>
            </aside>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-[#102A25]/20 pt-6 dark:border-[#E9E7DE]/18">
                <h2 className="mb-6 font-display text-2xl font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  Share your portfolio
                </h2>
                <JoinForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
