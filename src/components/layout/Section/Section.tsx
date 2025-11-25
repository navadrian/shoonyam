'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import styles from './Section.module.css';

export type SectionVariant = 'default' | 'dark' | 'light' | 'felt' | 'card';
export type SectionSpacing = 'none' | 'sm' | 'md' | 'lg' | 'xl';

export interface SectionProps {
  /** Section ID for anchor links */
  id?: string;
  /** ID for the section title (for aria-labelledby) */
  titleId?: string;
  /** Visual variant */
  variant?: SectionVariant;
  /** Vertical padding */
  spacing?: SectionSpacing;
  /** Whether to constrain content width */
  container?: boolean;
  /** Whether to animate on scroll */
  animate?: boolean;
  /** Additional class name */
  className?: string;
  /** Children content */
  children?: ReactNode;
}

/**
 * Section - Semantic section wrapper with various styling options
 * 
 * @example
 * <Section id="events" titleId="events-title" variant="dark" spacing="lg">
 *   <h2 id="events-title">Upcoming Events</h2>
 *   ...
 * </Section>
 */
export function Section({
  id,
  titleId,
  variant = 'default',
  spacing = 'lg',
  container = true,
  animate = false,
  className = '',
  children,
}: SectionProps) {
  const sectionClasses = [
    styles.section,
    styles[`section--${variant}`],
    styles[`section--spacing-${spacing}`],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const contentClasses = [
    styles.section__content,
    container && styles['section__content--container'],
  ]
    .filter(Boolean)
    .join(' ');

  if (animate) {
    return (
      <motion.section
        id={id}
        className={sectionClasses}
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className={contentClasses}>{children}</div>
      </motion.section>
    );
  }

  return (
    <section
      id={id}
      className={sectionClasses}
      aria-labelledby={titleId}
    >
      <div className={contentClasses}>{children}</div>
    </section>
  );
}

Section.displayName = 'Section';

export default Section;
