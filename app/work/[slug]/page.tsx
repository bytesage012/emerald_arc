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

      <section className="ea-arc-grid border-b border-[#E9E7DE]/12 bg-[#102A25] py-16 text-[#E9E7DE] md:py-24">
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
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.2rem,4.5vw,3.75rem)] font-medium leading-[1.07] tracking-[-0.03em] text-[#E9E7DE]">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-[1.7] text-[#E9E7DE]/82 md:text-lg">
            {project.summary}
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-[#E9E7DE]/16 pt-7 md:grid-cols-4">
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
      <section className="bg-[#E9E7DE] pt-14 md:pt-20">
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
              <div className="flex h-full w-full flex-col justify-between p-10 text-[#E9E7DE] md:p-16">
                <div className="flex items-start justify-between">
                  <span className="ea-num text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
                    {project.number} / {project.division} · {project.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-20 w-20 rounded-bl-full border-b border-l border-[#C5A46D]/60"
                  />
                </div>
                <p className="max-w-2xl font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.03em]">
                  {project.title}
                </p>
              </div>
            )}
          </div>

          {/* Transparent Disclosure */}
          <p className="mt-5 border-b border-[#102A25]/14 pb-5 text-xs leading-relaxed text-[#3F4B44]">
            Note: {project.disclosureNote}
          </p>
        </div>
      </section>

      {/* Narrative Breakdown */}
      <section className="bg-[#E9E7DE] py-16 md:py-24">
        <div className="ea-container">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-7">
              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25]">
                  01. The brief &amp; context
                </h2>
                <p className="mt-4 text-base leading-[1.72] text-[#202923]/88">
                  {project.challenge}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25]">
                  02. Creative &amp; strategic direction
                </h2>
                <p className="mt-4 text-base leading-[1.72] text-[#202923]/88">
                  {project.direction}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25]">
                  03. Execution notes
                </h2>
                <ul className="mt-4 space-y-3 border-t border-[#102A25]/14 pt-5 text-base leading-[1.68] text-[#202923]/88">
                  {project.execution.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 shrink-0 bg-[#102A25]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="border-t border-[#102A25]/22 pt-6">
                <h2 className="text-xs font-medium tracking-[0.06em] text-[#3F4B44]">
                  Scope &amp; deliverables
                </h2>
                <ul className="mt-5 divide-y divide-[#102A25]/12 text-sm font-medium text-[#102A25]">
                  {project.deliverables.map((item) => (
                    <li key={item} className="py-3">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <ActionLinkButton
                    href="/start-a-project"
                    variant="primary-dark"
                    showArrow
                    className="w-full"
                  >
                    Discuss a similar brief
                  </ActionLinkButton>
                </div>
              </div>
            </aside>
          </div>

          {/* Adjacent Project Navigation */}
          <nav
            aria-label="Case study pagination"
            className="mt-20 grid grid-cols-1 gap-6 border-t border-[#102A25]/16 pt-10 sm:grid-cols-2"
          >
            <div>
              {previous && (
                <Link
                  href={`/work/${previous.slug}`}
                  className="group inline-flex flex-col gap-1.5"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#3F4B44]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous study
                  </span>
                  <span className="font-display text-xl font-medium text-[#102A25] group-hover:underline underline-offset-4">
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
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#3F4B44]">
                    Next study
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-xl font-medium text-[#102A25] group-hover:underline underline-offset-4">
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
