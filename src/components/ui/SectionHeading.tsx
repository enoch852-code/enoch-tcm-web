import { cn } from '@/lib/utils';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  headingId?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  headingId,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-ink-soft">
          {eyebrow}
        </p>
      )}
      <h2
        id={headingId}
        className="font-serif text-[1.75rem] font-semibold leading-snug text-ink md:text-[2.125rem]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[17px] leading-[1.85] text-ink-muted">
          {description}
        </p>
      )}
    </div>
  );
}
