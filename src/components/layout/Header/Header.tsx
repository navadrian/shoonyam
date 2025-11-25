'use client';

import { forwardRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { SuitIcon } from '@/components/ui/SuitIcon';
import styles from './Header.module.css';

export interface NavItem {
  label: string;
  href: string;
  suit?: 'spade' | 'heart' | 'diamond' | 'club';
}

export interface HeaderProps {
  /** Logo text or element */
  logo?: React.ReactNode;
  /** Navigation items */
  navItems?: NavItem[];
  /** Whether header is transparent */
  transparent?: boolean;
  /** Additional class name */
  className?: string;
}

const defaultNavItems: NavItem[] = [
  { label: 'Events', href: '#events', suit: 'spade' },
  { label: 'About', href: '#about', suit: 'heart' },
  { label: 'Rules', href: '#rules', suit: 'diamond' },
  { label: 'Location', href: '#location', suit: 'club' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Header - Main site navigation with semantic HTML
 */
export const Header = forwardRef<HTMLElement, HeaderProps>(
  (
    {
      logo = 'SHOONYAM',
      navItems = defaultNavItems,
      transparent = false,
      className = '',
    },
    ref
  ) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const headerClasses = [
      styles.header,
      transparent && !isScrolled && styles['header--transparent'],
      isScrolled && styles['header--scrolled'],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <header ref={ref} className={headerClasses} role="banner">
        <div className={styles.header__container}>
          {/* Logo */}
          <Link href="/" className={styles.header__logo}>
            <span className={styles.header__logoText}>{logo}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className={styles.header__nav} aria-label="Main navigation">
            <ul className={styles.header__navList}>
              {navItems.map((item) => (
                <li key={item.href} className={styles.header__navItem}>
                  <Link href={item.href} className={styles.header__navLink}>
                    {item.suit && (
                      <SuitIcon
                        suit={item.suit}
                        size="sm"
                        className={styles.header__navIcon}
                      />
                    )}
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={styles.header__menuButton}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className={styles.header__menuIcon}>
              <span className={`${styles.header__menuLine} ${isMobileMenuOpen ? styles['header__menuLine--open'] : ''}`} />
              <span className={`${styles.header__menuLine} ${isMobileMenuOpen ? styles['header__menuLine--open'] : ''}`} />
              <span className={`${styles.header__menuLine} ${isMobileMenuOpen ? styles['header__menuLine--open'] : ''}`} />
            </span>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              id="mobile-menu"
              className={styles.header__mobileNav}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              aria-label="Mobile navigation"
            >
              <ul className={styles.header__mobileNavList}>
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.href}
                    className={styles.header__mobileNavItem}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={item.href}
                      className={styles.header__mobileNavLink}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.suit && (
                        <SuitIcon
                          suit={item.suit}
                          size="md"
                          className={styles.header__mobileNavIcon}
                        />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    );
  }
);

Header.displayName = 'Header';

export default Header;

