import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';
import { ActionLinkButton } from '@/components/ui-primitives';

export const metadata: Metadata = buildMetadata({
  title: 'Thank You | Emerald Arc Creative',
  description: 'Confirmation that your project details are with Emerald Arc Creative.',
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
    type === 'contact'
      ? 'Thank you. Your message has reached us.'
      : 'Your project details are with us';

  return (
    <section className="ea-arc-grid flex min-h-[68vh] items-center bg-[#102A25] py-16 text-[#E9E7DE] md:py-24 dark:bg-[#0D221E]">
      <div className="ea-container">
        <div className="max-w-2xl">
          <CheckCircle2
            className="mb-6 h-8 w-8 text-[#B9D6B8]"
            aria-hidden="true"
          />
          <h1 className="font-display text-[clamp(1.95rem,5vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#E9E7DE]">
            {heading}
          </h1>
          <p className="mt-5 text-[0.95rem] leading-[1.7] text-[#E9E7DE]/82 sm:text-base">
            We will review them and reply to the email you provided. The next
            step is usually a short discovery conversation.
          </p>
          {ref && (
            <p className="ea-num mt-6 inline-block border-t border-[#E9E7DE]/20 pt-4 text-xs text-[#B9D6B8]">
              Reference ID: {ref}
            </p>
          )}
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <ActionLinkButton
              href="/work"
              variant="primary-light"
              showArrow
              className="w-full sm:w-auto"
            >
              View our work
            </ActionLinkButton>
            <ActionLinkButton
              href="/"
              variant="secondary-light"
              className="w-full sm:w-auto"
            >
              Go home
            </ActionLinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
