import { ActionLinkButton } from '@/components/ui-primitives';

export default function NotFound() {
  return (
    <section className="ea-arc-grid flex min-h-[68vh] items-center bg-[#102A25] py-24 text-[#E9E7DE]">
      <div className="ea-container">
        <div className="max-w-2xl">
          <p className="ea-num text-xs font-medium tracking-[0.06em] text-[#C5A46D]">
            404 — Page not found
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#E9E7DE]">
            This page has moved or does not exist.
          </h1>
          <p className="mt-5 text-base leading-[1.7] text-[#E9E7DE]/80">
            Let&rsquo;s get you back to Emerald Arc&rsquo;s services, selected
            concept studies, or project brief.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <ActionLinkButton href="/" variant="primary-light">
              Return home
            </ActionLinkButton>
            <ActionLinkButton href="/services" variant="secondary-light">
              Explore services
            </ActionLinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
