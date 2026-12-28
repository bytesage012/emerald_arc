import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findServiceBySlug } from '@/lib/portfolio';
import { buildMetadata } from '@/lib/seo';
import { ServiceDetailView } from '@/components/service-detail-view';

const service = findServiceBySlug('ui-ux-design');

export const metadata: Metadata = buildMetadata({
  title: service?.seo.title ?? 'Arc Experience — UI/UX Design',
  description:
    service?.seo.description ??
    'UI/UX design and design systems from Emerald Arc Creative.',
  path: '/services/ui-ux-design',
});

export default function UiUxDesignPage() {
  if (!service) notFound();
  return <ServiceDetailView service={service} />;
}
