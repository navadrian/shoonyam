'use client';

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { SuitIcon } from '@/components/ui/SuitIcon';
import styles from './LocationMap.module.css';

export interface LocationMapProps {
  /** Full address */
  address: string;
  /** Google Maps embed URL */
  mapUrl?: string;
  /** Google Maps directions URL */
  directionsUrl?: string;
  /** Additional directions/landmarks */
  directions?: string;
  /** Nearby landmarks */
  landmarks?: string[];
  /** Additional class name */
  className?: string;
}

/**
 * LocationMap - Displays location with map embed and directions
 */
export const LocationMap = forwardRef<HTMLDivElement, LocationMapProps>(
  (
    {
      address,
      mapUrl,
      directionsUrl,
      directions,
      landmarks = [],
      className = '',
    },
    ref
  ) => {
    const locationClasses = [styles.location, className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={locationClasses}>
        <div className={styles.location__content}>
          {/* Address card */}
          <motion.div
            className={styles.location__card}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className={styles.location__cardHeader}>
              <SuitIcon suit="club" size="lg" />
              <h3 className={styles.location__title}>Find Us</h3>
            </div>

            <address className={styles.location__address}>
              {address}
            </address>

            {directions && (
              <div className={styles.location__directions}>
                <h4>Directions</h4>
                <p>{directions}</p>
              </div>
            )}

            {landmarks.length > 0 && (
              <div className={styles.location__landmarks}>
                <h4>Nearby Landmarks</h4>
                <ul>
                  {landmarks.map((landmark, index) => (
                    <li key={index}>
                      <SuitIcon suit="diamond" size="xs" />
                      {landmark}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {directionsUrl && (
              <Button
                variant="gold"
                size="md"
                className={styles.location__cta}
                onClick={() => window.open(directionsUrl, '_blank')}
                iconRight={
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
                  </svg>
                }
              >
                Get Directions
              </Button>
            )}
          </motion.div>

          {/* Map embed */}
          <motion.div
            className={styles.location__map}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {mapUrl ? (
              <iframe
                src={mapUrl}
                className={styles.location__iframe}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shoonyam Poker Location"
              />
            ) : (
              <div className={styles.location__placeholder}>
                <SuitIcon suit="spade" size="2xl" colored={false} />
                <p>Map coming soon</p>
              </div>
            )}

            {/* Card corner decoration */}
            <div className={styles.location__mapCorner} aria-hidden="true">
              <SuitIcon suit="club" size="sm" />
            </div>
          </motion.div>
        </div>
      </div>
    );
  }
);

LocationMap.displayName = 'LocationMap';

export default LocationMap;

