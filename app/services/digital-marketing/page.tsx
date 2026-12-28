import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findServiceBySlug } from '@/lib/portfolio';
import { buildMetadata } from '@/lib/seo';
import { ServiceDetailView } from '@/components/service-detail-view';

const service = findServiceBySlug('digital-marketing');

export const metadata: Metadata = buildMetadata({
  title: service?.seo.title ?? 'Arc Marketing — Digital Marketing & Social',
  description:
    service?.seo.description ??
    'Digital marketing and social media management from Emerald Arc Creative.',
  path: '/services/digital-marketing',
});

export default function DigitalMarketingPage() {
  if (!service) notFound();
  return <ServiceDetailView service={service} />;
}
