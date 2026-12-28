'use client';

import { useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Info } from 'lucide-react';
import type { FormApiStatus } from '@/lib/types';
import { SITE_CONFIG } from '@/lib/config';
import { cn } from '@/lib/utils';

export function FieldLabel({
  htmlFor,
  children,
  required = false,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-sm font-medium text-[#102A25]"
    >
      {children}
      {required && (
        <span className="ml-1 text-[#3F4B44]" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

export function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#7A271A]"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

export const inputBaseClasses = (hasError?: boolean) =>
  cn(
    'min-h-[46px] w-full border bg-[#E9E7DE] px-3.5 py-2.5 text-sm text-[#102A25] placeholder:text-[#3F4B44]/65 transition-colors focus:border-[#102A25] focus:outline-none',
    hasError ? 'border-[#7A271A]' : 'border-[#102A25]/24'
  );

export function HoneypotField({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div aria-hidden="true" className="hidden">
      <label htmlFor="company-website-hp">Leave blank</label>
      <input
        id="company-website-hp"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export function FormStatusPanel({
  status,
  summaryText,
  onReset,
}: {
  status: FormApiStatus;
  summaryText?: string;
  onReset?: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  if (status.status === 'delivered') {
    return (
      <div
        role="status"
        className="border border-[#102A25]/25 bg-[#102A25] p-6 text-[#E9E7DE] md:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-[#B9D6B8]"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-display text-xl font-medium text-[#E9E7DE]">
              Submission received
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#E9E7DE]/82">
              {status.message} Reference ID:{' '}
              <span className="ea-num font-medium text-[#B9D6B8]">
                {status.referenceId}
              </span>
            </p>
            {onReset && (
              <button
                type="button"
                onClick={onReset}
                className="mt-5 inline-flex min-h-[40px] items-center border border-[#E9E7DE]/35 px-4 text-xs font-medium text-[#E9E7DE] hover:border-[#E9E7DE]"
              >
                Send another submission
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (status.status === 'unconfigured') {
    const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
      `Enquiry [${status.referenceId}]`
    )}${summaryText ? `&body=${encodeURIComponent(summaryText)}` : ''}`;

    return (
      <div
        role="status"
        className="border border-[#102A25]/28 bg-[#E2DFD5] p-6 text-[#102A25] md:p-8"
      >
        <div className="flex items-start gap-3">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-[#102A25]"
            aria-hidden="true"
          />
          <div className="w-full">
            <h3 className="font-display text-xl font-medium text-[#102A25]">
              Brief validated — delivery not yet configured
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#202923]/90">
              {status.message}
            </p>
            <p className="ea-num mt-2 text-xs text-[#3F4B44]">
              Validation reference: {status.referenceId}
            </p>

            <div className="mt-4 border-t border-[#102A25]/15 pt-4">
              <p className="text-xs font-medium text-[#102A25]">
                Required server configuration to enable live delivery:
              </p>
              <p className="mt-1 font-mono text-xs text-[#3F4B44]">
                {status.requiredEnv.join(' · ')}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {summaryText && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#102A25] px-4 text-xs font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied brief summary
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy brief summary
                    </>
                  )}
                </button>
              )}
              <a
                href={mailtoHref}
                className="inline-flex min-h-[42px] items-center border border-[#102A25]/35 px-4 text-xs font-medium text-[#102A25] transition-colors hover:border-[#102A25]"
              >
                Open in email client
              </a>
              {onReset && (
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex min-h-[42px] items-center px-2 text-xs font-medium text-[#3F4B44] underline underline-offset-4 hover:text-[#102A25]"
                >
                  Edit details
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="border border-[#7A271A]/35 bg-[#7A271A]/5 p-5 text-[#7A271A]"
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p className="text-sm font-medium">{status.message}</p>
      </div>
    </div>
  );
}
