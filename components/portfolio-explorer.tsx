'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  filterPortfolioProjects,
  getPortfolioFilterCounts,
  type PortfolioFilter,
} from '@/lib/portfolio';
import type { PortfolioProject } from '@/lib/types';
import { PortfolioCard } from './editorial-blocks';
import { cn } from '@/lib/utils';

const FILTER_OPTIONS: { value: PortfolioFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'brand-identity', label: 'Branding' },
  { value: 'web-development', label: 'Web' },
  { value: 'ui-ux-design', label: 'UI/UX' },
  { value: 'digital-marketing', label: 'Marketing' },
  { value: 'content-motion', label: 'Motion' },
];

export function PortfolioExplorer({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('all');
  const counts = getPortfolioFilterCounts(projects);
  const filtered = filterPortfolioProjects(projects, activeFilter);

  return (
    <div>
      {/* Filter Bar — flat editorial underline tabs */}
      <div
        role="tablist"
        aria-label="Filter portfolio by discipline"
        className="no-scrollbar -mx-4 flex flex-nowrap items-center gap-x-5 overflow-x-auto border-b border-[#102A25]/15 px-4 sm:mx-0 sm:flex-wrap sm:gap-x-6 sm:overflow-visible sm:px-0 dark:border-[#E9E7DE]/15"
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = activeFilter === option.value;
          const count = counts[option.value];
          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveFilter(option.value)}
              className={cn(
                'min-h-[44px] shrink-0 whitespace-nowrap border-b-2 pb-2.5 text-sm transition-colors',
                isSelected
                  ? 'border-[#102A25] font-medium text-[#102A25] dark:border-[#B9D6B8] dark:text-[#E9E7DE]'
                  : 'border-transparent text-[#3F4B44] hover:text-[#102A25] dark:text-[#B9D6B8]/75 dark:hover:text-[#E9E7DE]'
              )}
            >
              <span>{option.label}</span>
              <span className="ea-num ml-1.5 text-xs opacity-70">
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <p className="ea-num mt-6 text-xs text-[#3F4B44] dark:text-[#B9D6B8]/80">
        Showing {filtered.length}{' '}
        {filtered.length === 1 ? 'project' : 'projects'}
        {activeFilter !== 'all' &&
          ` in ${FILTER_OPTIONS.find((f) => f.value === activeFilter)?.label}`}
      </p>

      {/* Portfolio Grid */}
      {filtered.length > 0 ? (
        <div className="mt-7 grid grid-cols-1 gap-x-10 gap-y-10 md:mt-8 md:grid-cols-2 md:gap-y-14">
          {filtered.map((project) => (
            <PortfolioCard key={project.slug} project={project} tone="light" />
          ))}
        </div>
      ) : (
        <div className="mt-12 border-t border-[#102A25]/15 py-14 text-center dark:border-[#E9E7DE]/15">
          <p className="font-display text-xl text-[#102A25] dark:text-[#E9E7DE]">
            New work is on the way.
          </p>
          <Link
            href="/start-a-project"
            className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center bg-[#102A25] px-5 text-sm font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36] sm:w-auto dark:bg-[#E9E7DE] dark:text-[#102A25] dark:hover:bg-[#B9D6B8]"
          >
            Tell us about your project
          </Link>
        </div>
      )}
    </div>
  );
}
