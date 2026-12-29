'use client';

import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/config';

interface BrandLogoProps {
  variant?: 'wordmark' | 'mark';
  tone?: 'dark' | 'light';
  className?: string;
  priority?: boolean;
}

/**
 * Renders the Emerald Arc Creative SVG asset from /public/brand/.
 * Replace the files in /public/brand/ with the official supplied SVGs
 * to update the logo site-wide without changing component code.
 */
export function BrandLogo({
  variant = 'wordmark',
  tone = 'dark',
  className = '',
  priority = false,
}: BrandLogoProps) {
  const src =
    variant === 'mark'
      ? tone === 'light'
        ? SITE_CONFIG.assets.logoMarkLight
        : SITE_CONFIG.assets.logoMarkDark
      : tone === 'light'
        ? SITE_CONFIG.assets.logoWordmarkLight
        : SITE_CONFIG.assets.logoWordmarkDark;

  const width = variant === 'mark' ? 40 : 196;
  const height = variant === 'mark' ? 40 : 40;

  return (
    <Image
      src={src}
      alt={SITE_CONFIG.name}
      width={width}
      height={height}
      priority={priority}
      referrerPolicy="no-referrer"
      className={`h-7 w-auto shrink-0 select-none sm:h-8 lg:h-9 ${className}`}
    />
  );
}
