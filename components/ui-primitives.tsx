import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary-dark' | 'primary-light' | 'secondary-dark' | 'secondary-light';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  'primary-dark':
    'bg-[#102A25] text-[#E9E7DE] border border-[#102A25] hover:bg-[#1B3D36] hover:border-[#1B3D36]',
  'primary-light':
    'bg-[#E9E7DE] text-[#102A25] border border-[#E9E7DE] hover:bg-[#B9D6B8] hover:border-[#B9D6B8]',
  'secondary-dark':
    'bg-transparent text-[#102A25] border border-[#102A25]/35 hover:border-[#102A25] hover:bg-[#102A25]/5',
  'secondary-light':
    'bg-transparent text-[#E9E7DE] border border-[#E9E7DE]/35 hover:border-[#E9E7DE] hover:bg-[#E9E7DE]/10',
};

interface ActionButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  showArrow?: boolean;
  className?: string;
}

export function ActionLinkButton({
  href,
  children,
  variant = 'primary-dark',
  showArrow = false,
  className,
}: ActionButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex min-h-[44px] items-center justify-center gap-2.5 whitespace-nowrap shrink-0 px-6 py-3 text-sm font-medium tracking-[-0.01em] transition-colors duration-200',
        VARIANT_CLASSES[variant],
        className
      )}
    >
      <span>{children}</span>
      {showArrow && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </Link>
  );
}

interface TextActionLinkProps {
  href: string;
  children: React.ReactNode;
  tone?: 'dark' | 'light';
  className?: string;
}

export function TextActionLink({
  href,
  children,
  tone = 'dark',
  className,
}: TextActionLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'ea-link-underline group inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium tracking-[-0.01em] transition-colors duration-200',
        tone === 'light'
          ? 'text-[#E9E7DE] hover:text-[#B9D6B8]'
          : 'text-[#102A25] hover:text-[#202923]',
        className
      )}
    >
      <span>{children}</span>
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}

interface SectionHeadingProps {
  number?: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'split';
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'left',
  action,
  className,
}: SectionHeadingProps) {
  const isDark = tone === 'dark';

  return (
    <div
      className={cn(
        align === 'split'
          ? 'flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between'
          : 'max-w-3xl',
        className
      )}
    >
      <div className="max-w-2xl">
        <p
          className={cn(
            'ea-num mb-4 text-xs font-medium tracking-[0.06em]',
            isDark ? 'text-[#B9D6B8]' : 'text-[#3F4B44]'
          )}
        >
          {number ? `${number}. ${eyebrow}` : eyebrow}
        </p>
        <h2
          className={cn(
            'font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em]',
            isDark ? 'text-[#E9E7DE]' : 'text-[#102A25]'
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-5 max-w-xl text-base leading-[1.68]',
              isDark ? 'text-[#E9E7DE]/80' : 'text-[#202923]/85'
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
