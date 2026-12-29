import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { CookieSettingsButton } from '@/components/cookie-consent';

export const metadata: Metadata = buildMetadata({
  title: 'Cookie Policy | Emerald Arc Creative',
  description:
    'Details on essential cookies and consent-gated analytics used by Emerald Arc Creative.',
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
        title="Cookie policy"
        description={`Last updated: ${SITE_CONFIG.placeholders.legalUpdated}`}
        tone="light"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Cookie Policy' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-12 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="max-w-3xl space-y-8 text-[0.95rem] leading-[1.72] text-[#202923] sm:space-y-10 sm:text-base dark:text-[#E9E7DE]/84">
            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <p>
                Cookies are small files stored on your device.{' '}
                <strong className="font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  Essential
                </strong>{' '}
                cookies keep the site working.{' '}
                <strong className="font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  Analytics
                </strong>{' '}
                cookies help us understand use and load only where you consent,
                if consent is required.
              </p>
              <p className="mt-4 text-sm text-[#3F4B44] dark:text-[#E9E7DE]/72">
                [List each cookie, provider, purpose and duration.] (Currently
                stored locally:{' '}
                <code className="font-mono text-xs text-[#102A25] dark:text-[#B9D6B8]">
                  ea_cookie_consent_v1
                </code>{' '}
                to remember your cookie preference.)
              </p>
              <p className="mt-4">
                You can change your choice through{' '}
                <strong className="font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  Cookie settings
                </strong>{' '}
                or your browser.
              </p>
              <CookieSettingsButton className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center bg-[#102A25] px-6 text-sm font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36] sm:w-auto dark:bg-[#E9E7DE] dark:text-[#102A25] dark:hover:bg-[#B9D6B8]" />
            </section>

            <p className="border-t border-[#102A25]/14 pt-6 text-xs text-[#3F4B44] dark:border-[#E9E7DE]/14 dark:text-[#E9E7DE]/65">
              Have a qualified person review this policy before launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
