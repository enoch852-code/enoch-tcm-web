import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface CardProps {
  children: ReactNode;
  surface?: 'white' | 'rice';
  className?: string;
}

export function Card({
  children,
  surface = 'white',
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        'border border-border p-6 md:p-7',
        surface === 'white' ? 'bg-canvas' : 'bg-rice',
        className,
      )}
    >
      {children}
    </div>
  );
}
