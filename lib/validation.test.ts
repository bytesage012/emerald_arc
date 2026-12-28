import test from 'node:test';
import assert from 'node:assert/strict';
import {
  contactFormSchema,
  freelancerApplicationSchema,
  isHoneypotTriggered,
  partnerEnquirySchema,
  projectEnquirySchema,
  shopNotifySchema,
  validateProjectStep,
} from './validation';

test('contact form rejects missing consent and short message', () => {
  const result = contactFormSchema.safeParse({
    name: 'Samira Patel',
    email: 'samira@example.com',
    message: 'Too short',
    consent: false,
    website: '',
  });
  assert.equal(result.success, false);
});

test('contact form accepts valid submission', () => {
  const result = contactFormSchema.safeParse({
    name: 'Samira Patel',
    email: 'samira@example.com',
    company: 'Northlight Studio',
    message: 'We would like to discuss a brand identity refresh and website rebuild.',
    consent: true,
    website: '',
  });
  assert.equal(result.success, true);
});

test('validateProjectStep enforces step 1 services and goal', () => {
  const errors = validateProjectStep(1, { services: [], projectGoal: 'Hi' });
  assert.ok(errors.services);
  assert.ok(errors.projectGoal);

  const ok = validateProjectStep(1, {
    services: ['Arc Identity — Brand Identity & Graphic Design'],
    projectGoal: 'Refresh our visual identity and guidelines ahead of launch.',
  });
  assert.deepEqual(ok, {});
});

test('projectEnquirySchema rejects javascript: URLs in websiteUrl', () => {
  const parsed = projectEnquirySchema.safeParse({
    services: ['Arc Digital — Web & Software Development'],
    projectGoal: 'Build a responsive marketing website with CMS support.',
    companyName: 'Test Co',
    sector: 'Architecture',
    websiteUrl: 'javascript:alert(1)',
    companySummary: 'Architectural design and urban planning studio.',
    budget: '£12,000 – £25,000',
    timeline: 'Next 1–2 months',
    fullName: 'Daniel Brooks',
    email: 'daniel@example.com',
    consent: true,
    website: '',
  });
  assert.equal(parsed.success, false);
});

test('partnerEnquirySchema requires at least one discipline', () => {
  const parsed = partnerEnquirySchema.safeParse({
    agencyName: 'Atelier North',
    contactName: 'Claire Hughes',
    email: 'claire@example.com',
    disciplines: [],
    engagementModel: 'Project-by-project overflow',
    brief: 'We regularly need reliable Next.js overflow delivery for client launches.',
    consent: true,
    website: '',
  });
  assert.equal(parsed.success, false);
});

test('freelancerApplicationSchema validates HTTPS portfolio link', () => {
  const bad = freelancerApplicationSchema.safeParse({
    fullName: 'Maya Lin',
    email: 'maya@example.com',
    discipline: 'UI/UX Design',
    location: 'London (GMT)',
    portfolioUrl: 'not-a-url',
    availability: 'Available for project sprints',
    introduction: 'Senior product designer focused on accessible editorial web systems.',
    consent: true,
    website: '',
  });
  assert.equal(bad.success, false);

  const good = freelancerApplicationSchema.safeParse({
    fullName: 'Maya Lin',
    email: 'maya@example.com',
    discipline: 'UI/UX Design',
    location: 'London (GMT)',
    portfolioUrl: 'https://mayalin.design',
    availability: 'Available for project sprints',
    introduction: 'Senior product designer focused on accessible editorial web systems.',
    consent: true,
    website: '',
  });
  assert.equal(good.success, true);
});

test('shopNotifySchema accepts valid notification opt-in', () => {
  const parsed = shopNotifySchema.safeParse({
    email: 'reader@example.com',
    interest: 'UI/UX & Figma systems',
    consent: true,
    website: '',
  });
  assert.equal(parsed.success, true);
});

test('honeypot detects bot submissions', () => {
  assert.equal(isHoneypotTriggered(''), false);
  assert.equal(isHoneypotTriggered(undefined), false);
  assert.equal(isHoneypotTriggered('https://spam.example'), true);
});
