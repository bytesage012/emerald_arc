'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  filterInsightsByCategory,
  getInsightCategories,
} from '@/lib/portfolio';
import type { InsightArticle } from '@/lib/types';
import { cn } from '@/lib/utils';

export function InsightsExplorer({
  articles,
}: {
  articles: InsightArticle[];
}) {
  const categories = getInsightCategories(articles);
  const [selected, setSelected] = useState('All');
  const filtered = filterInsightsByCategory(articles, selected);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter insights by category"
        className="no-scrollbar -mx-4 flex flex-nowrap items-center gap-x-5 overflow-x-auto border-b border-[#102A25]/15 px-4 sm:mx-0 sm:flex-wrap sm:gap-x-6 sm:overflow-visible sm:px-0 dark:border-[#E9E7DE]/15"
      >
        {categories.map((category) => {
          const isActive = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(category)}
              className={cn(
                'min-h-[44px] shrink-0 whitespace-nowrap border-b-2 pb-2.5 text-sm transition-colors',
                isActive
                  ? 'border-[#102A25] font-medium text-[#102A25] dark:border-[#B9D6B8] dark:text-[#E9E7DE]'
                  : 'border-transparent text-[#3F4B44] hover:text-[#102A25] dark:text-[#B9D6B8]/75 dark:hover:text-[#E9E7DE]'
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[#102A25]/14 dark:divide-[#E9E7DE]/14">
        {filtered.map((article, idx) => (
          <article key={article.slug} className="group py-7 md:py-10">
            <Link
              href={`/insights/${article.slug}`}
              className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start md:gap-6"
            >
              <div className="md:col-span-3">
                <p className="ea-num text-xs font-medium text-[#3F4B44] dark:text-[#B9D6B8]/85">
                  0{idx + 1}. {article.category}
                </p>
                <p className="mt-1.5 text-xs text-[#3F4B44] dark:text-[#E9E7DE]/62">
                  {article.publishedAt}
                  <span aria-hidden="true"> · </span>
                  {article.readTime}
                </p>
              </div>
              <div className="md:col-span-7">
                <h2 className="font-display text-xl font-medium leading-[1.22] tracking-[-0.02em] text-[#102A25] transition-colors group-hover:text-[#202923] sm:text-2xl md:text-[1.75rem] dark:text-[#E9E7DE] dark:group-hover:text-[#B9D6B8]">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-sm leading-[1.68] text-[#202923]/82 sm:text-base dark:text-[#E9E7DE]/78">
                  {article.excerpt}
                </p>
              </div>
              <div className="flex items-center md:col-span-2 md:justify-end">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102A25] dark:text-[#B9D6B8]">
                  Read
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
