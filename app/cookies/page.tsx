import type { Metadata } from 'next';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { CookieSettingsButton } from '@/components/cookie-consent';

export const metadata: Metadata = buildMetadata({
  title: 'Cookie Policy — Emerald Arc Creative',
  description:
    'Details on essential browser storage and consent-gated analytics used by Emerald Arc Creative.',
  path: '/cookies',
});

export default function CookiesPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Cookie Policy', path: '/cookies' },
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
        eyebrow="Legal"
        title="Cookie Policy"
        description="We keep browser storage minimal. Non-essential analytics do not load unless you choose to accept them."
        tone="light"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Cookie Policy' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-16 md:py-24">
        <div className="ea-container">
          <div className="max-w-3xl space-y-10 text-base leading-[1.72] text-[#202923]">
            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                Essential storage
              </h2>
              <p className="mt-3">
                We store a single local preference key (
                <code className="font-mono text-sm">ea_cookie_consent_v1</code>)
                so the site remembers whether you accepted, rejected, or
                customised non-essential categories.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                Optional analytics
              </h2>
              <p className="mt-3">
                When configured via environment settings, privacy-respecting
                analytics only load after you opt in to the Analytics category.
                You may update or withdraw your choice at any time below.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                Update your choice
              </h2>
              <p className="mt-3 text-sm text-[#3F4B44]">
                Open the preference panel to review or change your current
                settings.
              </p>
              <CookieSettingsButton className="mt-5 inline-flex min-h-[44px] items-center bg-[#102A25] px-6 text-sm font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36]" />
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
