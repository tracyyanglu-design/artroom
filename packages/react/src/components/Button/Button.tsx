import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { HandDrawnBorder, type Wobble } from '../HandDrawnBorder/HandDrawnBorder';
import './Button.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual weight. */
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  /** How hand-drawn the outline looks. */
  wobble?: Wobble;
  /** Shows a scribble spinner and blocks clicks. */
  loading?: boolean;
  /** Icon before the label. */
  icon?: ReactNode;
  children?: ReactNode;
}

const fills = {
  primary: 'var(--ar-color-action-primary)',
  secondary: 'var(--ar-color-bg-surface)',
  ghost: 'none',
} as const;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', wobble = 'subtle', loading = false, icon, disabled, className, children, type = 'button', ...rest },
  ref,
) {
  const classes = ['ar-button', `ar-button--${variant}`, `ar-button--${size}`, loading && 'is-loading', className]
    .filter(Boolean)
    .join(' ');
  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {variant !== 'ghost' && <span className="ar-button__shadow" aria-hidden="true" />}
      <HandDrawnBorder wobble={wobble} fill={fills[variant]} color={variant === 'ghost' ? 'transparent' : undefined} />
      <span className="ar-button__content">
        {loading ? <span className="ar-button__spinner" aria-hidden="true" /> : icon}
        {children}
      </span>
    </button>
  );
});
