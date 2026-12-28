'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import {
  PRIMARY_NAV,
  SECONDARY_NAV,
  SERVICE_NAV_ITEMS,
  SITE_CONFIG,
} from '@/lib/config';
import { BrandLogo } from './brand-logo';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const servicesOpen = servicesOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;
  const setServicesOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setServicesOpenPath((prevPath) => {
      const prev = prevPath === pathname;
      const next = typeof value === 'function' ? value(prev) : value;
      return next ? pathname : null;
    });
  };
  const setMobileOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prevPath) => {
      const prev = prevPath === pathname;
      const next = typeof value === 'function' ? value(prev) : value;
      return next ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (servicesOpen) {
          setServicesOpenPath(null);
          triggerRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpenPath(null);
        }
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpenPath(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [servicesOpen, mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors duration-200',
        scrolled
          ? 'border-b border-[#102A25]/12 bg-[#E9E7DE]/95 backdrop-blur-sm'
          : 'border-b border-[#102A25]/10 bg-[#E9E7DE]'
      )}
    >
      <div className="ea-container flex h-[68px] items-center justify-between gap-8 lg:h-[76px]">
        {/* Zone 1: Brand Lockup */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center whitespace-nowrap focus-visible:outline-offset-4"
          aria-label={`${SITE_CONFIG.name} home`}
        >
          <BrandLogo variant="wordmark" tone="dark" priority />
        </Link>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {PRIMARY_NAV.map((item) => {
            if (item.hasDropdown) {
              const active = isActive('/services');
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    ref={triggerRef}
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-dropdown-panel"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={cn(
                      'inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium tracking-[-0.01em] transition-colors',
                      active || servicesOpen
                        ? 'text-[#102A25]'
                        : 'text-[#202923]/80 hover:text-[#102A25]'
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        servicesOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        id="services-dropdown-panel"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-1/2 w-[540px] -translate-x-1/2 pt-3"
                      >
                        <div className="border border-[#E9E7DE]/15 bg-[#102A25] p-6 text-[#E9E7DE]">
                          <div className="mb-4 flex items-center justify-between border-b border-[#E9E7DE]/15 pb-3">
                            <span className="text-xs font-medium tracking-[0.04em] text-[#B9D6B8]">
                              Five connected divisions
                            </span>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#E9E7DE] transition-colors hover:text-[#B9D6B8]"
                            >
                              All services
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                          <ul className="divide-y divide-[#E9E7DE]/10">
                            {SERVICE_NAV_ITEMS.map((service) => (
                              <li key={service.href}>
                                <Link
                                  href={service.href}
                                  onClick={() => setServicesOpen(false)}
                                  className="group flex items-start justify-between gap-4 py-3 transition-colors hover:text-[#B9D6B8]"
                                >
                                  <div>
                                    <p className="ea-num text-sm font-medium text-[#E9E7DE] group-hover:text-[#B9D6B8]">
                                      {service.number}. {service.division}
                                    </p>
                                    <p className="mt-0.5 text-xs leading-relaxed text-[#E9E7DE]/72">
                                      {service.summary}
                                    </p>
                                  </div>
                                  <ArrowUpRight
                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D] opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                                    aria-hidden="true"
                                  />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative inline-flex h-10 shrink-0 items-center whitespace-nowrap text-sm font-medium tracking-[-0.01em] transition-colors',
                  active
                    ? 'text-[#102A25] after:absolute after:right-0 after:bottom-1.5 after:left-0 after:h-[1px] after:bg-[#102A25]'
                    : 'text-[#202923]/80 hover:text-[#102A25]'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/start-a-project"
            className="hidden min-h-[42px] shrink-0 items-center justify-center whitespace-nowrap bg-[#102A25] px-5 py-2.5 text-sm font-medium tracking-[-0.01em] text-[#E9E7DE] transition-colors duration-200 hover:bg-[#1B3D36] lg:inline-flex"
          >
            Start a Project
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#102A25]/20 text-[#102A25] transition-colors hover:bg-[#102A25]/5 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[68px] bottom-0 z-50 overflow-y-auto bg-[#102A25] px-6 py-8 text-[#E9E7DE] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-lg">
              <div className="border-b border-[#E9E7DE]/15 pb-6">
                <Link
                  href="/start-a-project"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center bg-[#E9E7DE] px-5 py-3 text-sm font-medium text-[#102A25]"
                >
                  Start a Project
                </Link>
              </div>

              <ul className="divide-y divide-[#E9E7DE]/12 py-4">
                <li>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="flex min-h-[48px] w-full items-center justify-between py-3 text-left font-display text-xl font-medium text-[#E9E7DE]"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 text-[#B9D6B8] transition-transform duration-200',
                        mobileServicesOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="pb-4 pl-2">
                      <Link
                        href="/services"
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-sm font-medium text-[#B9D6B8]"
                      >
                        Services Overview
                      </Link>
                      {SERVICE_NAV_ITEMS.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2.5 text-sm text-[#E9E7DE]/85 hover:text-[#E9E7DE]"
                        >
                          <span className="ea-num mr-2 text-[#C5A46D]">
                            {service.number}.
                          </span>
                          {service.division} — {service.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
                {PRIMARY_NAV.filter((i) => !i.hasDropdown).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[48px] items-center justify-between py-3 font-display text-xl font-medium text-[#E9E7DE]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#C5A46D]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-[#E9E7DE]/15 pt-6">
                <p className="mb-3 text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
                  Studio & Opportunities
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                  {SECONDARY_NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[40px] items-center text-sm text-[#E9E7DE]/85 hover:text-[#B9D6B8]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
