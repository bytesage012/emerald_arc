'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { extractFieldErrors, partnerEnquirySchema } from '@/lib/validation';
import type { FormApiStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  FieldError,
  FieldLabel,
  FormStatusPanel,
  HoneypotField,
  inputBaseClasses,
} from './form-fields';

const DISCIPLINES = [
  'Brand Identity & Print',
  'Web Development (Next.js / TypeScript)',
  'UI/UX & Design Systems',
  'Digital Marketing & SEO',
  'Video Editing & Motion Graphics',
] as const;

export function PartnerForm() {
  const [agencyName, setAgencyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [disciplines, setDisciplines] = useState<string[]>([]);
  const [engagementModel, setEngagementModel] = useState('');
  const [brief, setBrief] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiStatus, setApiStatus] = useState<FormApiStatus | null>(null);

  const toggleDiscipline = (item: string) => {
    setDisciplines((prev) =>
      prev.includes(item) ? prev.filter((d) => d !== item) : [...prev, item]
    );
  };

  const summaryText = `WHITE-LABEL PARTNERSHIP ENQUIRY\nAgency: ${agencyName}\nContact: ${contactName} (${email})\nWebsite: ${websiteUrl || '—'}\nDisciplines: ${disciplines.join(', ')}\nModel: ${engagementModel}\n\nOverview:\n${brief}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiStatus(null);

    const parsed = partnerEnquirySchema.safeParse({
      agencyName,
      contactName,
      email,
      websiteUrl,
      disciplines,
      engagementModel,
      brief,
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
      const res = await fetch('/api/partners', {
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
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <HoneypotField value={website} onChange={setWebsite} />
      {apiStatus?.status === 'error' && <FormStatusPanel status={apiStatus} />}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="partner-agency" required>
            Agency or studio name
          </FieldLabel>
          <input
            id="partner-agency"
            type="text"
            value={agencyName}
            onChange={(e) => setAgencyName(e.target.value)}
            className={inputBaseClasses(Boolean(fieldErrors.agencyName))}
            placeholder="Studio name"
          />
          <FieldError id="partner-agency-error" message={fieldErrors.agencyName} />
        </div>
        <div>
          <FieldLabel htmlFor="partner-contact" required>
            Your name
          </FieldLabel>
          <input
            id="partner-contact"
            type="text"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className={inputBaseClasses(Boolean(fieldErrors.contactName))}
            placeholder="Full name"
          />
          <FieldError id="partner-contact-error" message={fieldErrors.contactName} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="partner-email" required>
            Work email
          </FieldLabel>
          <input
            id="partner-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputBaseClasses(Boolean(fieldErrors.email))}
            placeholder="you@studio.com"
          />
          <FieldError id="partner-email-error" message={fieldErrors.email} />
        </div>
        <div>
          <FieldLabel htmlFor="partner-website">Agency website (optional)</FieldLabel>
          <input
            id="partner-website"
            type="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            className={inputBaseClasses(Boolean(fieldErrors.websiteUrl))}
            placeholder="https://studio.com"
          />
          <FieldError id="partner-website-error" message={fieldErrors.websiteUrl} />
        </div>
      </div>

      <div>
        <FieldLabel htmlFor="partner-disciplines" required>
          Disciplines needed
        </FieldLabel>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {DISCIPLINES.map((item) => {
            const active = disciplines.includes(item);
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => toggleDiscipline(item)}
                className={cn(
                  'flex min-h-[46px] items-center justify-between gap-3 border px-3.5 py-2.5 text-left text-xs transition-colors',
                  active
                    ? 'border-[#102A25] bg-[#102A25] font-medium text-[#E9E7DE] dark:border-[#B9D6B8] dark:bg-[#173A33] dark:text-[#E9E7DE]'
                    : 'border-[#102A25]/24 text-[#102A25] hover:border-[#102A25] dark:border-[#E9E7DE]/20 dark:text-[#E9E7DE] dark:hover:border-[#B9D6B8]'
                )}
              >
                <span>{item}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#B9D6B8]" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
        <FieldError id="partner-disciplines-error" message={fieldErrors.disciplines} />
      </div>

      <div>
        <FieldLabel htmlFor="partner-model" required>
          Preferred collaboration model
        </FieldLabel>
        <select
          id="partner-model"
          value={engagementModel}
          onChange={(e) => setEngagementModel(e.target.value)}
          className={inputBaseClasses(Boolean(fieldErrors.engagementModel))}
        >
          <option value="">Select model</option>
          <option value="Project-by-project overflow">Project-by-project overflow</option>
          <option value="Dedicated monthly capacity">Dedicated monthly capacity</option>
          <option value="Co-branded specialist delivery">Co-branded specialist delivery</option>
          <option value="Exploratory conversation">Exploratory conversation</option>
        </select>
        <FieldError id="partner-model-error" message={fieldErrors.engagementModel} />
      </div>

      <div>
        <FieldLabel htmlFor="partner-brief" required>
          Typical project overview
        </FieldLabel>
        <textarea
          id="partner-brief"
          rows={4}
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          className={inputBaseClasses(Boolean(fieldErrors.brief))}
          placeholder="Outline the kinds of client projects you deliver and where Emerald Arc can support."
        />
        <FieldError id="partner-brief-error" message={fieldErrors.brief} />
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
            I agree to Emerald Arc Creative responding regarding a partnership
            in line with the{' '}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-[#102A25] dark:hover:text-[#B9D6B8]">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <FieldError id="partner-consent-error" message={fieldErrors.consent} />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#102A25] px-7 text-sm font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36] disabled:opacity-60 sm:w-auto dark:bg-[#E9E7DE] dark:text-[#102A25] dark:hover:bg-[#B9D6B8]"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Submitting...</span>
          </>
        ) : (
          <>
            <span>Discuss a partnership</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
