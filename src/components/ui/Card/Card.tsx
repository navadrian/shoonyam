'use client';

import { ReactNode, HTMLAttributes } from 'react';
import { motion } from 'framer-motion';
import styles from './Card.module.css';

export type CardVariant = 'default' | 'elevated' | 'outlined' | 'glass';
export type CardSuit = 'spade' | 'heart' | 'diamond' | 'club';

export interface CardProps {
  /** Visual variant of the card */
  variant?: CardVariant;
  /** Suit theme for the card (affects accent colors) */
  suit?: CardSuit;
  /** Whether the card has hover effects */
  interactive?: boolean;
  /** Whether to show corner decorations */
  corners?: boolean;
  /** Whether the card is flipped (shows back) */
  flipped?: boolean;
  /** Whether to animate on mount */
  animate?: boolean;
  /** Additional class name */
  className?: string;
  /** Card content */
  children?: ReactNode;
}

/**
 * Card - Base playing card styled container
 * 
 * @example
 * <Card variant="elevated" suit="spade" interactive>
 *   <CardContent>...</CardContent>
 * </Card>
 */
export function Card({
  variant = 'default',
  suit,
  interactive = false,
  corners = false,
  flipped = false,
  animate = false,
  className = '',
  children,
}: CardProps) {
  const cardClasses = [
    styles.card,
    styles[`card--${variant}`],
    suit && styles[`card--suit-${suit}`],
    interactive && styles['card--interactive'],
    corners && styles['card--corners'],
    flipped && styles['card--flipped'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {corners && (
        <>
          <span className={`${styles.card__corner} ${styles['card__corner--top-left']}`} aria-hidden="true" />
          <span className={`${styles.card__corner} ${styles['card__corner--top-right']}`} aria-hidden="true" />
          <span className={`${styles.card__corner} ${styles['card__corner--bottom-left']}`} aria-hidden="true" />
          <span className={`${styles.card__corner} ${styles['card__corner--bottom-right']}`} aria-hidden="true" />
        </>
      )}
      <div className={styles.card__content}>
        {children}
      </div>
    </>
  );

  if (animate) {
    return (
      <motion.div
        className={cardClasses}
        initial={{ opacity: 0, y: 20, rotateX: -10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.5, ease: [0.175, 0.885, 0.32, 1.275] as const }}
      >
        {content}
      </motion.div>
    );
  }

  return <div className={cardClasses}>{content}</div>;
}

Card.displayName = 'Card';

/* Sub-components */

export interface CardHeaderProps extends HTMLAttributes<HTMLElement> {
  className?: string;
  children?: ReactNode;
}

export function CardHeader({ className = '', children, ...props }: CardHeaderProps) {
  return (
    <header className={`${styles.card__header} ${className}`} {...props}>
      {children}
    </header>
  );
}

CardHeader.displayName = 'CardHeader';

export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: ReactNode;
}

export function CardBody({ className = '', children, ...props }: CardBodyProps) {
  return (
    <div className={`${styles.card__body} ${className}`} {...props}>
      {children}
    </div>
  );
}

CardBody.displayName = 'CardBody';

export interface CardFooterProps extends HTMLAttributes<HTMLElement> {
  className?: string;
  children?: ReactNode;
}

export function CardFooter({ className = '', children, ...props }: CardFooterProps) {
  return (
    <footer className={`${styles.card__footer} ${className}`} {...props}>
      {children}
    </footer>
  );
}

CardFooter.displayName = 'CardFooter';

export default Card;
