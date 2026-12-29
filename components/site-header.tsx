'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import {
  PRIMARY_NAV,
  SECONDARY_NAV,
  SERVICE_NAV_ITEMS,
  SITE_CONFIG,
} from '@/lib/config';
import { BrandLogo } from './brand-logo';
import { ThemeToggle, useTheme } from './theme-toggle';
import { cn } from '@/lib/utils';

const LIGHT_HERO_ROUTES = new Set(['/privacy', '/terms', '/cookies']);

export function SiteHeader() {
  const pathname = usePathname();
  const isLightHero = LIGHT_HERO_ROUTES.has(pathname);
  const { theme } = useTheme();

  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const servicesOpen = servicesOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;
  const atTop = !scrolled && !servicesOpen && !mobileOpen;

  // Logo tone matches current effective header background surface
  const isDarkSurface =
    servicesOpen ||
    mobileOpen ||
    (atTop ? !isLightHero || theme === 'dark' : theme === 'dark');

  // Visually distinct scrolled bar vs seamless hero-matching bar at top
  const headerSurfaceClasses =
    servicesOpen || mobileOpen
      ? 'border-[#E9E7DE]/12 bg-[#102A25] text-[#E9E7DE] dark:bg-[#0B1F1B]'
      : atTop
        ? isLightHero
          ? 'border-transparent bg-[#E9E7DE] text-[#102A25] dark:bg-[#091916] dark:text-[#E9E7DE]'
          : 'border-transparent bg-[#102A25] text-[#E9E7DE] dark:bg-[#0D221E] dark:text-[#E9E7DE]'
        : 'border-[#102A25]/14 bg-[#E9E7DE]/95 text-[#102A25] shadow-[0_6px_24px_rgba(16,42,37,0.07)] backdrop-blur-md dark:border-[#E9E7DE]/14 dark:bg-[#061310]/95 dark:text-[#E9E7DE] dark:shadow-[0_8px_28px_rgba(0,0,0,0.34)]';

  const openServices = () => {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    setServicesOpenPath(pathname);
  };

  const closeServicesSoon = () => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = setTimeout(() => {
      setServicesOpenPath(null);
    }, 150);
  };

  const closeServicesNow = () => {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    setServicesOpenPath(null);
  };

  const setMobileOpen = (value: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prevPath) => {
      const prev = prevPath === pathname;
      const next = typeof value === 'function' ? value(prev) : value;
      if (!next) setMobileServicesOpen(false);
      return next ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (servicesOpen) {
          closeServicesNow();
          triggerRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpenPath(null);
          setMobileServicesOpen(false);
        }
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeServicesNow();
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

  useEffect(() => {
    return () => {
      if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => {
          if (servicesOpen) closeServicesSoon();
        }}
        className={cn(
          'sticky top-0 z-50 w-full border-b transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          headerSurfaceClasses
        )}
      >
        <div className="ea-container flex h-16 items-center justify-between gap-4 sm:h-[72px] lg:h-[82px] lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="inline-flex min-w-0 shrink-0 items-center whitespace-nowrap focus-visible:outline-offset-4"
            aria-label={`${SITE_CONFIG.name} home`}
          >
            <BrandLogo
              variant="wordmark"
              tone={isDarkSurface ? 'light' : 'dark'}
              priority
            />
          </Link>

          {/* Zone 2: Primary Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {PRIMARY_NAV.map((item) => {
              if (item.hasDropdown) {
                const active = isActive('/services');
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={openServices}
                  >
                    <button
                      ref={triggerRef}
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="services-mega-menu"
                      onClick={() =>
                        servicesOpen ? closeServicesNow() : openServices()
                      }
                      className={cn(
                        'relative inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium tracking-[-0.01em] transition-colors',
                        isDarkSurface
                          ? active || servicesOpen
                            ? 'text-[#E9E7DE] after:absolute after:right-0 after:bottom-2 after:left-0 after:h-[1px] after:bg-[#C5A46D]'
                            : 'text-[#E9E7DE]/82 hover:text-[#E9E7DE]'
                          : active || servicesOpen
                            ? 'text-[#102A25] after:absolute after:right-0 after:bottom-2 after:left-0 after:h-[1px] after:bg-[#102A25]'
                            : 'text-[#202923]/82 hover:text-[#102A25]'
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 transition-transform duration-200',
                          isDarkSurface ? 'text-[#C5A46D]' : 'text-[#102A25]/70',
                          servicesOpen && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                );
              }

              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={closeServicesNow}
                  className={cn(
                    'relative inline-flex h-11 shrink-0 items-center whitespace-nowrap text-sm font-medium tracking-[-0.01em] transition-colors',
                    isDarkSurface
                      ? active
                        ? 'text-[#E9E7DE] after:absolute after:right-0 after:bottom-2 after:left-0 after:h-[1px] after:bg-[#C5A46D]'
                        : 'text-[#E9E7DE]/82 hover:text-[#E9E7DE]'
                      : active
                        ? 'text-[#102A25] after:absolute after:right-0 after:bottom-2 after:left-0 after:h-[1px] after:bg-[#102A25]'
                        : 'text-[#202923]/82 hover:text-[#102A25]'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Primary Action + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <ThemeToggle
              surface={isDarkSurface ? 'dark' : 'light'}
            />

            <Link
              href="/start-a-project"
              onMouseEnter={closeServicesNow}
              className={cn(
                'hidden min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap px-5 py-2.5 text-sm font-medium tracking-[-0.01em] transition-colors duration-200 lg:inline-flex xl:px-6',
                isDarkSurface
                  ? 'bg-[#E9E7DE] text-[#102A25] hover:bg-[#B9D6B8]'
                  : 'bg-[#102A25] text-[#E9E7DE] hover:bg-[#1B3D36]'
              )}
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={cn(
                'inline-flex h-10 w-10 items-center justify-center border transition-colors sm:h-11 sm:w-11 lg:hidden',
                isDarkSurface
                  ? 'border-[#E9E7DE]/28 text-[#E9E7DE] hover:bg-[#E9E7DE]/10'
                  : 'border-[#102A25]/24 text-[#102A25] hover:bg-[#102A25]/5'
              )}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Full-Width Architectural Services Mega-Menu */}
        <AnimatePresence>
          {servicesOpen && (
            <motion.div
              id="services-mega-menu"
              onMouseEnter={openServices}
              onMouseLeave={closeServicesSoon}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-full hidden border-t border-b border-[#E9E7DE]/14 bg-[#102A25] text-[#E9E7DE] dark:bg-[#0B1F1B] lg:block"
            >
              <div className="ea-container py-10">
                <div className="grid grid-cols-12 gap-10">
                  {/* Editorial Intro Column */}
                  <div className="col-span-4 flex flex-col justify-between border-r border-[#E9E7DE]/12 pr-8">
                    <div>
                      <p className="text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
                        Capabilities
                      </p>
                      <h2 className="mt-3 font-display text-2xl font-medium leading-[1.2] tracking-[-0.02em] text-[#E9E7DE]">
                        Five connected divisions, one creative direction.
                      </h2>
                      <p className="mt-3 text-sm leading-[1.68] text-[#E9E7DE]/72">
                        Engage a single specialist division or unite brand, UX,
                        engineering, marketing, and motion under one studio.
                      </p>
                    </div>

                    <div className="mt-8 space-y-3 border-t border-[#E9E7DE]/12 pt-5">
                      <Link
                        href="/services"
                        onClick={closeServicesNow}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-[#E9E7DE] transition-colors hover:text-[#B9D6B8]"
                      >
                        <span>Explore services overview</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#E9E7DE]/68">
                        <Link
                          href="/packages"
                          onClick={closeServicesNow}
                          className="transition-colors hover:text-[#E9E7DE]"
                        >
                          Packages
                        </Link>
                        <Link
                          href="/insights"
                          onClick={closeServicesNow}
                          className="transition-colors hover:text-[#E9E7DE]"
                        >
                          Insights
                        </Link>
                        <Link
                          href="/partners"
                          onClick={closeServicesNow}
                          className="transition-colors hover:text-[#E9E7DE]"
                        >
                          Partners
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Division Index Grid */}
                  <div className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-2">
                    {SERVICE_NAV_ITEMS.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        onClick={closeServicesNow}
                        className="group flex items-start justify-between gap-4 border-t border-[#E9E7DE]/12 py-5 transition-colors hover:border-[#C5A46D]"
                      >
                        <div>
                          <div className="flex items-baseline gap-2.5">
                            <span className="ea-num text-xs font-medium text-[#C5A46D]">
                              {service.number}
                            </span>
                            <span className="font-display text-lg font-medium tracking-[-0.015em] text-[#E9E7DE] transition-colors group-hover:text-[#B9D6B8]">
                              {service.division}
                            </span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-[#E9E7DE]/88">
                            {service.title}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#E9E7DE]/64">
                            {service.summary}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#E9E7DE]/45 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5A46D]"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}

                    {/* 6th Architectural CTA Cell */}
                    <Link
                      href="/start-a-project"
                      onClick={closeServicesNow}
                      className="group flex flex-col justify-between border-t border-[#E9E7DE]/12 bg-[#14332D] p-5 transition-colors hover:bg-[#193E37]"
                    >
                      <div>
                        <p className="text-xs font-medium text-[#B9D6B8]">
                          Tailored scoping
                        </p>
                        <p className="mt-2 font-display text-lg font-medium leading-[1.25] text-[#E9E7DE]">
                          Unsure which divisions fit your brief?
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#E9E7DE] group-hover:text-[#B9D6B8]">
                        <span>Start a project</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto bg-[#102A25] text-[#E9E7DE] dark:bg-[#0B1F1B] sm:top-[72px] lg:hidden"
            >
              <nav
                aria-label="Mobile navigation"
                className="mx-auto flex min-h-full max-w-lg flex-col justify-between px-4 pt-5 pb-[max(2.25rem,env(safe-area-inset-bottom))] sm:px-6"
              >
                <div>
                  <div className="border-b border-[#E9E7DE]/14 pb-5">
                    <Link
                      href="/start-a-project"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#E9E7DE] px-5 py-3 text-sm font-medium text-[#102A25] transition-colors hover:bg-[#B9D6B8]"
                    >
                      <span>Start a project</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <ul className="divide-y divide-[#E9E7DE]/12 py-2">
                    <li>
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className={cn(
                          'flex min-h-[54px] w-full items-center justify-between py-3 text-left font-display text-[1.45rem] font-medium transition-colors',
                          isActive('/services')
                            ? 'text-[#B9D6B8]'
                            : 'text-[#E9E7DE]'
                        )}
                      >
                        <span>Services</span>
                        <ChevronDown
                          className={cn(
                            'h-5 w-5 text-[#C5A46D] transition-transform duration-200',
                            mobileServicesOpen && 'rotate-180'
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-1 pb-4 pl-1">
                              <Link
                                href="/services"
                                onClick={() => setMobileOpen(false)}
                                className="flex min-h-[40px] items-center justify-between py-1.5 text-sm font-medium text-[#B9D6B8]"
                              >
                                <span>Services overview</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                              {SERVICE_NAV_ITEMS.map((service) => (
                                <Link
                                  key={service.href}
                                  href={service.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={cn(
                                    'flex min-h-[44px] items-baseline justify-between gap-3 border-t border-[#E9E7DE]/8 py-2.5 text-sm transition-colors',
                                    isActive(service.href)
                                      ? 'text-[#B9D6B8]'
                                      : 'text-[#E9E7DE]/86 hover:text-[#E9E7DE]'
                                  )}
                                >
                                  <span>
                                    <span className="ea-num mr-2 text-xs text-[#C5A46D]">
                                      {service.number}
                                    </span>
                                    <span className="font-medium">
                                      {service.division}
                                    </span>
                                    <span className="block pl-6 text-xs text-[#E9E7DE]/62">
                                      {service.title}
                                    </span>
                                  </span>
                                  <ArrowUpRight
                                    className="h-3.5 w-3.5 shrink-0 self-center text-[#C5A46D]/70"
                                    aria-hidden="true"
                                  />
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>

                    {PRIMARY_NAV.filter((i) => !i.hasDropdown).map((item) => {
                      const active = isActive(item.href);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              'flex min-h-[54px] items-center justify-between py-3 font-display text-[1.45rem] font-medium transition-colors',
                              active ? 'text-[#B9D6B8]' : 'text-[#E9E7DE]'
                            )}
                          >
                            <span>{item.label}</span>
                            <ArrowUpRight
                              className={cn(
                                'h-4 w-4',
                                active ? 'text-[#B9D6B8]' : 'text-[#C5A46D]'
                              )}
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-4 border-t border-[#E9E7DE]/14 pt-5">
                    <p className="mb-3 text-xs font-medium tracking-[0.06em] text-[#B9D6B8]">
                      More
                    </p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                      {SECONDARY_NAV.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'flex min-h-[44px] items-center text-sm transition-colors',
                            isActive(item.href)
                              ? 'font-medium text-[#B9D6B8]'
                              : 'text-[#E9E7DE]/82 hover:text-[#B9D6B8]'
                          )}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Mobile Drawer Footer */}
                <div className="mt-8 space-y-4 border-t border-[#E9E7DE]/14 pt-5">
                  <ThemeToggle
                    variant="labelled"
                    surface="dark"
                    className="w-full"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#E9E7DE]/68">
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="underline underline-offset-4 hover:text-[#B9D6B8]"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>
                    <span>Nigeria · Worldwide</span>
                  </div>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Subtle backdrop scrim while mega-menu is open */}
      <AnimatePresence>
        {servicesOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeServicesNow}
            className="fixed inset-0 z-40 hidden bg-[#102A25]/45 backdrop-blur-[1px] lg:block"
          />
        )}
      </AnimatePresence>
    </>
  );
}
