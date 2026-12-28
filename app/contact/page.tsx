import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { getWhatsAppHref, SITE_CONFIG } from '@/lib/config';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { ContactForm } from '@/components/contact-form';
import { TextActionLink } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'Contact — Emerald Arc Creative',
  description:
    'Get in touch with Emerald Arc Creative for general enquiries, collaborations, or speaking invitations.',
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
        title="Start a direct conversation."
        description="Have a general question, partnership idea, or early thought you want to discuss before completing a full project brief? Send us a note below."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-20 md:py-24">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            {/* Contact Details */}
            <aside className="space-y-10 lg:col-span-4">
              <div className="border-t border-[#102A25]/20 pt-6">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  Direct email
                </h2>
                <p className="mt-3">
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="font-display text-xl font-medium text-[#102A25] hover:underline underline-offset-4"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </p>
              </div>

              <div className="border-t border-[#102A25]/20 pt-6">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  WhatsApp
                </h2>
                {whatsappHref ? (
                  <p className="mt-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102A25] hover:underline underline-offset-4"
                    >
                      <span>Start a WhatsApp message</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </p>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-[#3F4B44]">
                    Direct WhatsApp link will appear once the studio business
                    number is configured. Please use email or the form for now.
                  </p>
                )}
              </div>

              <div className="border-t border-[#102A25]/20 pt-6">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  Studio details
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#202923]/84">
                  {SITE_CONFIG.placeholders.studioLocation}
                </p>
              </div>

              <div className="border-t border-[#102A25]/20 pt-6">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  Have a scoped project?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#202923]/84">
                  Our four-step brief captures service divisions, timing, and
                  indicative budget so we can respond more specifically.
                </p>
                <div className="mt-4">
                  <TextActionLink href="/start-a-project" tone="dark">
                    Complete project brief
                  </TextActionLink>
                </div>
              </div>
            </aside>

            {/* Contact Form */}
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-[#102A25]/20 pt-6">
                <h2 className="mb-6 font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25]">
                  Send a message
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
