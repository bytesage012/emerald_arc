import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/config';
import {
  INSIGHT_ARTICLES,
  PORTFOLIO_PROJECTS,
  SERVICE_DIVISIONS,
} from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;
  const now = new Date();

  // Exclude /thank-you and unfinished /shop from indexing
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/work',
    '/process',
    '/contact',
    '/start-a-project',
    '/packages',
    '/partners',
    '/insights',
    '/join',
    '/privacy',
    '/terms',
    '/cookies',
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency: route === '' ? ('weekly' as const) : ('monthly' as const),
      priority: route === '' ? 1 : route === '/services' || route === '/start-a-project' ? 0.9 : 0.7,
    })),
    ...SERVICE_DIVISIONS.map((service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    ...PORTFOLIO_PROJECTS.map((project) => ({
      url: `${baseUrl}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
    ...INSIGHT_ARTICLES.map((article) => ({
      url: `${baseUrl}/insights/${article.slug}`,
      lastModified: new Date(article.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
