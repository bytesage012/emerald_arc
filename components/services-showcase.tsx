'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ServiceDivision } from '@/lib/types';
import { cn } from '@/lib/utils';

export function ServicesShowcase({
  divisions,
}: {
  divisions: ServiceDivision[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = divisions[activeIndex] ?? divisions[0];

  return (
    <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 sm:gap-12 lg:grid-cols-12 lg:gap-14">
      {/* Left Interactive Division Index */}
      <div className="lg:col-span-7">
        <div
          role="tablist"
          aria-label="Emerald Arc service divisions"
          className="divide-y divide-[#102A25]/15 border-t border-b border-[#102A25]/15 dark:divide-[#E9E7DE]/14 dark:border-[#E9E7DE]/14"
        >
          {divisions.map((service, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={service.slug}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors sm:gap-6 sm:py-6 md:py-7',
                    isActive
                      ? 'text-[#102A25] dark:text-[#E9E7DE]'
                      : 'text-[#202923]/65 hover:text-[#102A25] dark:text-[#E9E7DE]/62 dark:hover:text-[#E9E7DE]'
                  )}
                >
                  <div className="flex items-baseline gap-3.5 sm:gap-5 md:gap-7">
                    <span
                      className={cn(
                        'ea-num shrink-0 text-xs font-medium transition-colors',
                        isActive
                          ? 'text-[#102A25] dark:text-[#C5A46D]'
                          : 'text-[#3F4B44]/65 dark:text-[#C5A46D]/60'
                      )}
                    >
                      {service.number}
                    </span>
                    <div>
                      <p className="font-display text-xl font-medium tracking-[-0.025em] sm:text-2xl md:text-[2rem] md:leading-[1.12]">
                        {service.division}
                      </p>
                      <p
                        className={cn(
                          'mt-1 text-xs font-medium transition-colors md:text-sm',
                          isActive
                            ? 'text-[#3F4B44] dark:text-[#B9D6B8]'
                            : 'text-[#3F4B44]/70 dark:text-[#E9E7DE]/58'
                        )}
                      >
                        {service.name}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={cn(
                      'mt-1.5 h-4 w-4 shrink-0 transition-all duration-200 sm:mt-2 sm:h-5 sm:w-5',
                      isActive
                        ? 'translate-x-0.5 -translate-y-0.5 text-[#102A25] dark:text-[#C5A46D]'
                        : 'text-[#102A25]/35 group-hover:text-[#102A25] dark:text-[#E9E7DE]/35 dark:group-hover:text-[#C5A46D]'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {/* Mobile inline expansion */}
                {isActive && (
                  <div className="pb-5 pl-7 sm:pb-6 sm:pl-9 md:pl-12 lg:hidden">
                    {service.image && (
                      <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden bg-[#102A25]">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 460px"
                          referrerPolicy="no-referrer"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <p className="text-sm leading-[1.68] text-[#202923]/85 dark:text-[#E9E7DE]/82">
                      {service.shortDescription}
                    </p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="mt-4 inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#102A25] underline underline-offset-4 dark:text-[#B9D6B8]"
                    >
                      <span>Explore {service.division}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 sm:mt-8 sm:gap-4">
          <p className="text-xs text-[#3F4B44] dark:text-[#E9E7DE]/68">
            Need multiple divisions working in sync?
          </p>
          <Link
            href="/packages"
            className="ea-link-underline text-sm font-medium text-[#102A25] dark:text-[#B9D6B8]"
          >
            <span>Explore engagement packages</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Right Sticky Editorial Preview Panel (Desktop) */}
      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={`/services/${active.slug}`}
                className="group block overflow-hidden bg-[#102A25]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {active.image && (
                    <Image
                      src={active.image}
                      alt={active.imageAlt}
                      fill
                      sizes="460px"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  )}
                </div>
              </Link>

              <div className="border-b border-[#102A25]/18 py-6 dark:border-[#E9E7DE]/16">
                <p className="ea-num text-xs font-medium text-[#3F4B44] dark:text-[#B9D6B8]">
                  {active.number}. {active.division}
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium leading-[1.2] tracking-[-0.02em] text-[#102A25] dark:text-[#E9E7DE]">
                  {active.headline}
                </h3>
                <p className="mt-3 text-sm leading-[1.68] text-[#202923]/84 dark:text-[#E9E7DE]/80">
                  {active.shortDescription}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#102A25]/12 pt-4 text-xs text-[#202923]/85 dark:border-[#E9E7DE]/12 dark:text-[#E9E7DE]/82">
                  {active.deliverables.slice(0, 3).map((d) => (
                    <li key={d.title} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 bg-[#102A25] dark:bg-[#C5A46D]"
                      />
                      <span>{d.title}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/services/${active.slug}`}
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#102A25] dark:text-[#E9E7DE] dark:hover:text-[#B9D6B8]"
                >
                  <span>Explore {active.division}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
