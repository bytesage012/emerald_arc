import type { Metadata } from 'next';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { PartnerForm } from '@/components/partner-form';

export const metadata: Metadata = buildMetadata({
  title: 'White-Label Partnerships — Emerald Arc Creative',
  description:
    'Dependable white-label design, engineering, marketing, and motion delivery for agencies and independent creative directors.',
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
        eyebrow="Agency partnerships"
        title="White-label execution built to protect your client relationships."
        description="We partner discreetly with creative agencies, consultancies, and independent directors who need reliable design, Next.js engineering, UI/UX, or motion capacity without adding full-time overhead."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Partners' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-20 md:py-24">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <aside className="space-y-8 lg:col-span-4">
              <div className="border-t border-[#102A25]/20 pt-5">
                <h2 className="font-display text-xl font-medium text-[#102A25]">
                  How we collaborate
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#202923]/86">
                  <li>Strict NDA readiness and discreet communication.</li>
                  <li>Clean codebases, Figma libraries, and documentation handed over cleanly.</li>
                  <li>Realistic milestones scoped before you commit client dates.</li>
                  <li>Available for single overflow projects or ongoing retainers.</li>
                </ul>
              </div>
              <div className="border-t border-[#102A25]/20 pt-5">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  Partner fit
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#202923]/84">
                  Best suited to brand studios, PR teams, product consultancies,
                  and digital agencies needing consistent specialist delivery.
                </p>
              </div>
            </aside>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="border-t border-[#102A25]/20 pt-6">
                <h2 className="mb-6 font-display text-2xl font-medium text-[#102A25]">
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
