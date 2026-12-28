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
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E9E7DE]/20 bg-[#102A25] text-[#E9E7DE]"
        >
          <div className="ea-container flex flex-col gap-2 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-3">
            <p className="text-[11px] leading-snug text-[#E9E7DE]/88 sm:text-xs sm:max-w-xl">
              Essential storage only until you opt in.{' '}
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
                onClick={() => {
                  setDraftAnalytics(false);
                  setDraftMarketing(false);
                  setPanelOpen(true);
                }}
                className="min-h-[32px] whitespace-nowrap border border-[#E9E7DE]/30 px-2.5 text-[11px] font-medium text-[#E9E7DE] transition-colors hover:border-[#E9E7DE] sm:min-h-[36px] sm:px-3 sm:text-xs"
              >
                Customise
              </button>
              <button
                type="button"
                onClick={() => persist(false, false)}
                className="min-h-[32px] whitespace-nowrap border border-[#E9E7DE]/30 px-2.5 text-[11px] font-medium text-[#E9E7DE] transition-colors hover:bg-[#E9E7DE]/10 sm:min-h-[36px] sm:px-3 sm:text-xs"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => persist(true, true)}
                className="min-h-[32px] whitespace-nowrap bg-[#E9E7DE] px-3 text-[11px] font-medium text-[#102A25] transition-colors hover:bg-[#B9D6B8] sm:min-h-[36px] sm:px-3.5 sm:text-xs"
              >
                Accept all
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
          <div className="w-full max-w-lg border border-[#102A25]/20 bg-[#E9E7DE] p-6 text-[#202923] md:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#102A25]/15 pb-4">
              <div>
                <h2
                  id="cookie-dialog-title"
                  className="font-display text-xl font-medium text-[#102A25]"
                >
                  Cookie Preferences
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#3F4B44]">
                  Choose which optional storage categories you allow. Changes
                  take effect immediately.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                aria-label="Close cookie preferences"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#102A25]/20 text-[#102A25] hover:bg-[#102A25]/5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="divide-y divide-[#102A25]/12 py-2">
              <div className="flex items-start justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-medium text-[#102A25]">
                    Essential cookies
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3F4B44]">
                    Required for security, basic site operation, and saving your
                    privacy choice. Always active.
                  </p>
                </div>
                <span className="shrink-0 text-xs font-medium text-[#102A25]">
                  Required
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-medium text-[#102A25]">
                    Analytics
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3F4B44]">
                    Helps us understand which pages and service guides are most
                    useful. Off until you opt in.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draftAnalytics}
                  onChange={(e) => setDraftAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#102A25]"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-4 py-4">
                <div>
                  <p className="text-sm font-medium text-[#102A25]">
                    Marketing &amp; campaign attribution
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3F4B44]">
                    Supports future optional campaign measurement when enabled.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draftMarketing}
                  onChange={(e) => setDraftMarketing(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#102A25]"
                />
              </label>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-end gap-3 border-t border-[#102A25]/15 pt-5">
              <button
                type="button"
                onClick={() => persist(false, false)}
                className="min-h-[40px] border border-[#102A25]/30 px-4 text-xs font-medium text-[#102A25] hover:border-[#102A25]"
              >
                Reject non-essential
              </button>
              <button
                type="button"
                onClick={() => persist(draftAnalytics, draftMarketing)}
                className="min-h-[40px] bg-[#102A25] px-5 text-xs font-medium text-[#E9E7DE] hover:bg-[#1B3D36]"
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
