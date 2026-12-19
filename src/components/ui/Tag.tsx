import { cn } from '@src/lib/utils';
import type { ClassValue } from 'clsx';
import type { ReactNode } from 'react';

export const Tag = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: ClassValue;
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center border border-[var(--line)] px-2 py-0.5 font-sans text-xs font-normal tracking-normal text-[var(--muted)]',
        className,
      )}
    >
      {children}
    </span>
  );
};
