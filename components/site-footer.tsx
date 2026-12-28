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
      <div className="ea-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label={`${SITE_CONFIG.name} home`}
            >
              <BrandLogo variant="wordmark" tone="light" />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-[1.7] text-[#E9E7DE]/78">
              Strategy, design, and engineering under one roof — helping
              ambitious businesses build stronger brands and durable digital
              experiences.
            </p>
            <div className="mt-7 space-y-2 text-sm text-[#E9E7DE]/82">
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
            </div>
          </div>

          {/* Divisions */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
              Arc Divisions
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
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

          {/* Studio Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
              Studio
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Selected Work', href: '/work' },
                { label: 'Process', href: '/process' },
                { label: 'Insights', href: '/insights' },
                { label: 'Services Overview', href: '/services' },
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

          {/* Commercial & Connect */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
              Work With Us
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/start-a-project"
                  className="font-medium text-[#E9E7DE] transition-colors hover:text-[#B9D6B8]"
                >
                  Start a Project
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

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col gap-5 border-t border-[#E9E7DE]/14 pt-8 text-xs text-[#E9E7DE]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-6">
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
