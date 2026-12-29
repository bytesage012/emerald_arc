export const SITE_CONFIG = {
  name: 'Emerald Arc Creative',
  shortName: 'Emerald Arc',
  tagline: 'Ideas deserve exceptional execution.',
  description:
    'Branding, websites, UI/UX, marketing and motion from one creative agency in Nigeria, serving businesses locally and worldwide.',
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.APP_URL ||
    'https://emeraldarc.digital'
  ).replace(/\/$/, ''),
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@emeraldarc.digital',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').trim(),
  plausibleDomain: (process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || '').trim(),
  assets: {
    logoMarkDark: '/brand/logo_emerald_arc.svg',
    logoMarkLight: '/brand/logo_emerald_arc_light.svg',
    logoWordmarkDark: '/brand/logo_emerald_arc_with_word_mark.svg',
    logoWordmarkLight: '/brand/logo_emerald_arc_with_word_mark_light.svg',
  },
  placeholders: {
    studioLocation: '[city], Nigeria',
    businessHours: '[hours and time zone]',
    whatsappDisplay: '[number]',
    companyRegistration: '[Registered or trading name], [address]',
    legalUpdated: '[date]',
    privacyEmail: '[privacy email]',
    governingLaw: '[Governing law]',
    dataRetention: '[Retention period for enquiries, applications and client records]',
    serviceProviders: '[hosting, email, analytics, CRM]',
    founderName: '[Name]',
    founderBio:
      '[Two or three true sentences about your background, what you do on projects and why you started the agency.]',
    socialLinks: {
      linkedin: '',
      instagram: '',
      x: '',
    },
  },
} as const;

export function getWhatsAppHref(prefilledMessage?: string): string | null {
  const digits = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  if (digits.length < 8) return null;
  const text = prefilledMessage
    ? `?text=${encodeURIComponent(prefilledMessage)}`
    : '';
  return `https://wa.me/${digits}${text}`;
}

export interface ServiceNavItem {
  number: string;
  division: string;
  title: string;
  href: string;
  summary: string;
}

export const SERVICE_NAV_ITEMS: ServiceNavItem[] = [
  {
    number: '01',
    division: 'Arc Identity',
    title: 'Brand Identity & Graphic Design',
    href: '/services/brand-identity',
    summary: 'Brand strategy, logo design, identity systems, guidelines, and print.',
  },
  {
    number: '02',
    division: 'Arc Digital',
    title: 'Web & Software Development',
    href: '/services/web-development',
    summary: 'Responsive websites, e-commerce stores, web apps, and SaaS MVPs.',
  },
  {
    number: '03',
    division: 'Arc Experience',
    title: 'UI/UX Design',
    href: '/services/ui-ux-design',
    summary: 'User journeys, wireframes, prototypes, interfaces, and design systems.',
  },
  {
    number: '04',
    division: 'Arc Marketing',
    title: 'Digital Marketing & Social',
    href: '/services/digital-marketing',
    summary: 'Social media management, SEO, content planning, and campaigns.',
  },
  {
    number: '05',
    division: 'Arc Motion',
    title: 'Video, Content & Motion',
    href: '/services/content-motion',
    summary: 'Short-form and YouTube editing, explainers, podcasts, and motion.',
  },
];

export const PRIMARY_NAV = [
  { label: 'Services', href: '/services', hasDropdown: true },
  { label: 'Work', href: '/work', hasDropdown: false },
  { label: 'Process', href: '/process', hasDropdown: false },
  { label: 'About', href: '/about', hasDropdown: false },
  { label: 'Contact', href: '/contact', hasDropdown: false },
] as const;

export const SECONDARY_NAV = [
  { label: 'Packages', href: '/packages' },
  { label: 'Partners', href: '/partners' },
  { label: 'Insights', href: '/insights' },
  { label: 'Join our network', href: '/join' },
  { label: 'Shop', href: '/shop' },
] as const;

export const LEGAL_NAV = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookies' },
] as const;
