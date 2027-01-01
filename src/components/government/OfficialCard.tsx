import type { ReactNode } from 'react';
import { toneFor } from '../../lib/tones';
import { cn } from '../../lib/utils';

/** “Dr. Romulo “Doc” Bacorro Jr.” becomes “RB”. */
function initials(name: string) {
  const parts = name
    .replace(/“[^”]*”/g, ' ')
    .split(/\s+/)
    .filter(part => part && !/^(Dr\.|Hon\.|Jr\.|Sr\.|I{1,3}|IV)$/.test(part));
  return (parts[0]?.[0] ?? '') + (parts.at(-1)?.[0] ?? '');
}

export default function OfficialCard({
  name,
  prefix,
  role,
  description,
  tone = 0,
  large = false,
  heading: Heading = 'h4',
  children,
}: {
  name: string;
  prefix?: string;
  role?: string;
  description?: ReactNode;
  tone?: number;
  large?: boolean;
  heading?: 'h2' | 'h3' | 'h4' | 'p';
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        'card flex h-full gap-3 sm:gap-4',
        large ? 'p-5 sm:flex-col sm:p-6' : 'items-center p-4'
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex shrink-0 items-center justify-center rounded-full font-extrabold',
          large ? 'size-14 text-xl sm:size-18 sm:text-2xl' : 'size-13 text-lg',
          toneFor(tone)
        )}
      >
        {initials(name)}
      </span>
      <div className={cn('min-w-0', large && 'flex flex-1 flex-col')}>
        {role && (
          <p className="text-sm font-semibold text-primary-700">{role}</p>
        )}
        <Heading
          className={cn(
            'leading-tight font-bold wrap-anywhere text-primary-950',
            large ? 'text-xl sm:text-2xl' : 'text-lg'
          )}
        >
          {prefix} {name}
        </Heading>
        {description && (
          <p
            className={cn(
              'text-gray-700',
              large ? 'mt-2 flex-1 text-base' : 'mt-0.5 text-sm'
            )}
          >
            {description}
          </p>
        )}
        {children && (
          <div className="mt-4 flex flex-wrap gap-2">{children}</div>
        )}
      </div>
    </div>
  );
}
