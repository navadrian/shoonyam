'use client';

import { forwardRef, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { EventCard, EventData } from '@/components/features/EventCard';
import { SuitIcon } from '@/components/ui/SuitIcon';
import styles from './EventDeck.module.css';

export interface EventDeckProps {
  /** Array of events to display */
  events: EventData[];
  /** Title for the section */
  title?: string;
  /** Callback when an event card is clicked */
  onEventClick?: (event: EventData) => void;
  /** Additional class name */
  className?: string;
}

/**
 * EventDeck - Horizontal scrolling deck of event cards
 * Features a card fan/deck visual effect
 */
export const EventDeck = forwardRef<HTMLDivElement, EventDeckProps>(
  (
    {
      events,
      title = 'Upcoming Events',
      onEventClick,
      className = '',
    },
    ref
  ) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollXProgress } = useScroll({ container: containerRef });
    
    const deckClasses = [styles.deck, className].filter(Boolean).join(' ');

    if (!events || events.length === 0) {
      return (
        <div ref={ref} className={deckClasses}>
          <div className={styles.deck__empty}>
            <SuitIcon suit="spade" size="2xl" colored={false} />
            <p>No upcoming events scheduled</p>
          </div>
        </div>
      );
    }

    return (
      <div ref={ref} className={deckClasses}>
        {/* Section header */}
        <header className={styles.deck__header}>
          <div className={styles.deck__headerContent}>
            <motion.h2
              className={styles.deck__title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {title}
            </motion.h2>
            <p className={styles.deck__subtitle}>
              Swipe to explore our upcoming poker events
            </p>
          </div>

          {/* Scroll indicator */}
          <div className={styles.deck__scrollIndicator} aria-hidden="true">
            <motion.div
              className={styles.deck__scrollProgress}
              style={{ scaleX: scrollXProgress }}
            />
          </div>
        </header>

        {/* Cards container */}
        <div
          ref={containerRef}
          className={styles.deck__scroll}
          role="region"
          aria-label="Event cards carousel"
        >
          <div className={styles.deck__cards}>
            {events.map((event, index) => (
              <EventCard
                key={event.id}
                event={event}
                delay={index * 0.1}
                onClick={onEventClick}
              />
            ))}
          </div>
        </div>

        {/* Navigation hints */}
        <div className={styles.deck__nav}>
          <span className={styles.deck__navHint}>
            <SuitIcon suit="spade" size="xs" />
            {events.length} events
          </span>
          <span className={styles.deck__navScroll}>
            Scroll →
          </span>
        </div>
      </div>
    );
  }
);

EventDeck.displayName = 'EventDeck';

export default EventDeck;

