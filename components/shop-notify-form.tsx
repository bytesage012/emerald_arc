'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Loader2 } from 'lucide-react';
import { extractFieldErrors, shopNotifySchema } from '@/lib/validation';
import type { FormApiStatus } from '@/lib/types';
import {
  FieldError,
  FieldLabel,
  FormStatusPanel,
  HoneypotField,
  inputBaseClasses,
} from './form-fields';

export function ShopNotifyForm() {
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiStatus, setApiStatus] = useState<FormApiStatus | null>(null);

  const summaryText = `SHOP LAUNCH NOTIFICATION\nEmail: ${email}\nInterest area: ${interest}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiStatus(null);

    const parsed = shopNotifySchema.safeParse({
      email,
      interest,
      consent,
      website,
    });

    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/shop-notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as FormApiStatus;
      setApiStatus(data);
    } catch {
      setApiStatus({
        status: 'error',
        message: 'Network error during submission. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (apiStatus && (apiStatus.status === 'unconfigured' || apiStatus.status === 'delivered')) {
    return (
      <FormStatusPanel
        status={apiStatus}
        summaryText={summaryText}
        onReset={() => setApiStatus(null)}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <HoneypotField value={website} onChange={setWebsite} />
      {apiStatus?.status === 'error' && <FormStatusPanel status={apiStatus} />}

      <div>
        <FieldLabel htmlFor="shop-email" required>
          Email address
        </FieldLabel>
        <input
          id="shop-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputBaseClasses(Boolean(fieldErrors.email))}
          placeholder="you@domain.com"
        />
        <FieldError id="shop-email-error" message={fieldErrors.email} />
      </div>

      <div>
        <FieldLabel htmlFor="shop-interest" required>
          Which future release interests you most?
        </FieldLabel>
        <select
          id="shop-interest"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className={inputBaseClasses(Boolean(fieldErrors.interest))}
        >
          <option value="">Select category</option>
          <option value="Brand & editorial templates">Brand &amp; editorial templates</option>
          <option value="UI/UX & Figma systems">UI/UX &amp; Figma systems</option>
          <option value="Strategy & discovery guides">Strategy &amp; discovery guides</option>
          <option value="All future releases">All future releases</option>
        </select>
        <FieldError id="shop-interest-error" message={fieldErrors.interest} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#202923] dark:text-[#E9E7DE]/82">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#102A25] dark:accent-[#B9D6B8]"
          />
          <span>
            Send me a single email when the Emerald Arc Shop opens. See our{' '}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-[#102A25] dark:hover:text-[#B9D6B8]">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <FieldError id="shop-consent-error" message={fieldErrors.consent} />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#102A25] px-6 text-sm font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36] disabled:opacity-60 sm:w-auto dark:bg-[#E9E7DE] dark:text-[#102A25] dark:hover:bg-[#B9D6B8]"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Registering...</span>
          </>
        ) : (
          <>
            <span>Tell me when they launch</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
