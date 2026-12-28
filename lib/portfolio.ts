import {
  INSIGHT_ARTICLES,
  PORTFOLIO_PROJECTS,
  SERVICE_DIVISIONS,
} from './data';
import type {
  InsightArticle,
  PortfolioProject,
  ServiceDivision,
  ServiceDivisionSlug,
} from './types';

export type PortfolioFilter = 'all' | ServiceDivisionSlug;

export function filterPortfolioProjects(
  projects: PortfolioProject[],
  filter: PortfolioFilter
): PortfolioProject[] {
  if (filter === 'all') return projects;
  return projects.filter((project) => project.divisionSlug === filter);
}

export function getPortfolioFilterCounts(
  projects: PortfolioProject[]
): Record<PortfolioFilter, number> {
  const counts: Record<PortfolioFilter, number> = {
    all: projects.length,
    'brand-identity': 0,
    'web-development': 0,
    'ui-ux-design': 0,
    'digital-marketing': 0,
    'content-motion': 0,
  };
  for (const project of projects) {
    counts[project.divisionSlug] += 1;
  }
  return counts;
}

export function findProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: PortfolioProject | null;
  next: PortfolioProject | null;
} {
  const index = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? PORTFOLIO_PROJECTS[index - 1] : null,
    next:
      index < PORTFOLIO_PROJECTS.length - 1
        ? PORTFOLIO_PROJECTS[index + 1]
        : null,
  };
}

export function findServiceBySlug(slug: string): ServiceDivision | undefined {
  return SERVICE_DIVISIONS.find((s) => s.slug === slug);
}

export function findInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((a) => a.slug === slug);
}

export function filterInsightsByCategory(
  articles: InsightArticle[],
  category: string
): InsightArticle[] {
  if (category === 'All') return articles;
  return articles.filter((a) => a.category === category);
}

export function getInsightCategories(articles: InsightArticle[]): string[] {
  const unique = new Set(articles.map((a) => a.category));
  return ['All', ...Array.from(unique)];
}
