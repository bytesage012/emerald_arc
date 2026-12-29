'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Loader2 } from 'lucide-react';
import {
  contactFormSchema,
  extractFieldErrors,
} from '@/lib/validation';
import type { FormApiStatus } from '@/lib/types';
import { SITE_CONFIG } from '@/lib/config';
import {
  FieldError,
  FieldLabel,
  FormStatusPanel,
  HoneypotField,
  inputBaseClasses,
} from './form-fields';

export function ContactForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiStatus, setApiStatus] = useState<FormApiStatus | null>(null);

  const summaryText = `Name: ${name}\nEmail: ${email}\nCompany: ${company || '—'}\n\nMessage:\n${message}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiStatus(null);

    const parsed = contactFormSchema.safeParse({
      name,
      email,
      company,
      message,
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
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as FormApiStatus;

      if (data.status === 'delivered') {
        router.push(`/thank-you?ref=${encodeURIComponent(data.referenceId)}&type=contact`);
        return;
      }

      if (data.status === 'error' && data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }
      setApiStatus(data);
    } catch {
      setApiStatus({
        status: 'error',
        message: `Your message did not send. Please try again or email ${SITE_CONFIG.contactEmail}.`,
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
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <HoneypotField value={website} onChange={setWebsite} />

      {apiStatus?.status === 'error' && <FormStatusPanel status={apiStatus} />}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="contact-name" required>
            Full name
          </FieldLabel>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
            className={inputBaseClasses(Boolean(fieldErrors.name))}
            placeholder="Your name"
          />
          <FieldError id="contact-name-error" message={fieldErrors.name} />
        </div>

        <div>
          <FieldLabel htmlFor="contact-email" required>
            Email address
          </FieldLabel>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
            className={inputBaseClasses(Boolean(fieldErrors.email))}
            placeholder="you@company.com"
          />
          <FieldError id="contact-email-error" message={fieldErrors.email} />
        </div>
      </div>

      <div>
        <FieldLabel htmlFor="contact-company">Organisation (optional)</FieldLabel>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className={inputBaseClasses(false)}
          placeholder="Company or studio name"
        />
      </div>

      <div>
        <FieldLabel htmlFor="contact-message" required>
          Message
        </FieldLabel>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
          className={inputBaseClasses(Boolean(fieldErrors.message))}
          placeholder="Tell us briefly what you are working on or how we can help."
        />
        <FieldError id="contact-message-error" message={fieldErrors.message} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#202923] dark:text-[#E9E7DE]/84">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#102A25] dark:accent-[#B9D6B8]"
          />
          <span>
            I agree that Emerald Arc Creative may respond to this enquiry in
            accordance with the{' '}
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-[#102A25] dark:hover:text-[#B9D6B8]"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <FieldError id="contact-consent-error" message={fieldErrors.consent} />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#102A25] px-7 py-3 text-sm font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36] disabled:opacity-60 sm:w-auto dark:bg-[#E9E7DE] dark:text-[#102A25] dark:hover:bg-[#B9D6B8]"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending message...</span>
          </>
        ) : (
          <>
            <span>Send message</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
