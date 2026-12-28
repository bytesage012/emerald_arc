'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  extractFieldErrors,
  projectEnquirySchema,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  validateProjectStep,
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
  { id: 1, title: 'Services' },
  { id: 2, title: 'Business' },
  { id: 3, title: 'Scope & timing' },
  { id: 4, title: 'Contact & review' },
] as const;

type StepId = 1 | 2 | 3 | 4;

export function ProjectEnquiryForm() {
  const router = useRouter();
  const [step, setStep] = useState<StepId>(1);
  const [services, setServices] = useState<string[]>([]);
  const [projectGoal, setProjectGoal] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [sector, setSector] = useState('');
  const [companySummary, setCompanySummary] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [notes, setNotes] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiStatus, setApiStatus] = useState<FormApiStatus | null>(null);

  const formSnapshot = {
    services,
    projectGoal,
    companyName,
    websiteUrl,
    sector,
    companySummary,
    budget,
    timeline,
    notes,
    fullName,
    role,
    email,
    phone,
    consent,
    website,
  };

  const summaryText = [
    'EMERALD ARC CREATIVE — PROJECT BRIEF',
    `Services: ${services.join(', ') || '—'}`,
    `Project goal: ${projectGoal}`,
    `Company: ${companyName} (${sector})`,
    `Website: ${websiteUrl || '—'}`,
    `Company summary: ${companySummary}`,
    `Budget: ${budget}`,
    `Timeline: ${timeline}`,
    `Additional notes: ${notes || '—'}`,
    `Contact: ${fullName}${role ? ` (${role})` : ''} — ${email}${phone ? ` / ${phone}` : ''}`,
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
      <div className="mb-10">
        <div className="mb-4 flex items-center justify-between text-xs text-[#3F4B44]">
          <span className="ea-num font-medium text-[#102A25]">
            Step {step} of 4 — {STEPS[step - 1].title}
          </span>
          <span className="ea-num">{step * 25}% complete</span>
        </div>

        <div className="h-[2px] w-full bg-[#102A25]/14">
          <div
            className="h-full bg-[#102A25] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${step * 25}%` }}
          />
        </div>

        <ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STEPS.map((s) => {
            const isActive = step === s.id;
            const isCompleted = step > s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => jumpToStep(s.id)}
                  className={cn(
                    'flex w-full items-center gap-2 border-t pt-2.5 text-left text-xs transition-colors',
                    isActive
                      ? 'border-[#102A25] font-medium text-[#102A25]'
                      : isCompleted
                        ? 'border-[#102A25]/45 text-[#102A25]'
                        : 'border-[#102A25]/15 text-[#3F4B44]'
                  )}
                >
                  <span className="ea-num">0{s.id}.</span>
                  <span className="truncate">{s.title}</span>
                  {isCompleted && (
                    <Check className="ml-auto h-3.5 w-3.5 shrink-0 text-[#102A25]" aria-hidden="true" />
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
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25]">
                Which Arc divisions do you need?
              </h2>
              <p className="mt-2 text-sm text-[#3F4B44]">
                Select one or more areas. You can adjust this with us later.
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
                          ? 'border-[#102A25] bg-[#102A25] font-medium text-[#E9E7DE]'
                          : 'border-[#102A25]/22 bg-transparent text-[#102A25] hover:border-[#102A25]'
                      )}
                    >
                      <span>{option}</span>
                      <span
                        className={cn(
                          'flex h-5 w-5 shrink-0 items-center justify-center border',
                          selected
                            ? 'border-[#B9D6B8] bg-[#B9D6B8] text-[#102A25]'
                            : 'border-[#102A25]/35'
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
                What are you hoping to achieve?
              </FieldLabel>
              <textarea
                id="project-goal"
                rows={4}
                value={projectGoal}
                onChange={(e) => setProjectGoal(e.target.value)}
                aria-invalid={Boolean(fieldErrors.projectGoal)}
                className={inputBaseClasses(Boolean(fieldErrors.projectGoal))}
                placeholder="Example: We are refreshing our visual identity and launching a clearer multi-page website before Q3."
              />
              <FieldError id="project-goal-error" message={fieldErrors.projectGoal} />
            </div>
          </div>
        )}

        {/* Step 2: Business information */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25]">
                Tell us about your organisation
              </h2>
              <p className="mt-2 text-sm text-[#3F4B44]">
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
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25]">
                Indicative budget &amp; timing
              </h2>
              <p className="mt-2 text-sm text-[#3F4B44]">
                Honest ranges help us recommend the right approach straight away.
              </p>
            </div>

            <div>
              <FieldLabel htmlFor="project-budget" required>
                Estimated budget range
              </FieldLabel>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {BUDGET_OPTIONS.map((option) => {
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
                          ? 'border-[#102A25] bg-[#102A25] font-medium text-[#E9E7DE]'
                          : 'border-[#102A25]/22 text-[#102A25] hover:border-[#102A25]'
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

            <div>
              <FieldLabel htmlFor="project-notes">
                Any deadlines, links, or notes (optional)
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
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#102A25]">
                Your details &amp; brief review
              </h2>
              <p className="mt-2 text-sm text-[#3F4B44]">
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

            {/* Brief Summary Review */}
            <div className="border-t border-b border-[#102A25]/18 py-6">
              <p className="text-xs font-medium tracking-[0.05em] text-[#3F4B44]">
                Summary review
              </p>
              <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#3F4B44]">Divisions selected</dt>
                  <dd className="mt-1 font-medium text-[#102A25]">
                    {services.map((s) => s.split(' — ')[0]).join(', ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#3F4B44]">Organisation</dt>
                  <dd className="mt-1 font-medium text-[#102A25]">
                    {companyName} ({sector})
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#3F4B44]">Budget indication</dt>
                  <dd className="mt-1 font-medium text-[#102A25]">{budget}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#3F4B44]">Target start</dt>
                  <dd className="mt-1 font-medium text-[#102A25]">{timeline}</dd>
                </div>
              </dl>
            </div>

            <div>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#202923]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#102A25]"
                />
                <span>
                  I confirm the details above are accurate and consent to
                  Emerald Arc Creative reviewing this brief in line with the{' '}
                  <Link
                    href="/privacy"
                    className="underline underline-offset-4 hover:text-[#102A25]"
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
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#102A25]/15 pt-6">
          {step > 1 ? (
            <button
              type="button"
              onClick={goBack}
              className="inline-flex min-h-[46px] items-center gap-2 border border-[#102A25]/30 px-5 text-sm font-medium text-[#102A25] transition-colors hover:border-[#102A25]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>
          ) : (
            <span className="text-xs text-[#3F4B44]">
              Takes roughly 2 minutes to complete.
            </span>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#102A25] px-7 text-sm font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36]"
            >
              <span>Next step</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#102A25] px-7 text-sm font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36] disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Validating &amp; submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit project brief</span>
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
