'use client';

import { forwardRef, ReactNode } from 'react';
import { motion } from 'framer-motion';
import styles from './CardFrame.module.css';

export interface CardFrameProps {
  /** Content to render inside the card frame */
  children: ReactNode;
  /** Corner label (like "A", "K", "Q" on playing cards) */
  cornerLabel?: string;
  /** Whether to show corner decorations */
  showCorners?: boolean;
  /** Whether this is the mobile card viewport wrapper */
  isViewport?: boolean;
  /** Additional class name */
  className?: string;
}

/**
 * CardFrame - Wraps content in a playing card-like frame
 * Used primarily for the mobile viewport effect
 * 
 * @example
 * <CardFrame cornerLabel="♠" showCorners isViewport>
 *   <main>...</main>
 * </CardFrame>
 */
export const CardFrame = forwardRef<HTMLDivElement, CardFrameProps>(
  (
    {
      children,
      cornerLabel = '♠',
      showCorners = true,
      isViewport = false,
      className = '',
    },
    ref
  ) => {
    const frameClasses = [
      styles.frame,
      isViewport && styles['frame--viewport'],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div ref={ref} className={frameClasses}>
        {/* Card border effect */}
        <div className={styles.frame__border} aria-hidden="true" />

        {/* Corner indices - like on playing cards */}
        {showCorners && (
          <>
            <motion.div
              className={`${styles.frame__corner} ${styles['frame__corner--top-left']}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              aria-hidden="true"
            >
              <span className={styles.frame__cornerLabel}>{cornerLabel}</span>
              <span className={styles.frame__cornerSuit}>S</span>
            </motion.div>

            <motion.div
              className={`${styles.frame__corner} ${styles['frame__corner--top-right']}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              aria-hidden="true"
            >
              <span className={styles.frame__cornerLabel}>{cornerLabel}</span>
              <span className={styles.frame__cornerSuit}>H</span>
            </motion.div>

            <motion.div
              className={`${styles.frame__corner} ${styles['frame__corner--bottom-left']}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              aria-hidden="true"
            >
              <span className={styles.frame__cornerLabel}>{cornerLabel}</span>
              <span className={styles.frame__cornerSuit}>D</span>
            </motion.div>

            <motion.div
              className={`${styles.frame__corner} ${styles['frame__corner--bottom-right']}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              aria-hidden="true"
            >
              <span className={styles.frame__cornerLabel}>{cornerLabel}</span>
              <span className={styles.frame__cornerSuit}>C</span>
            </motion.div>
          </>
        )}

        {/* Decorative corner lines */}
        <div className={styles.frame__decoration} aria-hidden="true">
          <span className={`${styles.frame__line} ${styles['frame__line--top-left']}`} />
          <span className={`${styles.frame__line} ${styles['frame__line--top-right']}`} />
          <span className={`${styles.frame__line} ${styles['frame__line--bottom-left']}`} />
          <span className={`${styles.frame__line} ${styles['frame__line--bottom-right']}`} />
        </div>

        {/* Main content */}
        <div className={styles.frame__content}>
          {children}
        </div>
      </div>
    );
  }
);

CardFrame.displayName = 'CardFrame';

export default CardFrame;

