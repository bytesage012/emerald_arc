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
        className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#102A25]/15 pb-3"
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
                'relative min-h-[40px] whitespace-nowrap pb-2 text-sm transition-colors',
                isActive
                  ? 'font-medium text-[#102A25] after:absolute after:right-0 after:-bottom-[13px] after:left-0 after:h-[2px] after:bg-[#102A25]'
                  : 'text-[#3F4B44] hover:text-[#102A25]'
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[#102A25]/14">
        {filtered.map((article, idx) => (
          <article key={article.slug} className="group py-10">
            <Link
              href={`/insights/${article.slug}`}
              className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start"
            >
              <div className="md:col-span-3">
                <p className="ea-num text-xs font-medium text-[#3F4B44]">
                  0{idx + 1}. {article.category}
                </p>
                <p className="mt-1.5 text-xs text-[#3F4B44]">
                  {article.publishedAt}
                  <span aria-hidden="true"> · </span>
                  {article.readTime}
                </p>
              </div>
              <div className="md:col-span-7">
                <h2 className="font-display text-2xl font-medium leading-[1.2] tracking-[-0.02em] text-[#102A25] transition-colors group-hover:text-[#202923] md:text-[1.75rem]">
                  {article.title}
                </h2>
                <p className="mt-3 text-base leading-[1.68] text-[#202923]/82">
                  {article.excerpt}
                </p>
              </div>
              <div className="flex items-center md:col-span-2 md:justify-end">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#102A25]">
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
