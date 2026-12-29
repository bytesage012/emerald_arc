'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import {
  BUDGET_OPTIONS_BY_CURRENCY,
  CURRENCY_OPTIONS,
  extractFieldErrors,
  projectEnquirySchema,
  REFERRAL_OPTIONS,
  SERVICE_OPTIONS,
  SERVICE_SLUG_MAP,
  TIMELINE_OPTIONS,
  validateProjectStep,
  type CurrencyCode,
} from '@/lib/validation';
import type { FormApiStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  FieldError,
  FieldLabel,
  FormStatusPanel,
  HoneypotField,
  inputBaseClasses,
} from './form-fields';

const STEPS = [
  { id: 1, title: 'What do you need?' },
  { id: 2, title: 'About your business' },
  { id: 3, title: 'Budget & timing' },
  { id: 4, title: 'Your details' },
] as const;

type StepId = 1 | 2 | 3 | 4;

export function ProjectEnquiryForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState<StepId>(1);
  const [services, setServices] = useState<string[]>(() => {
    const param = searchParams.get('service');
    if (!param) return [];
    const mapped = SERVICE_SLUG_MAP[param];
    return mapped ? [mapped] : [];
  });
  const [projectGoal, setProjectGoal] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [sector, setSector] = useState('');
  const [companySummary, setCompanySummary] = useState('');
  const [currency, setCurrency] = useState<CurrencyCode>('NGN');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [idealStartDate, setIdealStartDate] = useState('');
  const [deadline, setDeadline] = useState('');
  const [notes, setNotes] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [referralSource, setReferralSource] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiStatus, setApiStatus] = useState<FormApiStatus | null>(null);

  const budgetOptions = BUDGET_OPTIONS_BY_CURRENCY[currency];

  const formSnapshot = {
    services,
    projectGoal,
    companyName,
    websiteUrl,
    sector,
    companySummary,
    currency,
    budget,
    timeline,
    idealStartDate,
    deadline,
    notes,
    fullName,
    role,
    email,
    phone,
    referralSource,
    consent,
    website,
  };

  const summaryText = [
    'EMERALD ARC CREATIVE — PROJECT BRIEF',
    `Services: ${services.join(', ') || '—'}`,
    `What success looks like: ${projectGoal}`,
    `Business: ${companyName} (${sector})`,
    `Website: ${websiteUrl || '—'}`,
    `About the business: ${companySummary}`,
    `Budget: ${budget} (${currency})`,
    `Timeline: ${timeline}`,
    `Ideal start date: ${idealStartDate || '—'}`,
    `Deadline: ${deadline || '—'}`,
    `Additional notes: ${notes || '—'}`,
    `Contact: ${fullName}${role ? ` (${role})` : ''} — ${email}${phone ? ` / ${phone}` : ''}`,
    `How did you hear about us: ${referralSource || '—'}`,
  ].join('\n');

  const toggleService = (service: string) => {
    setServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
    setFieldErrors((prev) => {
      if (!prev.services) return prev;
      const next = { ...prev };
      delete next.services;
      return next;
    });
  };

  const goNext = () => {
    const errors = validateProjectStep(step, formSnapshot);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setStep((prev) => Math.min(4, prev + 1) as StepId);
  };

  const goBack = () => {
    setFieldErrors({});
    setStep((prev) => Math.max(1, prev - 1) as StepId);
  };

  const jumpToStep = (target: StepId) => {
    if (target < step) {
      setFieldErrors({});
      setStep(target);
      return;
    }
    const errors = validateProjectStep(step, formSnapshot);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setStep(target);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiStatus(null);

    const parsed = projectEnquirySchema.safeParse(formSnapshot);
    if (!parsed.success) {
      const errors = extractFieldErrors(parsed.error);
      setFieldErrors(errors);
      if (errors.services || errors.projectGoal) setStep(1);
      else if (errors.companyName || errors.sector || errors.companySummary || errors.websiteUrl) setStep(2);
      else if (errors.budget || errors.timeline) setStep(3);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as FormApiStatus;

      if (data.status === 'delivered') {
        router.push(`/thank-you?ref=${encodeURIComponent(data.referenceId)}&type=project`);
        return;
      }

      if (data.status === 'error' && data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
      }
      setApiStatus(data);
    } catch {
      setApiStatus({
        status: 'error',
        message: 'A network error occurred while submitting your brief. Please try again.',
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
    <div>
      {/* Step Navigation & Progress Indicator */}
      <div className="mb-8 sm:mb-10">
        <div className="mb-3.5 flex items-center justify-between gap-2 text-xs text-[#3F4B44] dark:text-[#B9D6B8]/80">
          <span className="ea-num truncate font-medium text-[#102A25] dark:text-[#E9E7DE]">
            Step {step} of 4 — {STEPS[step - 1].title}
          </span>
          <span className="ea-num shrink-0">{step * 25}% complete</span>
        </div>

        <div className="h-[2px] w-full bg-[#102A25]/14 dark:bg-[#E9E7DE]/16">
          <div
            className="h-full bg-[#102A25] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] dark:bg-[#B9D6B8]"
            style={{ width: `${step * 25}%` }}
          />
        </div>

        <ol className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 sm:mt-5 sm:grid-cols-4">
          {STEPS.map((s) => {
            const isActive = step === s.id;
            const isCompleted = step > s.id;
            return (
              <li key={s.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => jumpToStep(s.id)}
                  className={cn(
                    'flex w-full min-w-0 items-center gap-1.5 border-t pt-2.5 text-left text-xs transition-colors',
                    isActive
                      ? 'border-[#102A25] font-medium text-[#102A25] dark:border-[#B9D6B8] dark:text-[#E9E7DE]'
                      : isCompleted
                        ? 'border-[#102A25]/45 text-[#102A25] dark:border-[#B9D6B8]/45 dark:text-[#E9E7DE]/88'
                        : 'border-[#102A25]/15 text-[#3F4B44] dark:border-[#E9E7DE]/15 dark:text-[#E9E7DE]/55'
                  )}
                >
                  <span className="ea-num shrink-0">0{s.id}.</span>
                  <span className="truncate">{s.title}</span>
                  {isCompleted && (
                    <Check
                      className="ml-auto h-3.5 w-3.5 shrink-0 text-[#102A25] dark:text-[#B9D6B8]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-8">
        <HoneypotField value={website} onChange={setWebsite} />

        {apiStatus?.status === 'error' && <FormStatusPanel status={apiStatus} />}

        {/* Step 1: Services */}
        {step === 1 && (
          <div className="space-y-7">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25] dark:text-[#E9E7DE]">
                What do you need?
              </h2>
              <p className="mt-2 text-sm text-[#3F4B44] dark:text-[#E9E7DE]/75">
                Select one or more areas — or choose &ldquo;Not sure yet&rdquo; if you want guidance.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3">
                {SERVICE_OPTIONS.map((option) => {
                  const selected = services.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleService(option)}
                      className={cn(
                        'flex min-h-[54px] w-full items-center justify-between gap-4 border px-4 py-3.5 text-left text-sm transition-colors',
                        selected
                          ? 'border-[#102A25] bg-[#102A25] font-medium text-[#E9E7DE] dark:border-[#B9D6B8] dark:bg-[#173A33] dark:text-[#E9E7DE]'
                          : 'border-[#102A25]/22 bg-transparent text-[#102A25] hover:border-[#102A25] dark:border-[#E9E7DE]/20 dark:text-[#E9E7DE] dark:hover:border-[#B9D6B8]'
                      )}
                    >
                      <span>{option}</span>
                      <span
                        className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center border',
                          selected
                            ? 'border-[#B9D6B8] bg-[#B9D6B8] text-[#102A25]'
                            : 'border-[#102A25]/35 dark:border-[#E9E7DE]/35'
                        )}
                        aria-hidden="true"
                      >
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
              <FieldError id="project-services-error" message={fieldErrors.services} />
            </div>

            <div>
              <FieldLabel htmlFor="project-goal" required>
                What would success look like?
              </FieldLabel>
              <textarea
                id="project-goal"
                rows={4}
                value={projectGoal}
                onChange={(e) => setProjectGoal(e.target.value)}
                aria-invalid={Boolean(fieldErrors.projectGoal)}
                className={inputBaseClasses(Boolean(fieldErrors.projectGoal))}
                placeholder="Example: A clearer brand identity and responsive website that helps visitors understand our offer and enquire."
              />
              <FieldError id="project-goal-error" message={fieldErrors.projectGoal} />
            </div>
          </div>
        )}

        {/* Step 2: Business information */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25] dark:text-[#E9E7DE]">
                Tell us about your organisation
              </h2>
              <p className="mt-2 text-sm text-[#3F4B44] dark:text-[#E9E7DE]/75">
                Concise context helps us tailor our response to your market.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="company-name" required>
                  Organisation or brand name
                </FieldLabel>
                <input
                  id="company-name"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.companyName)}
                  className={inputBaseClasses(Boolean(fieldErrors.companyName))}
                  placeholder="Organisation name"
                />
                <FieldError id="company-name-error" message={fieldErrors.companyName} />
              </div>

              <div>
                <FieldLabel htmlFor="company-sector" required>
                  Industry or sector
                </FieldLabel>
                <input
                  id="company-sector"
                  type="text"
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.sector)}
                  className={inputBaseClasses(Boolean(fieldErrors.sector))}
                  placeholder="e.g. Architecture, B2B SaaS, Retail"
                />
                <FieldError id="company-sector-error" message={fieldErrors.sector} />
              </div>
            </div>

            <div>
              <FieldLabel htmlFor="company-website">
                Current website URL (optional)
              </FieldLabel>
              <input
                id="company-website"
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                aria-invalid={Boolean(fieldErrors.websiteUrl)}
                className={inputBaseClasses(Boolean(fieldErrors.websiteUrl))}
                placeholder="https://example.com"
              />
              <FieldError id="company-website-error" message={fieldErrors.websiteUrl} />
            </div>

            <div>
              <FieldLabel htmlFor="company-summary" required>
                Brief description of what you do
              </FieldLabel>
              <textarea
                id="company-summary"
                rows={4}
                value={companySummary}
                onChange={(e) => setCompanySummary(e.target.value)}
                aria-invalid={Boolean(fieldErrors.companySummary)}
                className={inputBaseClasses(Boolean(fieldErrors.companySummary))}
                placeholder="Who you serve, what you offer, and what makes this project timely."
              />
              <FieldError id="company-summary-error" message={fieldErrors.companySummary} />
            </div>
          </div>
        )}

        {/* Step 3: Budget & timing */}
        {step === 3 && (
          <div className="space-y-7">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25] dark:text-[#E9E7DE]">
                Budget and timing
              </h2>
              <p className="mt-2 text-sm text-[#3F4B44] dark:text-[#E9E7DE]/75">
                Choose your preferred currency and a rough range so we can shape a realistic proposal.
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="project-currency" required>
                Currency
              </FieldLabel>
              <div className="flex flex-wrap gap-2.5">
                {CURRENCY_OPTIONS.map((code) => {
                  const active = currency === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setCurrency(code);
                        setBudget('');
                      }}
                      className={cn(
                        'min-h-[42px] border px-5 text-sm font-medium transition-colors',
                        active
                          ? 'border-[#102A25] bg-[#102A25] text-[#E9E7DE] dark:border-[#B9D6B8] dark:bg-[#E9E7DE] dark:text-[#102A25]'
                          : 'border-[#102A25]/22 text-[#102A25] hover:border-[#102A25] dark:border-[#E9E7DE]/20 dark:text-[#E9E7DE] dark:hover:border-[#B9D6B8]'
                      )}
                    >
                      {code}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <FieldLabel htmlFor="project-budget" required>
                Budget range ({currency})
              </FieldLabel>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {budgetOptions.map((option) => {
                  const active = budget === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setBudget(option);
                        setFieldErrors((prev) => {
                          const next = { ...prev };
                          delete next.budget;
                          return next;
                        });
                      }}
                      className={cn(
                        'min-h-[48px] border px-4 py-3 text-left text-sm transition-colors',
                        active
                          ? 'border-[#102A25] bg-[#102A25] font-medium text-[#E9E7DE] dark:border-[#B9D6B8] dark:bg-[#173A33] dark:text-[#E9E7DE]'
                          : 'border-[#102A25]/22 text-[#102A25] hover:border-[#102A25] dark:border-[#E9E7DE]/20 dark:text-[#E9E7DE] dark:hover:border-[#B9D6B8]'
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              <FieldError id="project-budget-error" message={fieldErrors.budget} />
            </div>

            <div>
              <FieldLabel htmlFor="project-timeline" required>
                Preferred starting timeframe
              </FieldLabel>
              <select
                id="project-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                aria-invalid={Boolean(fieldErrors.timeline)}
                className={inputBaseClasses(Boolean(fieldErrors.timeline))}
              >
                <option value="">Select a timeframe</option>
                {TIMELINE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <FieldError id="project-timeline-error" message={fieldErrors.timeline} />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="project-start-date">
                  Ideal start date (optional)
                </FieldLabel>
                <input
                  id="project-start-date"
                  type="date"
                  value={idealStartDate}
                  onChange={(e) => setIdealStartDate(e.target.value)}
                  className={inputBaseClasses(false)}
                />
              </div>
              <div>
                <FieldLabel htmlFor="project-deadline">
                  Deadline (optional)
                </FieldLabel>
                <input
                  id="project-deadline"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className={inputBaseClasses(false)}
                />
              </div>
            </div>

            <div>
              <FieldLabel htmlFor="project-notes">
                Any extra links or notes (optional)
              </FieldLabel>
              <textarea
                id="project-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={inputBaseClasses(false)}
                placeholder="Key launch dates, existing assets, or stakeholder constraints."
              />
            </div>
          </div>
        )}

        {/* Step 4: Contact & Review */}
        {step === 4 && (
          <div className="space-y-7">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25] dark:text-[#E9E7DE]">
                Your details &amp; brief review
              </h2>
              <p className="mt-2 text-sm text-[#3F4B44] dark:text-[#E9E7DE]/75">
                Confirm how to reach you and double-check your brief below.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="lead-name" required>
                  Full name
                </FieldLabel>
                <input
                  id="lead-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  className={inputBaseClasses(Boolean(fieldErrors.fullName))}
                  placeholder="Your name"
                />
                <FieldError id="lead-name-error" message={fieldErrors.fullName} />
              </div>

              <div>
                <FieldLabel htmlFor="lead-role">Role / title (optional)</FieldLabel>
                <input
                  id="lead-role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className={inputBaseClasses(false)}
                  placeholder="e.g. Founder, Marketing Director"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <FieldLabel htmlFor="lead-email" required>
                  Work email
                </FieldLabel>
                <input
                  id="lead-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.email)}
                  className={inputBaseClasses(Boolean(fieldErrors.email))}
                  placeholder="you@company.com"
                />
                <FieldError id="lead-email-error" message={fieldErrors.email} />
              </div>

              <div>
                <FieldLabel htmlFor="lead-phone">
                  Phone / WhatsApp (optional)
                </FieldLabel>
                <input
                  id="lead-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputBaseClasses(false)}
                  placeholder="Include country code if preferred"
                />
              </div>
            </div>

            <div>
              <FieldLabel htmlFor="lead-referral">
                How did you hear about us? (optional)
              </FieldLabel>
              <select
                id="lead-referral"
                value={referralSource}
                onChange={(e) => setReferralSource(e.target.value)}
                className={inputBaseClasses(false)}
              >
                <option value="">Select an option</option>
                {REFERRAL_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {/* Brief Summary Review */}
            <div className="border-t border-b border-[#102A25]/18 py-6 dark:border-[#E9E7DE]/16">
              <p className="text-xs font-medium tracking-[0.05em] text-[#3F4B44] dark:text-[#B9D6B8]/85">
                Summary review
              </p>
              <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#3F4B44] dark:text-[#E9E7DE]/65">Services selected</dt>
                  <dd className="mt-1 font-medium text-[#102A25] dark:text-[#E9E7DE]">
                    {services.map((s) => s.split(' — ')[0]).join(', ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#3F4B44] dark:text-[#E9E7DE]/65">Business</dt>
                  <dd className="mt-1 font-medium text-[#102A25] dark:text-[#E9E7DE]">
                    {companyName} ({sector})
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#3F4B44] dark:text-[#E9E7DE]/65">Budget indication</dt>
                  <dd className="mt-1 font-medium text-[#102A25] dark:text-[#E9E7DE]">
                    {budget} ({currency})
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#3F4B44] dark:text-[#E9E7DE]/65">Target start</dt>
                  <dd className="mt-1 font-medium text-[#102A25] dark:text-[#E9E7DE]">
                    {idealStartDate || timeline}
                  </dd>
                </div>
              </dl>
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
                  I agree that Emerald Arc may use these details to respond to
                  my enquiry, as described in the{' '}
                  <Link
                    href="/privacy"
                    className="underline underline-offset-4 hover:text-[#102A25] dark:hover:text-[#B9D6B8]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              <FieldError id="lead-consent-error" message={fieldErrors.consent} />
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-col-reverse gap-3 border-t border-[#102A25]/15 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between dark:border-[#E9E7DE]/15">
          {step > 1 ? (
            <button
              type="button"
              onClick={goBack}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#102A25]/30 px-5 text-sm font-medium text-[#102A25] transition-colors hover:border-[#102A25] sm:w-auto dark:border-[#E9E7DE]/26 dark:text-[#E9E7DE] dark:hover:border-[#E9E7DE]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>
          ) : (
            <span className="text-center text-xs text-[#3F4B44] sm:text-left dark:text-[#B9D6B8]/75">
              Four short steps. A rough idea is enough.
            </span>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#102A25] px-7 text-sm font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36] sm:w-auto dark:bg-[#E9E7DE] dark:text-[#102A25] dark:hover:bg-[#B9D6B8]"
            >
              <span>Next step</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#102A25] px-7 text-sm font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36] disabled:opacity-60 sm:w-auto dark:bg-[#E9E7DE] dark:text-[#102A25] dark:hover:bg-[#B9D6B8]"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send my project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
