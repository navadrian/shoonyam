'use client';

import { ReactNode, MouseEventHandler } from 'react';
import { motion } from 'framer-motion';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  /** Visual variant of the button */
  variant?: ButtonVariant;
  /** Size of the button */
  size?: ButtonSize;
  /** Whether the button takes full width */
  fullWidth?: boolean;
  /** Whether the button is in loading state */
  loading?: boolean;
  /** Icon to display before text */
  iconLeft?: ReactNode;
  /** Icon to display after text */
  iconRight?: ReactNode;
  /** Additional class name */
  className?: string;
  /** Button content */
  children?: ReactNode;
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  /** Disabled state */
  disabled?: boolean;
  /** Click handler */
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

/**
 * Button - Styled button component with poker theme
 * 
 * @example
 * <Button variant="gold" size="lg">
 *   Join Event
 * </Button>
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  iconLeft,
  iconRight,
  className = '',
  disabled,
  children,
  type = 'button',
  onClick,
}: ButtonProps) {
  const buttonClasses = [
    styles.button,
    styles[`button--${variant}`],
    styles[`button--${size}`],
    fullWidth && styles['button--full-width'],
    loading && styles['button--loading'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      className={buttonClasses}
      disabled={isDisabled}
      onClick={onClick}
      whileHover={!isDisabled ? { scale: 1.02 } : undefined}
      whileTap={!isDisabled ? { scale: 0.98 } : undefined}
    >
      {loading && (
        <span className={styles.button__spinner} aria-hidden="true">
          <svg
            className={styles.button__spinnerIcon}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              className={styles.button__spinnerCircle}
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
          </svg>
        </span>
      )}
      {iconLeft && !loading && (
        <span className={styles.button__icon} aria-hidden="true">
          {iconLeft}
        </span>
      )}
      <span className={styles.button__text}>{children}</span>
      {iconRight && !loading && (
        <span className={styles.button__icon} aria-hidden="true">
          {iconRight}
        </span>
      )}
    </motion.button>
  );
}

Button.displayName = 'Button';

export default Button;
