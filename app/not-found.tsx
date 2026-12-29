import { ActionLinkButton } from '@/components/ui-primitives';

export default function NotFound() {
  return (
    <section className="ea-arc-grid flex min-h-[68vh] items-center bg-[#102A25] py-16 text-[#E9E7DE] md:py-24 dark:bg-[#0D221E]">
      <div className="ea-container">
        <div className="max-w-2xl">
          <p className="ea-num text-xs font-medium tracking-[0.06em] text-[#C5A46D]">
            404 — Page not found
          </p>
          <h1 className="mt-4 font-display text-[clamp(2rem,5.5vw,4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#E9E7DE]">
            This page took a different path
          </h1>
          <p className="mt-5 text-[0.95rem] leading-[1.7] text-[#E9E7DE]/80 sm:text-base">
            The link may be old or mistyped.
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <ActionLinkButton href="/" variant="primary-light" className="w-full sm:w-auto">
              Go home
            </ActionLinkButton>
            <ActionLinkButton href="/services" variant="secondary-light" className="w-full sm:w-auto">
              Explore services
            </ActionLinkButton>
            <ActionLinkButton href="/work" variant="secondary-light" className="w-full sm:w-auto">
              View work
            </ActionLinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
