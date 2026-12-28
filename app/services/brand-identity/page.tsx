import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findServiceBySlug } from '@/lib/portfolio';
import { buildMetadata } from '@/lib/seo';
import { ServiceDetailView } from '@/components/service-detail-view';

const service = findServiceBySlug('brand-identity');

export const metadata: Metadata = buildMetadata({
  title: service?.seo.title ?? 'Arc Identity — Brand Identity & Graphic Design',
  description:
    service?.seo.description ??
    'Brand identity and graphic design from Emerald Arc Creative.',
  path: '/services/brand-identity',
});

export default function BrandIdentityPage() {
  if (!service) notFound();
  return <ServiceDetailView service={service} />;
}
