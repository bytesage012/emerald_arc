import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  getWhatsAppHref,
  LEGAL_NAV,
  SECONDARY_NAV,
  SERVICE_NAV_ITEMS,
  SITE_CONFIG,
} from '@/lib/config';
import { BrandLogo } from './brand-logo';

export function SiteFooter() {
  const whatsappHref = getWhatsAppHref(
    'Hello Emerald Arc Creative — I would like to discuss a project.'
  );
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E9E7DE]/15 bg-[#102A25] text-[#E9E7DE]">
      <div className="ea-container pt-14 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pt-16 md:pt-24 md:pb-14">
        {/* Editorial Closing Link Row */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#E9E7DE]/14 pb-10 sm:mb-16 sm:gap-8 sm:pb-12 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
              Next step
            </p>
            <p className="mt-3 font-display text-[clamp(1.75rem,4.5vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#E9E7DE]">
              Ideas deserve exceptional execution.
            </p>
          </div>
          <Link
            href="/start-a-project"
            className="group inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-3 border border-[#E9E7DE]/32 px-7 text-sm font-medium text-[#E9E7DE] transition-colors duration-200 hover:border-[#B9D6B8] hover:bg-[#B9D6B8] hover:text-[#102A25] sm:min-h-[52px] sm:w-auto sm:self-start md:self-auto"
          >
            <span>Start a project</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Sitemap Columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label={`${SITE_CONFIG.name} home`}
            >
              <BrandLogo variant="wordmark" tone="light" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-[1.7] text-[#E9E7DE]/76 sm:mt-6">
              Emerald Arc Creative is a full-service digital creative agency
              based in Nigeria, working with businesses at home and
              internationally. Ideas deserve exceptional execution.
            </p>
            <div className="mt-6 space-y-2 text-sm text-[#E9E7DE]/82 sm:mt-7">
              <p>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="ea-link-underline text-[#E9E7DE] hover:text-[#B9D6B8]"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
              {whatsappHref && (
                <p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ea-link-underline text-[#B9D6B8] hover:text-[#E9E7DE]"
                  >
                    WhatsApp enquiry
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </p>
              )}
              <p className="pt-2 text-xs text-[#E9E7DE]/62">
                Based in Nigeria. Working internationally.
              </p>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm sm:mt-5 sm:space-y-3">
              {SERVICE_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#E9E7DE]/80 transition-colors hover:text-[#E9E7DE]"
                  >
                    <span className="ea-num mr-2 text-xs text-[#C5A46D]">
                      {item.number}
                    </span>
                    {item.division}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h2 className="text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm sm:mt-5 sm:space-y-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Work', href: '/work' },
                { label: 'Process', href: '/process' },
                { label: 'Contact', href: '/contact' },
                { label: 'Services', href: '/services' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#E9E7DE]/80 transition-colors hover:text-[#E9E7DE]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
              More
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm sm:mt-5 sm:space-y-3">
              <li>
                <Link
                  href="/start-a-project"
                  className="font-medium text-[#E9E7DE] transition-colors hover:text-[#B9D6B8]"
                >
                  Start a project
                </Link>
              </li>
              {SECONDARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#E9E7DE]/80 transition-colors hover:text-[#E9E7DE]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Row */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#E9E7DE]/14 pt-7 text-xs text-[#E9E7DE]/62 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:pt-8">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name} · emeraldarc.digital. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-6">
            {LEGAL_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#E9E7DE]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
