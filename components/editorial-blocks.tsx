'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import type {
  FaqItem,
  PortfolioProject,
  ServiceDivision,
  TestimonialItem,
} from '@/lib/types';
import { cn } from '@/lib/utils';
import { ActionLinkButton } from './ui-primitives';
import { ArcGeometryAccent } from './motion-primitives';

export function Breadcrumbs({
  items,
  tone = 'light',
}: {
  items: { label: string; href?: string }[];
  tone?: 'light' | 'dark';
}) {
  const isDark = tone === 'dark';
  return (
    <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
      <ol
        className={cn(
          'flex flex-wrap items-center gap-1.5 text-xs',
          isDark
            ? 'text-[#E9E7DE]/72'
            : 'text-[#3F4B44] dark:text-[#E9E7DE]/72'
        )}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={cn(
                    'transition-colors',
                    isDark
                      ? 'hover:text-[#E9E7DE]'
                      : 'hover:text-[#102A25] dark:hover:text-[#E9E7DE]'
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn(
                    'font-medium',
                    isDark
                      ? 'text-[#E9E7DE]'
                      : 'text-[#102A25] dark:text-[#E9E7DE]'
                  )}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight
                  className="h-3.5 w-3.5 opacity-55"
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  tone = 'dark',
  breadcrumbs,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  tone?: 'dark' | 'light';
  breadcrumbs?: { label: string; href?: string }[];
  actions?: React.ReactNode;
}) {
  const isDark = tone === 'dark';

  return (
    <section
      className={cn(
        'relative overflow-hidden border-b py-12 sm:py-16 md:py-24',
        isDark
          ? 'ea-arc-grid border-[#E9E7DE]/12 bg-[#102A25] text-[#E9E7DE] dark:bg-[#0D221E]'
          : 'ea-arc-grid-light border-[#102A25]/12 bg-[#E9E7DE] text-[#102A25] dark:border-[#E9E7DE]/12 dark:bg-[#091916] dark:text-[#E9E7DE]'
      )}
    >
      <ArcGeometryAccent
        tone={tone}
        className="absolute inset-y-0 right-0 hidden w-1/2 lg:block"
      />
      <div className="ea-container relative z-10">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} tone={tone} />}
        <div className="max-w-3xl">
          <p
            className={cn(
              'mb-3 text-xs font-medium tracking-[0.06em] sm:mb-4',
              isDark
                ? 'text-[#B9D6B8]'
                : 'text-[#3F4B44] dark:text-[#B9D6B8]/85'
            )}
          >
            {eyebrow}
          </p>
          <h1
            className={cn(
              'font-display text-[clamp(1.85rem,5.2vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.03em]',
              isDark ? 'text-[#E9E7DE]' : 'text-[#102A25] dark:text-[#E9E7DE]'
            )}
          >
            {title}
          </h1>
          <p
            className={cn(
              'mt-5 max-w-2xl text-[15px] leading-[1.68] sm:mt-6 sm:text-base md:text-lg',
              isDark
                ? 'text-[#E9E7DE]/82'
                : 'text-[#202923]/85 dark:text-[#E9E7DE]/82'
            )}
          >
            {description}
          </p>
          {actions && (
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function ServiceCard({ service }: { service: ServiceDivision }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col justify-between border-t border-[#102A25]/18 pt-6 pb-8 transition-colors hover:border-[#102A25] dark:border-[#E9E7DE]/16 dark:hover:border-[#C5A46D]"
    >
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="ea-num text-xs font-medium tracking-[0.04em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
            {service.number}. {service.division}
          </span>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-[#102A25]/55 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#102A25] dark:text-[#E9E7DE]/55 dark:group-hover:text-[#B9D6B8]"
            aria-hidden="true"
          />
        </div>
        <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25] dark:text-[#E9E7DE]">
          {service.name}
        </h3>
        <p className="mt-3 text-sm leading-[1.68] text-[#202923]/85 dark:text-[#E9E7DE]/78">
          {service.shortDescription}
        </p>
      </div>
      <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#102A25] dark:text-[#B9D6B8]">
        <span>Explore {service.division}</span>
      </div>
    </Link>
  );
}

export function PortfolioCard({
  project,
  tone = 'light',
}: {
  project: PortfolioProject;
  tone?: 'light' | 'dark';
}) {
  const isDark = tone === 'dark';

  return (
    <article className="group flex h-full flex-col">
      <Link href={`/work/${project.slug}`} className="flex h-full flex-col">
        <div
          className={cn(
            'relative aspect-[4/3] w-full overflow-hidden',
            isDark
              ? 'bg-[#14332D]'
              : 'bg-[#102A25] dark:bg-[#122D28]'
          )}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 580px"
              referrerPolicy="no-referrer"
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-[#102A25] p-6 text-[#E9E7DE] sm:p-8">
              <div className="flex items-start justify-between">
                <span className="ea-num text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
                  {project.number} / {project.division}
                </span>
                <span
                  aria-hidden="true"
                  className="h-10 w-10 rounded-bl-full border-b border-l border-[#C5A46D]/60 sm:h-12 sm:w-12"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-medium leading-[1.1] tracking-[-0.03em] text-[#E9E7DE] sm:text-3xl">
                  {project.title}
                </p>
                <p className="mt-3 text-xs text-[#E9E7DE]/70">
                  Editorial typography &amp; grid study
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-1 flex-col sm:mt-5">
          <div
            className={cn(
              'ea-num flex flex-wrap items-center gap-x-2 gap-y-1 text-xs',
              isDark
                ? 'text-[#B9D6B8]'
                : 'text-[#3F4B44] dark:text-[#B9D6B8]/85'
            )}
          >
            <span>{project.division}</span>
            <span aria-hidden="true">·</span>
            <span>{project.label}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <h3
            className={cn(
              'mt-2 font-display text-xl font-medium leading-[1.2] tracking-[-0.02em] transition-colors sm:mt-2.5 sm:text-2xl',
              isDark
                ? 'text-[#E9E7DE] group-hover:text-[#B9D6B8]'
                : 'text-[#102A25] group-hover:text-[#202923] dark:text-[#E9E7DE] dark:group-hover:text-[#B9D6B8]'
            )}
          >
            {project.title}
          </h3>

          <p
            className={cn(
              'mt-2 line-clamp-2 text-sm leading-[1.65] sm:mt-2.5',
              isDark
                ? 'text-[#E9E7DE]/78'
                : 'text-[#202923]/82 dark:text-[#E9E7DE]/76'
            )}
          >
            {project.summary}
          </p>

          <div
            className={cn(
              'mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-medium',
              isDark
                ? 'text-[#E9E7DE]'
                : 'text-[#102A25] dark:text-[#E9E7DE]'
            )}
          >
            <span>View case study</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </Link>
    </article>
  );
}

export function FaqAccordion({
  items,
  tone = 'light',
}: {
  items: FaqItem[];
  tone?: 'light' | 'dark';
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isDark = tone === 'dark';

  return (
    <div
      className={cn(
        'divide-y border-t border-b',
        isDark
          ? 'divide-[#E9E7DE]/14 border-[#E9E7DE]/14'
          : 'divide-[#102A25]/14 border-[#102A25]/14 dark:divide-[#E9E7DE]/14 dark:border-[#E9E7DE]/14'
      )}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-trigger-${idx}`;

        return (
          <div key={item.question}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors sm:min-h-[60px] sm:gap-6 sm:py-5"
            >
              <span
                className={cn(
                  'font-display text-base font-medium leading-[1.35] tracking-[-0.015em] sm:text-lg md:text-xl',
                  isDark
                    ? 'text-[#E9E7DE]'
                    : 'text-[#102A25] dark:text-[#E9E7DE]'
                )}
              >
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  'h-5 w-5 shrink-0 transition-transform duration-200',
                  isDark
                    ? 'text-[#C5A46D]'
                    : 'text-[#102A25] dark:text-[#C5A46D]',
                  isOpen && 'rotate-180'
                )}
                aria-hidden="true"
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-4 sm:pb-6 sm:pr-8"
            >
              <p
                className={cn(
                  'max-w-2xl text-[15px] leading-[1.7] sm:text-base',
                  isDark
                    ? 'text-[#E9E7DE]/80'
                    : 'text-[#202923]/85 dark:text-[#E9E7DE]/80'
                )}
              >
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CtaBand({
  eyebrow = 'Start a conversation',
  title = 'Have an idea that deserves better?',
  description = 'Tell us what you’re building and where you want it to go.',
  primaryLabel = 'Start a project',
  primaryHref = '/start-a-project',
  secondaryLabel = 'Contact us',
  secondaryHref = '/contact',
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#102A25] py-16 text-[#E9E7DE] dark:border-t dark:border-[#E9E7DE]/12 dark:bg-[#0D221E] md:py-24">
      <ArcGeometryAccent
        tone="dark"
        className="absolute inset-y-0 right-0 hidden w-2/5 lg:block"
      />
      <div className="ea-container relative z-10">
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-medium tracking-[0.06em] text-[#B9D6B8] sm:mb-4">
            {eyebrow}
          </p>
          <h2 className="font-display text-[clamp(1.75rem,4vw,3.15rem)] font-medium leading-[1.09] tracking-[-0.025em] text-[#E9E7DE]">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-[1.68] text-[#E9E7DE]/80 sm:mt-5 sm:text-base">
            {description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <ActionLinkButton
              href={primaryHref}
              variant="primary-light"
              showArrow
              className="w-full sm:w-auto"
            >
              {primaryLabel}
            </ActionLinkButton>
            <ActionLinkButton
              href={secondaryHref}
              variant="secondary-light"
              className="w-full sm:w-auto"
            >
              {secondaryLabel}
            </ActionLinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Reusable testimonial block — renders strictly when genuine, attributable
 * client testimonials are supplied in lib/data.ts. Never displays placeholders.
 */
export function TestimonialSection({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-[#102A25]/12 bg-[#E9E7DE] py-16 dark:border-[#E9E7DE]/12 dark:bg-[#091916] md:py-24">
      <div className="ea-container">
        <p className="mb-8 text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
          Client perspectives
        </p>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={`${t.authorName}-${t.organisation}`}
              className="border-t border-[#102A25]/18 pt-6 dark:border-[#E9E7DE]/16"
            >
              <blockquote className="font-display text-xl leading-[1.4] tracking-[-0.015em] text-[#102A25] dark:text-[#E9E7DE]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-xs text-[#3F4B44] dark:text-[#E9E7DE]/70">
                <span className="font-medium text-[#102A25] dark:text-[#E9E7DE]">
                  {t.authorName}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{t.authorRole}</span>
                <span aria-hidden="true"> · </span>
                <span>{t.organisation}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
