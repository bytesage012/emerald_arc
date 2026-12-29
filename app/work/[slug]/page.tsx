import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '@/lib/data';
import { findProjectBySlug, getAdjacentProjects } from '@/lib/portfolio';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand } from '@/components/editorial-blocks';
import { ActionLinkButton } from '@/components/ui-primitives';

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = findProjectBySlug(slug);
  if (!project) {
    return buildMetadata({
      title: 'Project Not Found — Emerald Arc Creative',
      description: 'Requested case study could not be found.',
      path: `/work/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata({
    title: `${project.title} (${project.label}) — Emerald Arc Creative`,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = findProjectBySlug(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.slug);
  const crumbSchema = breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/work' },
    { name: project.title, path: `/work/${project.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(crumbSchema).replace(/</g, '\\u003c'),
        }}
      />

      <section className="ea-arc-grid border-b border-[#E9E7DE]/12 bg-[#102A25] py-12 text-[#E9E7DE] sm:py-16 md:py-24 dark:bg-[#0D221E]">
        <div className="ea-container">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Work', href: '/work' },
              { label: project.title },
            ]}
          />

          <p className="ea-num text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
            {project.number}. {project.division} · {project.label} · {project.year}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(1.9rem,5vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#E9E7DE]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-[1.7] text-[#E9E7DE]/82 sm:mt-6 sm:text-base md:text-lg">
            {project.summary}
          </p>

          <dl className="mt-9 grid grid-cols-2 gap-6 border-t border-[#E9E7DE]/16 pt-6 sm:mt-12 sm:gap-8 sm:pt-7 md:grid-cols-4">
            <div>
              <dt className="text-xs text-[#E9E7DE]/62">Division</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#E9E7DE]">
                <Link
                  href={`/services/${project.divisionSlug}`}
                  className="hover:text-[#B9D6B8] hover:underline underline-offset-4"
                >
                  {project.division}
                </Link>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#E9E7DE]/62">Classification</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#E9E7DE]">
                {project.label}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#E9E7DE]/62">Sector</dt>
              <dd className="mt-1.5 text-sm font-medium text-[#E9E7DE]">
                {project.sector}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#E9E7DE]/62">Year</dt>
              <dd className="ea-num mt-1.5 text-sm font-medium text-[#E9E7DE]">
                {project.year}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Primary Visual */}
      <section className="bg-[#E9E7DE] pt-10 md:pt-20 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#102A25]">
            {project.image ? (
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1180px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between p-6 text-[#E9E7DE] sm:p-10 md:p-16">
                <div className="flex items-start justify-between">
                  <span className="ea-num text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
                    {project.number} / {project.division} · {project.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-14 w-14 rounded-bl-full border-b border-l border-[#C5A46D]/60 sm:h-20 sm:w-20"
                  />
                </div>
                <p className="max-w-2xl font-display text-[clamp(1.65rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.03em]">
                  {project.title}
                </p>
              </div>
            )}
          </div>

          {/* Transparent Disclosure */}
          <p className="mt-5 border-b border-[#102A25]/14 pb-5 text-xs leading-relaxed text-[#3F4B44] dark:border-[#E9E7DE]/14 dark:text-[#E9E7DE]/70">
            Note: {project.disclosureNote}
          </p>
        </div>
      </section>

      {/* Narrative Breakdown */}
      <section className="bg-[#E9E7DE] py-12 md:py-24 dark:bg-[#091916]">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-10 sm:space-y-12 lg:col-span-7">
              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25] dark:text-[#E9E7DE]">
                  The challenge
                </h2>
                <p className="mt-3.5 text-[0.95rem] leading-[1.72] text-[#202923]/88 sm:mt-4 sm:text-base dark:text-[#E9E7DE]/82">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25] dark:text-[#E9E7DE]">
                  Our approach
                </h2>
                <p className="mt-3.5 text-[0.95rem] leading-[1.72] text-[#202923]/88 sm:mt-4 sm:text-base dark:text-[#E9E7DE]/82">
                  {project.direction}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25] dark:text-[#E9E7DE]">
                  The solution
                </h2>
                <ul className="mt-4 space-y-3 border-t border-[#102A25]/14 pt-5 text-[0.95rem] leading-[1.68] text-[#202923]/88 sm:text-base dark:border-[#E9E7DE]/14 dark:text-[#E9E7DE]/82">
                  {project.execution.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 shrink-0 bg-[#102A25] dark:bg-[#B9D6B8]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25] dark:text-[#E9E7DE]">
                  The outcome
                </h2>
                <p className="mt-3.5 text-[0.95rem] leading-[1.72] text-[#202923]/88 sm:mt-4 sm:text-base dark:text-[#E9E7DE]/82">
                  {project.label === 'Concept Study'
                    ? 'As a self-initiated concept project, this work has not been launched or tested with live users. Its intended benefit is demonstrating a clear, cohesive approach to the brief above.'
                    : project.disclosureNote}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="border-t border-[#102A25]/22 pt-6 dark:border-[#E9E7DE]/20">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  Scope &amp; deliverables
                </h2>
                <ul className="mt-5 divide-y divide-[#102A25]/12 text-sm font-medium text-[#102A25] dark:divide-[#E9E7DE]/12 dark:text-[#E9E7DE]">
                  {project.deliverables.map((item) => (
                    <li key={item} className="py-3">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ActionLinkButton
                    href={`/start-a-project?service=${project.divisionSlug}`}
                    variant="primary-dark"
                    showArrow
                    className="w-full"
                  >
                    Start a similar project
                  </ActionLinkButton>
                </div>
              </div>
            </aside>
          </div>

          {/* Adjacent Project Navigation */}
          <nav
            aria-label="Case study pagination"
            className="mt-14 grid grid-cols-1 gap-6 border-t border-[#102A25]/16 pt-8 sm:mt-20 sm:grid-cols-2 sm:pt-10 dark:border-[#E9E7DE]/16"
          >
            <div>
              {previous && (
                <Link
                  href={`/work/${previous.slug}`}
                  className="group inline-flex flex-col gap-1.5"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#3F4B44] dark:text-[#B9D6B8]/80">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous study
                  </span>
                  <span className="font-display text-lg font-medium text-[#102A25] group-hover:underline underline-offset-4 sm:text-xl dark:text-[#E9E7DE]">
                    {previous.title}
                  </span>
                </Link>
              )}
            </div>
            <div className="sm:text-right">
              {next && (
                <Link
                  href={`/work/${next.slug}`}
                  className="group inline-flex flex-col items-start gap-1.5 sm:items-end"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#3F4B44] dark:text-[#B9D6B8]/80">
                    Next study
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg font-medium text-[#102A25] group-hover:underline underline-offset-4 sm:text-xl dark:text-[#E9E7DE]">
                    {next.title}
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
