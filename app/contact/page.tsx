import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { getWhatsAppHref, SITE_CONFIG } from '@/lib/config';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { ContactForm } from '@/components/contact-form';
import { TextActionLink } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Emerald Arc Creative | Nigeria',
  description:
    'Contact Emerald Arc Creative about branding, websites, UI/UX, marketing or video. Based in Nigeria, working worldwide.',
  path: '/contact',
});

export default function ContactPage() {
  const whatsappHref = getWhatsAppHref(
    'Hello Emerald Arc Creative — I have a quick enquiry.'
  );
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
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
        eyebrow="Contact"
        title="Let’s talk about what you’re building"
        description="Send a short message, or use the project form if you are ready to share details."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-14 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Contact Details */}
            <aside className="space-y-7 sm:space-y-8 lg:col-span-4">
              <div className="border-t border-[#102A25]/20 pt-5 dark:border-[#E9E7DE]/18">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  Email
                </h2>
                <p className="mt-2.5">
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="break-all font-display text-lg font-medium text-[#102A25] hover:underline underline-offset-4 sm:text-xl dark:text-[#E9E7DE]"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </p>
              </div>

              <div className="border-t border-[#102A25]/20 pt-5 dark:border-[#E9E7DE]/18">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  WhatsApp
                </h2>
                {whatsappHref ? (
                  <p className="mt-2.5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102A25] hover:underline underline-offset-4 dark:text-[#B9D6B8]"
                    >
                      <span>Start a WhatsApp message</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </p>
                ) : (
                  <p className="mt-2.5 text-sm text-[#202923]/84 dark:text-[#E9E7DE]/80">
                    {SITE_CONFIG.placeholders.whatsappDisplay}
                  </p>
                )}
              </div>

              <div className="border-t border-[#102A25]/20 pt-5 dark:border-[#E9E7DE]/18">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  Location
                </h2>
                <p className="mt-2.5 text-sm text-[#202923]/84 dark:text-[#E9E7DE]/80">
                  {SITE_CONFIG.placeholders.studioLocation}
                </p>
              </div>

              <div className="border-t border-[#102A25]/20 pt-5 dark:border-[#E9E7DE]/18">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  Hours
                </h2>
                <p className="mt-2.5 text-sm text-[#202923]/84 dark:text-[#E9E7DE]/80">
                  {SITE_CONFIG.placeholders.businessHours}
                </p>
              </div>

              <div className="border-t border-[#102A25]/20 pt-5 dark:border-[#E9E7DE]/18">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  Ready to share project details?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#202923]/84 dark:text-[#E9E7DE]/80">
                  Our four-step form helps you tell us what you need, your
                  goals, budget range and timing.
                </p>
                <div className="mt-4">
                  <TextActionLink href="/start-a-project" tone="dark">
                    Start a project
                  </TextActionLink>
                </div>
              </div>
            </aside>

            {/* Contact Form */}
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-[#102A25]/20 pt-6 dark:border-[#E9E7DE]/18">
                <h2 className="mb-6 font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25] dark:text-[#E9E7DE]">
                  Send a short message
                </h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
