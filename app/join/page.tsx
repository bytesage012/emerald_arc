import type { Metadata } from 'next';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { JoinForm } from '@/components/join-form';

export const metadata: Metadata = buildMetadata({
  title: 'Join Our Freelancer Network — Emerald Arc Creative',
  description:
    'Share your portfolio with Emerald Arc Creative to collaborate on design, UI/UX, engineering, copywriting, marketing, and motion projects.',
  path: '/join',
});

export default function JoinPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Join Us', path: '/join' },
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
        eyebrow="Collaborate with us"
        title="Independent specialists who care deeply about the details."
        description="We maintain a focused roster of designers, engineers, strategists, writers, and motion practitioners for specialist project collaboration."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Join Us' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-20 md:py-24">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <aside className="space-y-6 lg:col-span-4">
              <div className="border-t border-[#102A25]/20 pt-5">
                <h2 className="font-display text-xl font-medium text-[#102A25]">
                  Disciplines we regularly work with
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#202923]/86">
                  <li>Brand &amp; typographic designers</li>
                  <li>UI/UX &amp; design systems specialists</li>
                  <li>Next.js, React &amp; TypeScript engineers</li>
                  <li>Editorial copywriters &amp; brand strategists</li>
                  <li>Motion designers &amp; video editors</li>
                </ul>
              </div>
              <p className="border-t border-[#102A25]/14 pt-5 text-xs leading-relaxed text-[#3F4B44]">
                We review every link personally. We reach out as soon as a
                relevant project window matches your craft and availability.
              </p>
            </aside>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-[#102A25]/20 pt-6">
                <h2 className="mb-6 font-display text-2xl font-medium text-[#102A25]">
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
