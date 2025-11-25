import { forwardRef, SVGAttributes } from 'react';
import styles from './SuitIcon.module.css';

export type Suit = 'spade' | 'heart' | 'diamond' | 'club';
export type SuitIconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface SuitIconProps extends SVGAttributes<SVGSVGElement> {
  /** Which suit to display */
  suit: Suit;
  /** Size of the icon */
  size?: SuitIconSize;
  /** Whether to use the suit's traditional color */
  colored?: boolean;
  /** Additional class name */
  className?: string;
}

const suitPaths: Record<Suit, string> = {
  spade: 'M12 2C8 8 2 12 2 18c0 4 3 4 5 4 2 0 3-1 4-2v4H9v2h6v-2h-2v-4c1 1 2 2 4 2 2 0 5 0 5-4 0-6-6-10-10-16z',
  heart: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  diamond: 'M12 2L4 12l8 10 8-10L12 2z',
  club: 'M12 2c-2.5 0-4.5 2-4.5 4.5 0 1.5.7 2.8 1.8 3.7-1.5-.3-3.3.8-3.3 3.3 0 2 1.8 4 4.5 4 1.5 0 2.8-.6 3.5-1.5v4H11v2h2v-2h2v2h-2v-2h2v-4c.7.9 2 1.5 3.5 1.5 2.7 0 4.5-2 4.5-4 0-2.5-1.8-3.6-3.3-3.3 1.1-.9 1.8-2.2 1.8-3.7 0-2.5-2-4.5-4.5-4.5-1.5 0-2.8.7-3.5 1.8-.7-1.1-2-1.8-3.5-1.8z',
};

/**
 * SuitIcon - Playing card suit symbol
 * 
 * @example
 * <SuitIcon suit="spade" size="lg" colored />
 */
export const SuitIcon = forwardRef<SVGSVGElement, SuitIconProps>(
  (
    {
      suit,
      size = 'md',
      colored = true,
      className = '',
      ...props
    },
    ref
  ) => {
    const iconClasses = [
      styles.suit,
      styles[`suit--${size}`],
      colored && styles[`suit--${suit}`],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <svg
        ref={ref}
        className={iconClasses}
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        {...props}
      >
        <path d={suitPaths[suit]} />
      </svg>
    );
  }
);

SuitIcon.displayName = 'SuitIcon';

/* Individual suit exports for convenience */
export const SpadeIcon = forwardRef<SVGSVGElement, Omit<SuitIconProps, 'suit'>>((props, ref) => (
  <SuitIcon ref={ref} suit="spade" {...props} />
));
SpadeIcon.displayName = 'SpadeIcon';

export const HeartIcon = forwardRef<SVGSVGElement, Omit<SuitIconProps, 'suit'>>((props, ref) => (
  <SuitIcon ref={ref} suit="heart" {...props} />
));
HeartIcon.displayName = 'HeartIcon';

export const DiamondIcon = forwardRef<SVGSVGElement, Omit<SuitIconProps, 'suit'>>((props, ref) => (
  <SuitIcon ref={ref} suit="diamond" {...props} />
));
DiamondIcon.displayName = 'DiamondIcon';

export const ClubIcon = forwardRef<SVGSVGElement, Omit<SuitIconProps, 'suit'>>((props, ref) => (
  <SuitIcon ref={ref} suit="club" {...props} />
));
ClubIcon.displayName = 'ClubIcon';

export default SuitIcon;

