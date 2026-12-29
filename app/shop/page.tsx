import type { Metadata } from 'next';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { PageHero } from '@/components/editorial-blocks';
import { ShopNotifyForm } from '@/components/shop-notify-form';

export const metadata: Metadata = buildMetadata({
  title: 'Design Templates and Digital Assets | Emerald Arc',
  description:
    'Website templates, UI kits and design assets are being prepared by Emerald Arc Creative.',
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
        eyebrow="Coming soon"
        title="Tools to help you build faster"
        description="Website templates, UI kits and design assets are being prepared."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Shop' },
        ]}
      />

      <section className="bg-[#E9E7DE] py-14 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-7 sm:space-y-8 lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  Planned release areas
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.6rem,3vw,2rem)] font-medium tracking-[-0.025em] text-[#102A25] dark:text-[#E9E7DE]">
                  No mock listings. No premature checkout.
                </h2>
                <p className="mt-4 text-sm leading-[1.7] text-[#202923]/86 sm:text-base dark:text-[#E9E7DE]/80">
                  When our first digital releases are ready for commercial
                  distribution, they will appear below with verified licensing,
                  documentation, and clear pricing.
                </p>
              </div>

              <div className="divide-y divide-[#102A25]/14 border-t border-b border-[#102A25]/14 dark:divide-[#E9E7DE]/14 dark:border-[#E9E7DE]/14">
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
                    className="flex flex-col gap-1.5 py-4 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-4 sm:py-5"
                  >
                    <p className="font-display text-base font-medium text-[#102A25] sm:text-lg dark:text-[#E9E7DE]">
                      <span className="ea-num mr-3 text-xs text-[#3F4B44] dark:text-[#C5A46D]">
                        {area.number}
                      </span>
                      {area.title}
                    </p>
                    <span className="text-xs text-[#3F4B44] dark:text-[#B9D6B8]/78">
                      {area.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div className="border-t border-[#102A25]/22 pt-6 dark:border-[#E9E7DE]/18">
                <h2 className="font-display text-2xl font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  Request a launch notification
                </h2>
                <p className="mt-2 mb-6 text-sm leading-relaxed text-[#3F4B44] dark:text-[#E9E7DE]/74">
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
