'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';

const CONSENT_KEY = 'ea_cookie_consent_v1';
const CONSENT_EVENT = 'ea:cookie-consent-changed';

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  decidedAt: string;
}

function subscribeConsent(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getConsentSnapshot(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot(): string | null {
  return 'SSR_PENDING';
}

function parsePreferences(raw: string | null): CookiePreferences | null {
  if (!raw || raw === 'SSR_PENDING') return null;
  try {
    const parsed = JSON.parse(raw) as CookiePreferences;
    if (parsed && typeof parsed.analytics === 'boolean') return parsed;
    return null;
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const raw = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerSnapshot
  );
  const hydrated = raw !== 'SSR_PENDING';
  const prefs = parsePreferences(raw);

  const [panelOpen, setPanelOpen] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(false);
  const [draftMarketing, setDraftMarketing] = useState(false);

  useEffect(() => {
    const onOpenSettings = () => {
      const current = parsePreferences(getConsentSnapshot());
      setDraftAnalytics(Boolean(current?.analytics));
      setDraftMarketing(Boolean(current?.marketing));
      setPanelOpen(true);
    };
    window.addEventListener('ea:open-cookie-settings', onOpenSettings);
    return () =>
      window.removeEventListener('ea:open-cookie-settings', onOpenSettings);
  }, []);

  const persist = (analytics: boolean, marketing: boolean) => {
    const next: CookiePreferences = {
      essential: true,
      analytics,
      marketing,
      decidedAt: new Date().toISOString(),
    };
    setDraftAnalytics(analytics);
    setDraftMarketing(marketing);
    setPanelOpen(false);
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  if (!hydrated) return null;

  const showBanner = prefs === null && !panelOpen;
  const allowPlausible =
    Boolean(prefs?.analytics) && SITE_CONFIG.plausibleDomain.length > 0;

  return (
    <>
      {allowPlausible && (
        <Script
          defer
          data-domain={SITE_CONFIG.plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}

      {showBanner && (
        <div
          role="region"
          aria-label="Cookie preferences"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E9E7DE]/20 bg-[#102A25] pb-[env(safe-area-inset-bottom)] text-[#E9E7DE] dark:bg-[#061310]"
        >
          <div className="ea-container flex flex-col gap-2 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-3">
            <p className="text-[11px] leading-snug text-[#E9E7DE]/88 sm:max-w-xl sm:text-xs">
              We use essential cookies, and with your permission analytics
              cookies to improve this site.{' '}
              <Link
                href="/cookies"
                className="underline underline-offset-4 hover:text-[#B9D6B8]"
              >
                Cookie Policy
              </Link>
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => persist(true, true)}
                className="min-h-[34px] flex-1 whitespace-nowrap bg-[#E9E7DE] px-3 text-[11px] font-medium text-[#102A25] transition-colors hover:bg-[#B9D6B8] sm:min-h-[36px] sm:flex-none sm:px-3.5 sm:text-xs"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => persist(false, false)}
                className="min-h-[34px] flex-1 whitespace-nowrap border border-[#E9E7DE]/30 px-2.5 text-[11px] font-medium text-[#E9E7DE] transition-colors hover:bg-[#E9E7DE]/10 sm:min-h-[36px] sm:flex-none sm:px-3 sm:text-xs"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraftAnalytics(false);
                  setDraftMarketing(false);
                  setPanelOpen(true);
                }}
                className="min-h-[34px] flex-1 whitespace-nowrap border border-[#E9E7DE]/30 px-2.5 text-[11px] font-medium text-[#E9E7DE] transition-colors hover:border-[#E9E7DE] sm:min-h-[36px] sm:flex-none sm:px-3 sm:text-xs"
              >
                Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {panelOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#102A25]/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-dialog-title"
        >
          <div className="max-h-[90svh] w-full max-w-lg overflow-y-auto border border-[#102A25]/20 bg-[#E9E7DE] p-5 text-[#202923] dark:border-[#E9E7DE]/18 dark:bg-[#0D221E] dark:text-[#E9E7DE] sm:p-6 md:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#102A25]/15 pb-4 dark:border-[#E9E7DE]/14">
              <div>
                <h2
                  id="cookie-dialog-title"
                  className="font-display text-xl font-medium text-[#102A25] dark:text-[#E9E7DE]"
                >
                  Cookie Preferences
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#3F4B44] dark:text-[#E9E7DE]/72">
                  Choose which optional storage categories you allow. Changes
                  take effect immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                aria-label="Close cookie preferences"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#102A25]/20 text-[#102A25] hover:bg-[#102A25]/5 dark:border-[#E9E7DE]/22 dark:text-[#E9E7DE] dark:hover:bg-[#E9E7DE]/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="divide-y divide-[#102A25]/12 py-2 dark:divide-[#E9E7DE]/12">
              <div className="flex items-start justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-medium text-[#102A25] dark:text-[#E9E7DE]">
                    Essential cookies
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3F4B44] dark:text-[#E9E7DE]/72">
                    Required for security, basic site operation, and saving your
                    privacy choice. Always active.
                  </p>
                </div>
                <span className="shrink-0 text-xs font-medium text-[#102A25] dark:text-[#B9D6B8]">
                  Required
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-medium text-[#102A25] dark:text-[#E9E7DE]">
                    Analytics
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3F4B44] dark:text-[#E9E7DE]/72">
                    Helps us understand which pages and service guides are most
                    useful. Off until you opt in.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draftAnalytics}
                  onChange={(e) => setDraftAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#102A25] dark:accent-[#B9D6B8]"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-medium text-[#102A25] dark:text-[#E9E7DE]">
                    Marketing &amp; campaign attribution
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3F4B44] dark:text-[#E9E7DE]/72">
                    Supports future optional campaign measurement when enabled.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draftMarketing}
                  onChange={(e) => setDraftMarketing(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#102A25] dark:accent-[#B9D6B8]"
                />
              </label>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-end gap-3 border-t border-[#102A25]/15 pt-5 dark:border-[#E9E7DE]/14">
              <button
                type="button"
                onClick={() => persist(false, false)}
                className="min-h-[42px] border border-[#102A25]/30 px-4 text-xs font-medium text-[#102A25] hover:border-[#102A25] dark:border-[#E9E7DE]/28 dark:text-[#E9E7DE] dark:hover:border-[#E9E7DE]"
              >
                Reject non-essential
              </button>
              <button
                type="button"
                onClick={() => persist(draftAnalytics, draftMarketing)}
                className="min-h-[42px] bg-[#102A25] px-5 text-xs font-medium text-[#E9E7DE] hover:bg-[#1B3D36] dark:bg-[#E9E7DE] dark:text-[#102A25] dark:hover:bg-[#B9D6B8]"
              >
                Save preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function CookieSettingsButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('ea:open-cookie-settings'))}
      className={className}
    >
      Manage cookie preferences
    </button>
  );
}
