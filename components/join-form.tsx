'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Loader2 } from 'lucide-react';
import {
  extractFieldErrors,
  freelancerApplicationSchema,
} from '@/lib/validation';
import type { FormApiStatus } from '@/lib/types';
import {
  FieldError,
  FieldLabel,
  FormStatusPanel,
  HoneypotField,
  inputBaseClasses,
} from './form-fields';

export function JoinForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState('');
  const [location, setLocation] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [availability, setAvailability] = useState('');
  const [skills, setSkills] = useState('');
  const [rates, setRates] = useState('');
  const [introduction, setIntroduction] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [apiStatus, setApiStatus] = useState<FormApiStatus | null>(null);

  const summaryText = `FREELANCER APPLICATION\nName: ${fullName}\nEmail: ${email}\nDiscipline: ${discipline}\nLocation/TZ: ${location}\nPortfolio: ${portfolioUrl}\nSkills: ${skills || '—'}\nRates: ${rates || '—'}\nAvailability: ${availability}\n\nIntroduction:\n${introduction}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiStatus(null);

    const parsed = freelancerApplicationSchema.safeParse({
      fullName,
      email,
      discipline,
      location,
      portfolioUrl,
      availability,
      skills,
      rates,
      introduction,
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
      const res = await fetch('/api/join', {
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
          <FieldLabel htmlFor="join-name" required>
            Full name
          </FieldLabel>
          <input
            id="join-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputBaseClasses(Boolean(fieldErrors.fullName))}
            placeholder="Your name"
          />
          <FieldError id="join-name-error" message={fieldErrors.fullName} />
        </div>
        <div>
          <FieldLabel htmlFor="join-email" required>
            Email address
          </FieldLabel>
          <input
            id="join-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputBaseClasses(Boolean(fieldErrors.email))}
            placeholder="you@domain.com"
          />
          <FieldError id="join-email-error" message={fieldErrors.email} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="join-discipline" required>
            Primary discipline
          </FieldLabel>
          <select
            id="join-discipline"
            value={discipline}
            onChange={(e) => setDiscipline(e.target.value)}
            className={inputBaseClasses(Boolean(fieldErrors.discipline))}
          >
            <option value="">Select discipline</option>
            <option value="Brand & Graphic Design">Brand &amp; Graphic Design</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Frontend / Full-Stack Engineering">Frontend / Full-Stack Engineering</option>
            <option value="Copywriting & Strategy">Copywriting &amp; Strategy</option>
            <option value="Digital Marketing & SEO">Digital Marketing &amp; SEO</option>
            <option value="Video Editing & Motion">Video Editing &amp; Motion</option>
          </select>
          <FieldError id="join-discipline-error" message={fieldErrors.discipline} />
        </div>
        <div>
          <FieldLabel htmlFor="join-location" required>
            City &amp; time zone
          </FieldLabel>
          <input
            id="join-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={inputBaseClasses(Boolean(fieldErrors.location))}
            placeholder="e.g. London (GMT/BST)"
          />
          <FieldError id="join-location-error" message={fieldErrors.location} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="join-portfolio" required>
            Portfolio, GitHub, or reel link
          </FieldLabel>
          <input
            id="join-portfolio"
            type="url"
            value={portfolioUrl}
            onChange={(e) => setPortfolioUrl(e.target.value)}
            className={inputBaseClasses(Boolean(fieldErrors.portfolioUrl))}
            placeholder="https://yourportfolio.com"
          />
          <FieldError id="join-portfolio-error" message={fieldErrors.portfolioUrl} />
        </div>
        <div>
          <FieldLabel htmlFor="join-availability" required>
            Typical availability
          </FieldLabel>
          <select
            id="join-availability"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className={inputBaseClasses(Boolean(fieldErrors.availability))}
          >
            <option value="">Select availability</option>
            <option value="Available for project sprints">Available for project sprints</option>
            <option value="Part-time ongoing (1–2 days/week)">Part-time ongoing (1–2 days/week)</option>
            <option value="Full-time contract windows">Full-time contract windows</option>
            <option value="Open for future rosters">Open for future rosters</option>
          </select>
          <FieldError id="join-availability-error" message={fieldErrors.availability} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <FieldLabel htmlFor="join-skills">Skills &amp; tools (optional)</FieldLabel>
          <input
            id="join-skills"
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className={inputBaseClasses(false)}
            placeholder="e.g. Figma, Next.js, Tailwind, After Effects"
          />
        </div>
        <div>
          <FieldLabel htmlFor="join-rates">Typical rates (optional)</FieldLabel>
          <input
            id="join-rates"
            type="text"
            value={rates}
            onChange={(e) => setRates(e.target.value)}
            className={inputBaseClasses(false)}
            placeholder="e.g. Day rate or project range + currency"
          />
        </div>
      </div>

      <div>
        <FieldLabel htmlFor="join-intro" required>
          Short introduction
        </FieldLabel>
        <textarea
          id="join-intro"
          rows={4}
          value={introduction}
          onChange={(e) => setIntroduction(e.target.value)}
          className={inputBaseClasses(Boolean(fieldErrors.introduction))}
          placeholder="Tell us about the craft you care most about and the kind of work you enjoy collaborating on."
        />
        <FieldError id="join-intro-error" message={fieldErrors.introduction} />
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
            I consent to Emerald Arc Creative reviewing and keeping these
            details on file for relevant collaboration briefs per the{' '}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-[#102A25] dark:hover:text-[#B9D6B8]">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        <FieldError id="join-consent-error" message={fieldErrors.consent} />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#102A25] px-7 text-sm font-medium text-[#E9E7DE] transition-colors hover:bg-[#1B3D36] disabled:opacity-60 sm:w-auto dark:bg-[#E9E7DE] dark:text-[#102A25] dark:hover:bg-[#B9D6B8]"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending application...</span>
          </>
        ) : (
          <>
            <span>Send application</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
