import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'outline' | 'outlineLight' | 'secondary';
type ButtonSize = 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps & {
  to: string;
  href?: never;
  onClick?: () => void;
};

type AnchorButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: never;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-goji text-white hover:bg-goji-hover border border-goji',
  outline:
    'bg-canvas text-ink hover:border-ink border border-border-strong',
  outlineLight:
    'bg-transparent text-white hover:bg-white/10 border border-white/45',
  secondary:
    'bg-rice text-ink hover:bg-[#EAE2D6] border border-border',
};

const sizeStyles: Record<ButtonSize, string> = {
  md: 'min-h-[42px] px-5 py-2 text-[15.5px]',
  lg: 'min-h-[48px] px-7 py-3 text-[16.5px]',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'lg',
    className,
    children,
    ...rest
  } = props;

  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded font-medium tracking-wider transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-goji disabled:opacity-50 disabled:pointer-events-none',
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={props.href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type || 'button'}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
