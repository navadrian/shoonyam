import { ElementType, ReactNode, HTMLAttributes } from 'react';
import styles from './Text.module.css';

export type TextVariant = 'display' | 'heading' | 'subheading' | 'body' | 'caption' | 'overline';
export type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl';
export type TextWeight = 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
export type TextColor = 'primary' | 'secondary' | 'inverse' | 'gold' | 'red' | 'inherit';
export type TextAlign = 'left' | 'center' | 'right';

type TextElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'label' | 'strong' | 'em';

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** HTML element to render */
  as?: TextElement;
  /** Text style variant */
  variant?: TextVariant;
  /** Font size */
  size?: TextSize;
  /** Font weight */
  weight?: TextWeight;
  /** Text color */
  color?: TextColor;
  /** Text alignment */
  align?: TextAlign;
  /** Whether to use gradient gold effect */
  gradient?: boolean;
  /** Whether to render uppercase */
  uppercase?: boolean;
  /** Additional class name */
  className?: string;
  /** Children content */
  children?: ReactNode;
}

function getDefaultElement(variant: TextVariant): TextElement {
  switch (variant) {
    case 'display':
      return 'h1';
    case 'heading':
      return 'h2';
    case 'subheading':
      return 'h3';
    case 'overline':
      return 'span';
    case 'caption':
      return 'span';
    default:
      return 'p';
  }
}

/**
 * Text - Typography component with semantic HTML support
 * 
 * @example
 * <Text as="h1" variant="display" size="5xl" gradient>
 *   Shoonyam
 * </Text>
 */
export function Text({
  as,
  variant = 'body',
  size,
  weight,
  color = 'primary',
  align,
  gradient = false,
  uppercase = false,
  className = '',
  children,
  ...props
}: TextProps) {
  const Component = (as || getDefaultElement(variant)) as ElementType;

  const textClasses = [
    styles.text,
    styles[`text--${variant}`],
    size && styles[`text--size-${size}`],
    weight && styles[`text--weight-${weight}`],
    color && styles[`text--color-${color}`],
    align && styles[`text--align-${align}`],
    gradient && styles['text--gradient'],
    uppercase && styles['text--uppercase'],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={textClasses} {...props}>
      {children}
    </Component>
  );
}

Text.displayName = 'Text';

export default Text;
