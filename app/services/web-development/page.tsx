import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findServiceBySlug } from '@/lib/portfolio';
import { buildMetadata } from '@/lib/seo';
import { ServiceDetailView } from '@/components/service-detail-view';

const service = findServiceBySlug('web-development');

export const metadata: Metadata = buildMetadata({
  title: service?.seo.title ?? 'Arc Digital — Web & Software Development',
  description:
    service?.seo.description ??
    'Web and software development from Emerald Arc Creative.',
  path: '/services/web-development',
});

export default function WebDevelopmentPage() {
  if (!service) notFound();
  return <ServiceDetailView service={service} />;
}
