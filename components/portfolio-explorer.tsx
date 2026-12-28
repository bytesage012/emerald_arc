'use client';

import { useState } from 'react';
import {
  filterPortfolioProjects,
  getPortfolioFilterCounts,
  type PortfolioFilter,
} from '@/lib/portfolio';
import type { PortfolioProject } from '@/lib/types';
import { PortfolioCard } from './editorial-blocks';
import { cn } from '@/lib/utils';

const FILTER_OPTIONS: { value: PortfolioFilter; label: string }[] = [
  { value: 'all', label: 'All Work' },
  { value: 'brand-identity', label: 'Arc Identity' },
  { value: 'web-development', label: 'Arc Digital' },
  { value: 'ui-ux-design', label: 'Arc Experience' },
  { value: 'digital-marketing', label: 'Arc Marketing' },
  { value: 'content-motion', label: 'Arc Motion' },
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
        aria-label="Filter portfolio by Arc division"
        className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#102A25]/15 pb-3"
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
                'relative min-h-[40px] whitespace-nowrap pb-2 text-sm transition-colors',
                isSelected
                  ? 'font-medium text-[#102A25] after:absolute after:right-0 after:-bottom-[13px] after:left-0 after:h-[2px] after:bg-[#102A25]'
                  : 'text-[#3F4B44] hover:text-[#102A25]'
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
      <p className="ea-num mt-6 text-xs text-[#3F4B44]">
        Showing {filtered.length}{' '}
        {filtered.length === 1 ? 'project' : 'projects'}
        {activeFilter !== 'all' &&
          ` in ${FILTER_OPTIONS.find((f) => f.value === activeFilter)?.label}`}
      </p>

      {/* Portfolio Grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
          {filtered.map((project) => (
            <PortfolioCard key={project.slug} project={project} tone="light" />
          ))}
        </div>
      ) : (
        <div className="mt-12 border-t border-[#102A25]/15 py-16 text-center">
          <p className="font-display text-xl text-[#102A25]">
            No projects published in this category yet.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className="mt-5 inline-flex min-h-[42px] items-center border border-[#102A25] px-5 text-sm font-medium text-[#102A25] hover:bg-[#102A25] hover:text-[#E9E7DE]"
          >
            View all work
          </button>
        </div>
      )}
    </div>
  );
}
