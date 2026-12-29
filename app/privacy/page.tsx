import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy | Emerald Arc Creative',
  description:
    'How Emerald Arc Creative collects, uses, shares, retains, and protects personal data.',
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
        title="Privacy policy"
        description={`Last updated: ${SITE_CONFIG.placeholders.legalUpdated}`}
        tone="light"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-12 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="max-w-3xl space-y-8 text-[0.95rem] leading-[1.72] text-[#202923] sm:space-y-10 sm:text-base dark:text-[#E9E7DE]/84">
            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <h2 className="font-display text-xl font-medium text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                Who we are
              </h2>
              <p className="mt-3 break-words">
                {SITE_CONFIG.placeholders.companyRegistration},{' '}
                {SITE_CONFIG.placeholders.privacyEmail}.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <h2 className="font-display text-xl font-medium text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                What we collect
              </h2>
              <p className="mt-3">
                Details you send through forms, email or WhatsApp, including
                name, contact details, business information and project details;
                job or network applications; and technical data such as device,
                browser and pages visited.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <h2 className="font-display text-xl font-medium text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                Why and on what basis
              </h2>
              <p className="mt-3">
                To answer enquiries and prepare proposals at your request;
                deliver contracts; consider applications; improve and secure the
                site under legitimate interests; send marketing or use
                non-essential cookies with consent; and meet legal duties.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <h2 className="font-display text-xl font-medium text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                Who receives it
              </h2>
              <p className="mt-3">
                Service providers such as{' '}
                {SITE_CONFIG.placeholders.serviceProviders} and collaborators
                bound by confidentiality. Some may process data outside your
                country, with safeguards required by law. We do not sell
                personal data.
              </p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <h2 className="font-display text-xl font-medium text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                How long we keep it
              </h2>
              <p className="mt-3">{SITE_CONFIG.placeholders.dataRetention}.</p>
            </section>

            <section className="border-t border-[#102A25]/14 pt-6 dark:border-[#E9E7DE]/14">
              <h2 className="font-display text-xl font-medium text-[#102A25] sm:text-2xl dark:text-[#E9E7DE]">
                Your rights
              </h2>
              <p className="mt-3">
                Depending on where you live (including under Nigeria&rsquo;s Data
                Protection Act 2023 and the UK GDPR), you may request access,
                correction, deletion, restriction, objection or a copy of your
                data, and withdraw consent. Contact{' '}
                {SITE_CONFIG.placeholders.privacyEmail}. You may also complain
                to your data protection authority, such as the Nigeria Data
                Protection Commission.
              </p>
            </section>

            <p className="border-t border-[#102A25]/14 pt-6 text-xs text-[#3F4B44] dark:border-[#E9E7DE]/14 dark:text-[#E9E7DE]/65">
              Have a qualified person review this policy and replace all
              bracketed placeholders before launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
