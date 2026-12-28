import { z } from 'zod';

const safeUrlSchema = z
  .string()
  .trim()
  .max(300)
  .optional()
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        return false;
      }
    },
    { message: 'Please enter a valid web address starting with https:// or http://.' }
  );

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(180),
  company: z.string().trim().max(120).optional(),
  message: z
    .string()
    .trim()
    .min(12, 'Please share a brief note (at least 12 characters).')
    .max(4000, 'Message must be 4,000 characters or fewer.'),
  consent: z.literal(true, {
    message: 'Please confirm we may respond to your message.',
  }),
  website: z.string().max(0).optional(), // Honeypot field
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const SERVICE_OPTIONS = [
  'Arc Identity — Brand Identity & Graphic Design',
  'Arc Digital — Web & Software Development',
  'Arc Experience — UI/UX Design',
  'Arc Marketing — Digital Marketing & Social',
  'Arc Motion — Video, Content & Motion',
] as const;

export const BUDGET_OPTIONS = [
  'Under £5,000 (Focused sprint)',
  '£5,000 – £12,000',
  '£12,000 – £25,000',
  '£25,000 – £50,000',
  '£50,000+ (Multi-division programme)',
  'Not decided yet — seeking guidance',
] as const;

export const TIMELINE_OPTIONS = [
  'As soon as possible (within 2–4 weeks)',
  'Next 1–2 months',
  'This quarter',
  'Exploratory / later this year',
] as const;

export const projectEnquirySchema = z.object({
  // Step 1: Services
  services: z
    .array(z.string().trim().min(1).max(120))
    .min(1, 'Please select at least one service division.'),
  projectGoal: z
    .string()
    .trim()
    .min(10, 'Please briefly describe what you are looking to achieve.')
    .max(2000),

  // Step 2: Business information
  companyName: z
    .string()
    .trim()
    .min(2, 'Please enter your organisation or brand name.')
    .max(140),
  websiteUrl: safeUrlSchema,
  sector: z
    .string()
    .trim()
    .min(2, 'Please note your industry or sector.')
    .max(120),
  companySummary: z
    .string()
    .trim()
    .min(10, 'Please provide a short summary of what your business does.')
    .max(2000),

  // Step 3: Budget & timing
  budget: z.string().trim().min(1, 'Please select an indicative budget range.').max(120),
  timeline: z.string().trim().min(1, 'Please select a preferred timeline.').max(120),
  notes: z.string().trim().max(2000).optional(),

  // Step 4: Contact & consent
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(120),
  role: z.string().trim().max(120).optional(),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  phone: z.string().trim().max(40).optional(),
  consent: z.literal(true, {
    message: 'Please agree to our Privacy Policy before submitting your brief.',
  }),
  website: z.string().max(0).optional(), // Honeypot
});

export type ProjectEnquiryInput = z.infer<typeof projectEnquirySchema>;

export const partnerEnquirySchema = z.object({
  agencyName: z
    .string()
    .trim()
    .min(2, 'Please enter your agency or studio name.')
    .max(140),
  contactName: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid work email.').max(180),
  websiteUrl: safeUrlSchema,
  disciplines: z
    .array(z.string().trim().min(1).max(100))
    .min(1, 'Select at least one white-label discipline.'),
  engagementModel: z
    .string()
    .trim()
    .min(1, 'Select a preferred collaboration model.')
    .max(100),
  brief: z
    .string()
    .trim()
    .min(15, 'Please share a concise overview of your typical projects.')
    .max(3000),
  consent: z.literal(true, {
    message: 'Please confirm permission to reply regarding a partnership.',
  }),
  website: z.string().max(0).optional(),
});

export type PartnerEnquiryInput = z.infer<typeof partnerEnquirySchema>;

export const freelancerApplicationSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  discipline: z
    .string()
    .trim()
    .min(1, 'Please choose your primary discipline.')
    .max(100),
  location: z
    .string()
    .trim()
    .min(2, 'Please enter your city and time zone.')
    .max(120),
  portfolioUrl: z
    .string()
    .trim()
    .min(1, 'Please include a portfolio, GitHub, or reel link.')
    .max(300)
    .refine(
      (val) => {
        try {
          const parsed = new URL(val);
          return parsed.protocol === 'https:' || parsed.protocol === 'http:';
        } catch {
          return false;
        }
      },
      { message: 'Please enter a full URL starting with https:// or http://.' }
    ),
  availability: z
    .string()
    .trim()
    .min(1, 'Please select your typical availability.')
    .max(100),
  introduction: z
    .string()
    .trim()
    .min(20, 'Please write a short introduction (at least 20 characters).')
    .max(3000),
  consent: z.literal(true, {
    message: 'Please confirm we may retain your details for future opportunities.',
  }),
  website: z.string().max(0).optional(),
});

export type FreelancerApplicationInput = z.infer<
  typeof freelancerApplicationSchema
>;

export const shopNotifySchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  interest: z
    .string()
    .trim()
    .min(1, 'Please select which release area interests you most.')
    .max(100),
  consent: z.literal(true, {
    message: 'Please confirm you would like a single launch notification.',
  }),
  website: z.string().max(0).optional(),
});

export type ShopNotifyInput = z.infer<typeof shopNotifySchema>;

export function extractFieldErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!result[key]) {
      result[key] = issue.message;
    }
  }
  return result;
}

export function validateProjectStep(
  step: 1 | 2 | 3 | 4,
  data: Partial<Omit<ProjectEnquiryInput, 'consent'> & { consent: boolean }>
): Record<string, string> {
  const stepSchemas = {
    1: projectEnquirySchema.pick({ services: true, projectGoal: true }),
    2: projectEnquirySchema.pick({
      companyName: true,
      websiteUrl: true,
      sector: true,
      companySummary: true,
    }),
    3: projectEnquirySchema.pick({
      budget: true,
      timeline: true,
      notes: true,
    }),
    4: projectEnquirySchema.pick({
      fullName: true,
      role: true,
      email: true,
      phone: true,
      consent: true,
    }),
  };

  const parsed = stepSchemas[step].safeParse(data);
  if (parsed.success) return {};
  return extractFieldErrors(parsed.error);
}

export function isHoneypotTriggered(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

export function generateReferenceId(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 6);
  return `${prefix}-${stamp}-${rand}`;
}
