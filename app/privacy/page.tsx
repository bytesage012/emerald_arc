import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy — Emerald Arc Creative',
  description:
    'How Emerald Arc Creative collects, uses, stores, and protects personal information shared through this website.',
  path: '/privacy',
});

export default function PrivacyPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy' },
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
        title="Privacy Policy"
        description="Placeholder framework — confirm legal entity registration details, governing jurisdiction, and data retention timelines with qualified counsel prior to commercial launch."
        tone="light"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-16 md:py-24">
        <div className="ea-container">
          <div className="max-w-3xl space-y-10 text-base leading-[1.72] text-[#202923]">
            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                1. Data controller
              </h2>
              <p className="mt-3">
                This website is operated by {SITE_CONFIG.name}. Registered
                entity details: {SITE_CONFIG.placeholders.companyRegistration}.
                Privacy enquiries may be directed to{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="underline underline-offset-4"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
                .
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                2. Information we collect
              </h2>
              <p className="mt-3">
                When you voluntarily submit a contact message, project brief,
                partnership enquiry, freelancer application, or launch
                notification request, we collect only the fields shown in that
                form — such as your name, email address, organisation, and
                project summary.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                3. How information is used
              </h2>
              <p className="mt-3">
                We process submitted details solely to review and respond to
                your enquiry, evaluate potential collaborations, or notify you
                about the future launch you opted into. We do not sell personal
                information to third parties.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                4. Cookies &amp; analytics
              </h2>
              <p className="mt-3">
                Non-essential analytics remain disabled unless you actively opt
                in through the cookie preference interface. Essential browser
                storage records only your consent preference.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#102A25]">
                5. Your rights
              </h2>
              <p className="mt-3">
                Depending on your jurisdiction, you may request access to,
                correction of, or deletion of personal data held about you by
                emailing {SITE_CONFIG.contactEmail}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
