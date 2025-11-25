'use client';

import { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SuitIcon, Suit } from '@/components/ui/SuitIcon';
import { Button } from '@/components/ui/Button';
import styles from './EventCard.module.css';

export interface EventData {
  id: string;
  title: string;
  date: Date | string;
  eventType: 'tournament' | 'cash' | 'special' | 'satellite';
  buyIn?: number;
  prizePool?: string;
  description?: string;
  image?: string;
  suit: Suit;
}

export interface EventCardProps {
  /** Event data */
  event: EventData;
  /** Whether the card starts flipped */
  initialFlipped?: boolean;
  /** Animation delay for stagger effect */
  delay?: number;
  /** Callback when card is clicked */
  onClick?: (event: EventData) => void;
  /** Additional class name */
  className?: string;
}

const eventTypeLabels: Record<string, string> = {
  tournament: 'Tournament',
  cash: 'Cash Game',
  special: 'Special Event',
  satellite: 'Satellite',
};

/**
 * EventCard - Displays event information as a playing card
 * Flips to reveal details on interaction
 */
export const EventCard = forwardRef<HTMLElement, EventCardProps>(
  (
    {
      event,
      initialFlipped = false,
      delay = 0,
      onClick,
      className = '',
    },
    ref
  ) => {
    const [isFlipped, setIsFlipped] = useState(initialFlipped);

    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('en-IN', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
    const formattedTime = eventDate.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const handleClick = () => {
      setIsFlipped(!isFlipped);
      onClick?.(event);
    };

    const cardClasses = [
      styles.eventCard,
      styles[`eventCard--${event.suit}`],
      isFlipped && styles['eventCard--flipped'],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <motion.article
        ref={ref}
        className={cardClasses}
        initial={{ opacity: 0, y: 50, rotateY: -15 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{
          delay,
          duration: 0.6,
          ease: [0.175, 0.885, 0.32, 1.275],
        }}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleClick()}
        aria-label={`${event.title} - ${formattedDate}`}
      >
        <div className={styles.eventCard__inner}>
          {/* Front of card */}
          <div className={styles.eventCard__front}>
            {/* Corner indices */}
            <div className={`${styles.eventCard__corner} ${styles['eventCard__corner--top']}`}>
              <span className={styles.eventCard__cornerValue}>
                {eventDate.getDate()}
              </span>
              <SuitIcon suit={event.suit} size="sm" />
            </div>

            <div className={`${styles.eventCard__corner} ${styles['eventCard__corner--bottom']}`}>
              <SuitIcon suit={event.suit} size="sm" />
              <span className={styles.eventCard__cornerValue}>
                {eventDate.getDate()}
              </span>
            </div>

            {/* Center content */}
            <div className={styles.eventCard__center}>
              <SuitIcon suit={event.suit} size="2xl" className={styles.eventCard__suitLarge} />
              
              <h3 className={styles.eventCard__title}>{event.title}</h3>
              
              <div className={styles.eventCard__meta}>
                <time dateTime={eventDate.toISOString()} className={styles.eventCard__date}>
                  {formattedDate}
                </time>
                <span className={styles.eventCard__time}>{formattedTime}</span>
              </div>

              <span className={styles.eventCard__type}>
                {eventTypeLabels[event.eventType]}
              </span>

              {event.buyIn && (
                <span className={styles.eventCard__buyIn}>
                  ₹{event.buyIn.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className={styles.eventCard__hint}>Tap for details</p>
          </div>

          {/* Back of card (details) */}
          <div className={styles.eventCard__back}>
            <div className={styles.eventCard__backContent}>
              <h3 className={styles.eventCard__backTitle}>{event.title}</h3>
              
              <dl className={styles.eventCard__details}>
                <div className={styles.eventCard__detailRow}>
                  <dt>Date</dt>
                  <dd>
                    <time dateTime={eventDate.toISOString()}>
                      {formattedDate} at {formattedTime}
                    </time>
                  </dd>
                </div>

                <div className={styles.eventCard__detailRow}>
                  <dt>Type</dt>
                  <dd>{eventTypeLabels[event.eventType]}</dd>
                </div>

                {event.buyIn && (
                  <div className={styles.eventCard__detailRow}>
                    <dt>Buy-in</dt>
                    <dd>₹{event.buyIn.toLocaleString('en-IN')}</dd>
                  </div>
                )}

                {event.prizePool && (
                  <div className={styles.eventCard__detailRow}>
                    <dt>Prize Pool</dt>
                    <dd>{event.prizePool}</dd>
                  </div>
                )}
              </dl>

              {event.description && (
                <p className={styles.eventCard__description}>{event.description}</p>
              )}

              <Button variant="gold" size="sm" className={styles.eventCard__cta}>
                Register Now
              </Button>
            </div>

            {/* Back pattern */}
            <div className={styles.eventCard__backPattern} aria-hidden="true" />
          </div>
        </div>
      </motion.article>
    );
  }
);

EventCard.displayName = 'EventCard';

export default EventCard;

