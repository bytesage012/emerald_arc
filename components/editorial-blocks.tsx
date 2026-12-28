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
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol
        className={cn(
          'flex flex-wrap items-center gap-1.5 text-xs',
          isDark ? 'text-[#E9E7DE]/72' : 'text-[#3F4B44]'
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
                    isDark ? 'hover:text-[#E9E7DE]' : 'hover:text-[#102A25]'
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn(
                    'font-medium',
                    isDark ? 'text-[#E9E7DE]' : 'text-[#102A25]'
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
        'relative overflow-hidden border-b py-16 md:py-24',
        isDark
          ? 'ea-arc-grid border-[#E9E7DE]/12 bg-[#102A25] text-[#E9E7DE]'
          : 'ea-arc-grid-light border-[#102A25]/12 bg-[#E9E7DE] text-[#102A25]'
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
              'mb-4 text-xs font-medium tracking-[0.06em]',
              isDark ? 'text-[#B9D6B8]' : 'text-[#3F4B44]'
            )}
          >
            {eyebrow}
          </p>
          <h1
            className={cn(
              'font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.07] tracking-[-0.03em]',
              isDark ? 'text-[#E9E7DE]' : 'text-[#102A25]'
            )}
          >
            {title}
          </h1>
          <p
            className={cn(
              'mt-6 max-w-2xl text-base leading-[1.68] md:text-lg',
              isDark ? 'text-[#E9E7DE]/82' : 'text-[#202923]/85'
            )}
          >
            {description}
          </p>
          {actions && (
            <div className="mt-9 flex flex-wrap items-center gap-4">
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
      className="group flex h-full flex-col justify-between border-t border-[#102A25]/18 pt-6 pb-8 transition-colors hover:border-[#102A25]"
    >
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <span className="ea-num text-xs font-medium tracking-[0.04em] text-[#3F4B44]">
            {service.number}. {service.division}
          </span>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-[#102A25]/55 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#102A25]"
            aria-hidden="true"
          />
        </div>
        <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25]">
          {service.name}
        </h3>
        <p className="mt-3 text-sm leading-[1.68] text-[#202923]/85">
          {service.shortDescription}
        </p>
      </div>
      <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#102A25]">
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
            isDark ? 'bg-[#14332D]' : 'bg-[#102A25]'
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
            <div className="flex h-full w-full flex-col justify-between bg-[#102A25] p-8 text-[#E9E7DE]">
              <div className="flex items-start justify-between">
                <span className="ea-num text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
                  {project.number} / {project.division}
                </span>
                <span
                  aria-hidden="true"
                  className="h-12 w-12 rounded-bl-full border-b border-l border-[#C5A46D]/60"
                />
              </div>
              <div>
                <p className="font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-[#E9E7DE]">
                  {project.title}
                </p>
                <p className="mt-3 text-xs text-[#E9E7DE]/70">
                  Editorial typography &amp; grid study
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-1 flex-col">
          <div
            className={cn(
              'ea-num flex flex-wrap items-center gap-2 text-xs',
              isDark ? 'text-[#B9D6B8]' : 'text-[#3F4B44]'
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
              'mt-2.5 font-display text-2xl font-medium leading-[1.2] tracking-[-0.02em] transition-colors',
              isDark
                ? 'text-[#E9E7DE] group-hover:text-[#B9D6B8]'
                : 'text-[#102A25] group-hover:text-[#202923]'
            )}
          >
            {project.title}
          </h3>

          <p
            className={cn(
              'mt-2.5 line-clamp-2 text-sm leading-[1.65]',
              isDark ? 'text-[#E9E7DE]/78' : 'text-[#202923]/82'
            )}
          >
            {project.summary}
          </p>

          <div
            className={cn(
              'mt-auto pt-4 text-xs font-medium inline-flex items-center gap-1.5',
              isDark ? 'text-[#E9E7DE]' : 'text-[#102A25]'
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
          : 'divide-[#102A25]/14 border-[#102A25]/14'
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
              className="flex min-h-[60px] w-full items-center justify-between gap-6 py-5 text-left transition-colors"
            >
              <span
                className={cn(
                  'font-display text-lg font-medium leading-[1.35] tracking-[-0.015em] md:text-xl',
                  isDark ? 'text-[#E9E7DE]' : 'text-[#102A25]'
                )}
              >
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  'h-5 w-5 shrink-0 transition-transform duration-200',
                  isDark ? 'text-[#C5A46D]' : 'text-[#102A25]',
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
              className="pb-6 pr-8"
            >
              <p
                className={cn(
                  'max-w-2xl text-base leading-[1.7]',
                  isDark ? 'text-[#E9E7DE]/80' : 'text-[#202923]/85'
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
  title = 'Ready to bring your brand, website, and direction together?',
  description = 'Share a concise project brief. We respond with honest feedback on scope, sequencing, and how our Arc divisions can support you.',
  primaryLabel = 'Start a Project',
  primaryHref = '/start-a-project',
  secondaryLabel = 'Contact the Studio',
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
    <section className="relative overflow-hidden bg-[#102A25] py-20 text-[#E9E7DE] md:py-24">
      <ArcGeometryAccent
        tone="dark"
        className="absolute inset-y-0 right-0 hidden w-2/5 lg:block"
      />
      <div className="ea-container relative z-10">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
            {eyebrow}
          </p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.09] tracking-[-0.025em] text-[#E9E7DE]">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-[1.68] text-[#E9E7DE]/80">
            {description}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <ActionLinkButton href={primaryHref} variant="primary-light" showArrow>
              {primaryLabel}
            </ActionLinkButton>
            <ActionLinkButton href={secondaryHref} variant="secondary-light">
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
    <section className="border-t border-[#102A25]/12 bg-[#E9E7DE] py-20 md:py-24">
      <div className="ea-container">
        <p className="mb-8 text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
          Client perspectives
        </p>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={`${t.authorName}-${t.organisation}`}
              className="border-t border-[#102A25]/18 pt-6"
            >
              <blockquote className="font-display text-xl leading-[1.4] tracking-[-0.015em] text-[#102A25]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-xs text-[#3F4B44]">
                <span className="font-medium text-[#102A25]">{t.authorName}</span>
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
