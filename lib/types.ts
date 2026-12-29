export type ServiceDivisionSlug =
  | 'brand-identity'
  | 'web-development'
  | 'ui-ux-design'
  | 'digital-marketing'
  | 'content-motion';

export type ProjectLabel = 'Concept Study' | 'Client Project';

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceDivision {
  slug: ServiceDivisionSlug;
  number: string;
  division: string;
  name: string;
  headline: string;
  shortDescription: string;
  intro: string;
  problemTitle?: string;
  problemStatement?: string;
  ctaLabel?: string;
  outcomes: string[];
  deliverables: ServiceDeliverable[];
  processHighlights: { step: string; title: string; detail: string }[];
  idealFor: string[];
  faqs: FaqItem[];
  image: string | null;
  imageAlt: string;
  seo: {
    title: string;
    description: string;
  };
}

export interface PortfolioProject {
  slug: string;
  number: string;
  title: string;
  division: string;
  divisionSlug: ServiceDivisionSlug;
  label: ProjectLabel;
  sector: string;
  year: string;
  summary: string;
  challenge: string;
  direction: string;
  execution: string[];
  deliverables: string[];
  image: string | null;
  imageAlt: string;
  accentTone: 'emerald' | 'ivory' | 'sage' | 'charcoal';
  featured: boolean;
  disclosureNote: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  durationNote: string;
  summary: string;
  whatWeDo: string;
  whatYouDo: string;
  details: string[];
  outputs: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  authorRole: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  takeaway: string;
}

export interface PackageTier {
  number: string;
  name: string;
  audience: string;
  summary: string;
  divisionsIncluded: string[];
  scope: string[];
  engagementFormat: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface TestimonialItem {
  quote: string;
  authorName: string;
  authorRole: string;
  organisation: string;
  projectLabel: string;
}

export type FormApiStatus =
  | {
      status: 'delivered';
      referenceId: string;
      message: string;
    }
  | {
      status: 'unconfigured';
      code: 'INTEGRATION_NOT_CONFIGURED';
      referenceId: string;
      message: string;
      requiredEnv: string[];
    }
  | {
      status: 'error';
      message: string;
      fieldErrors?: Record<string, string>;
    };
