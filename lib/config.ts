export const SITE_CONFIG = {
  name: 'Emerald Arc Creative',
  shortName: 'Emerald Arc',
  tagline: 'Strategy, design, and engineering under one roof.',
  description:
    'A full-service digital creative agency combining brand identity, web development, UI/UX design, digital marketing, and motion production.',
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.APP_URL ||
    'https://emeraldarccreative.com'
  ).replace(/\/$/, ''),
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@emeraldarccreative.com',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').trim(),
  plausibleDomain: (process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || '').trim(),
  assets: {
    logoMarkDark: '/brand/logo_emerald_arc.svg',
    logoMarkLight: '/brand/logo_emerald_arc_light.svg',
    logoWordmarkDark: '/brand/logo_emerald_arc_with_word_mark.svg',
    logoWordmarkLight: '/brand/logo_emerald_arc_with_word_mark_light.svg',
  },
  placeholders: {
    studioLocation: '[City / Region — configure in lib/config.ts]',
    companyRegistration: '[Company registration details — configure in lib/config.ts]',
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
    summary: 'Visual systems, logos, typography, and print guidelines.',
  },
  {
    number: '02',
    division: 'Arc Digital',
    title: 'Web & Software Development',
    href: '/services/web-development',
    summary: 'Fast, maintainable websites, web apps, and CMS builds.',
  },
  {
    number: '03',
    division: 'Arc Experience',
    title: 'UI/UX Design',
    href: '/services/ui-ux-design',
    summary: 'Research-informed interfaces, wireframes, and design systems.',
  },
  {
    number: '04',
    division: 'Arc Marketing',
    title: 'Digital Marketing & Social',
    href: '/services/digital-marketing',
    summary: 'Search visibility, content strategy, and campaign execution.',
  },
  {
    number: '05',
    division: 'Arc Motion',
    title: 'Video, Content & Motion',
    href: '/services/content-motion',
    summary: 'Brand films, product edits, and refined motion graphics.',
  },
];

export const PRIMARY_NAV = [
  { label: 'Services', href: '/services', hasDropdown: true },
  { label: 'Work', href: '/work', hasDropdown: false },
  { label: 'Process', href: '/process', hasDropdown: false },
  { label: 'About', href: '/about', hasDropdown: false },
  { label: 'Insights', href: '/insights', hasDropdown: false },
] as const;

export const SECONDARY_NAV = [
  { label: 'Packages', href: '/packages' },
  { label: 'Partners', href: '/partners' },
  { label: 'Join Us', href: '/join' },
  { label: 'Shop', href: '/shop' },
  { label: 'Contact', href: '/contact' },
] as const;

export const LEGAL_NAV = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Cookie Policy', href: '/cookies' },
] as const;
