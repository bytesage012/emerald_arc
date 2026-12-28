import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { ActionLinkButton } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'Thank You — Emerald Arc Creative',
  description: 'Confirmation that your enquiry has been received by Emerald Arc Creative.',
  path: '/thank-you',
  noIndex: true,
});

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; type?: string }>;
}) {
  const { ref, type } = await searchParams;
  const heading =
    type === 'project'
      ? 'Your project brief has been received.'
      : 'Thank you for getting in touch.';

  return (
    <section className="ea-arc-grid flex min-h-[68vh] items-center bg-[#102A25] py-20 text-[#E9E7DE]">
      <div className="ea-container">
        <div className="max-w-2xl">
          <CheckCircle2
            className="mb-6 h-8 w-8 text-[#B9D6B8]"
            aria-hidden="true"
          />
          <h1 className="font-display text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#E9E7DE]">
            {heading}
          </h1>
          <p className="mt-5 text-base leading-[1.7] text-[#E9E7DE]/82">
            We review every enquiry carefully and will follow up using the
            contact details you provided with clear thoughts on next steps.
          </p>
          {ref && (
            <p className="ea-num mt-6 inline-block border-t border-[#E9E7DE]/20 pt-4 text-xs text-[#B9D6B8]">
              Reference ID: {ref}
            </p>
          )}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ActionLinkButton href="/" variant="primary-light">
              Return home
            </ActionLinkButton>
            <ActionLinkButton href="/work" variant="secondary-light">
              Explore concept studies
            </ActionLinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
