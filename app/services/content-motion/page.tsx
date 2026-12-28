import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findServiceBySlug } from '@/lib/portfolio';
import { buildMetadata } from '@/lib/seo';
import { ServiceDetailView } from '@/components/service-detail-view';

const service = findServiceBySlug('content-motion');

export const metadata: Metadata = buildMetadata({
  title: service?.seo.title ?? 'Arc Motion — Video, Content & Motion',
  description:
    service?.seo.description ??
    'Video editing, content production, and motion graphics from Emerald Arc Creative.',
  path: '/services/content-motion',
});

export default function ContentMotionPage() {
  if (!service) notFound();
  return <ServiceDetailView service={service} />;
}
