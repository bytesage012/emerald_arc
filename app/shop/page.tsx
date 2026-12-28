import type { Metadata } from 'next';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { ShopNotifyForm } from '@/components/shop-notify-form';

export const metadata: Metadata = buildMetadata({
  title: 'Digital Shop (Coming Soon) — Emerald Arc Creative',
  description:
    'Future home for Emerald Arc Creative digital products, templates, and design systems. Currently in preparation.',
  path: '/shop',
  noIndex: true,
});

export default function ShopPage() {
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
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
        eyebrow="Phase 3 — Coming soon"
        title="The Emerald Arc Shop is in preparation."
        description="We are developing a future catalogue of studio-built digital tools, templates, and practical guides. Products, pricing, and checkout will be announced here only once finalised."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Shop' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-20 md:py-24">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  Planned release areas
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-[#102A25]">
                  No mock listings. No premature checkout.
                </h2>
                <p className="mt-4 text-base leading-[1.7] text-[#202923]/86">
                  When our first digital releases are ready for commercial
                  distribution, they will appear below with verified licensing,
                  documentation, and clear pricing.
                </p>
              </div>

              <div className="divide-y divide-[#102A25]/14 border-t border-b border-[#102A25]/14">
                {[
                  {
                    number: '01',
                    title: 'Brand & editorial guidelines templates',
                    status: 'In preparation',
                  },
                  {
                    number: '02',
                    title: 'UI/UX component & Figma layout kits',
                    status: 'Planned',
                  },
                  {
                    number: '03',
                    title: 'Discovery, briefing & launch checklists',
                    status: 'Planned',
                  },
                ].map((area) => (
                  <div
                    key={area.number}
                    className="flex flex-wrap items-baseline justify-between gap-4 py-5"
                  >
                    <p className="font-display text-lg font-medium text-[#102A25]">
                      <span className="ea-num mr-3 text-xs text-[#3F4B44]">
                        {area.number}
                      </span>
                      {area.title}
                    </p>
                    <span className="text-xs text-[#3F4B44]">{area.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div className="border-t border-[#102A25]/22 pt-6">
                <h2 className="font-display text-2xl font-medium text-[#102A25]">
                  Request a launch notification
                </h2>
                <p className="mt-2 mb-6 text-sm leading-relaxed text-[#3F4B44]">
                  Leave your email to receive a single notice when the first
                  edition goes live.
                </p>
                <ShopNotifyForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
