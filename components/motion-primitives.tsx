'use client';

import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function Reveal({
  children,
  delay = 0,
  className,
  y = 14,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Pure geometric arc accent derived from the Emerald Arc brand language.
 * Subtle framing motif using compositor-friendly opacity/border geometry.
 */
export function ArcGeometryAccent({
  tone = 'dark',
  className,
}: {
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const borderClass =
    tone === 'dark' ? 'border-[#C5A46D]/30' : 'border-[#102A25]/15';
  const secondaryBorder =
    tone === 'dark' ? 'border-[#B9D6B8]/20' : 'border-[#102A25]/10';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative overflow-hidden',
        className
      )}
    >
      <div
        className={cn(
          'absolute -top-24 -right-24 h-72 w-72 rounded-bl-full border-b border-l',
          borderClass
        )}
      />
      <div
        className={cn(
          'absolute -top-12 -right-12 h-48 w-48 rounded-bl-full border-b border-l',
          secondaryBorder
        )}
      />
    </div>
  );
}
