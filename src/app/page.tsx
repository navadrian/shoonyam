'use client';

import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { Section } from '@/components/layout/Section';
import { Footer } from '@/components/layout/Footer';
import { CardFrame } from '@/components/layout/CardFrame';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { SuitIcon, SpadeIcon, HeartIcon, DiamondIcon, ClubIcon } from '@/components/ui/SuitIcon';
import { EventDeck } from '@/components/features/EventDeck';
import { ContactForm } from '@/components/features/ContactForm';
import { LocationMap } from '@/components/features/LocationMap';
import { EventData } from '@/components/features/EventCard';
import styles from './page.module.css';

// Mock data - In production, this would come from Contentful
const mockEvents: EventData[] = [
  {
    id: '1',
    title: 'Friday Night Freezeout',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    eventType: 'tournament',
    buyIn: 5000,
    prizePool: '₹2,00,000 GTD',
    description: 'Weekly tournament with guaranteed prize pool',
    suit: 'spade',
  },
  {
    id: '2',
    title: 'Sunday High Roller',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    eventType: 'tournament',
    buyIn: 25000,
    prizePool: '₹10,00,000 GTD',
    description: 'Premium tournament for serious players',
    suit: 'heart',
  },
  {
    id: '3',
    title: 'Cash Game Night',
    date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    eventType: 'cash',
    description: 'Tables running all night - 25/50 to 200/400',
    suit: 'diamond',
  },
  {
    id: '4',
    title: 'Satellite to WSOP',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    eventType: 'satellite',
    buyIn: 10000,
    prizePool: 'WSOP Package',
    description: 'Win your seat to the World Series of Poker',
    suit: 'club',
  },
  {
    id: '5',
    title: 'Ladies Night Special',
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    eventType: 'special',
    buyIn: 2500,
    prizePool: '₹75,000 GTD',
    description: 'Exclusive tournament for women players',
    suit: 'heart',
  },
];

const rulesData = [
  {
    suit: 'spade' as const,
    title: 'Game Rules',
    rules: ['No Limit Texas Hold\'em', 'Standard deck (no jokers)', 'Blinds posted before cards dealt', 'Two down cards per player'],
  },
  {
    suit: 'heart' as const,
    title: 'House Rules',
    rules: ['Mobile phones away from table', 'English only at the table', 'No rabbit hunting', 'One player per hand'],
  },
  {
    suit: 'diamond' as const,
    title: 'Etiquette',
    rules: ['Respect all players', 'Act in turn', 'Keep cards visible', 'No slow-rolling'],
  },
  {
    suit: 'club' as const,
    title: 'Buy-in Policy',
    rules: ['Min buy-in: 50 BB', 'Max buy-in: 200 BB', 'Re-buy allowed anytime', 'Chips stay on table'],
  },
];

export default function Home() {
  return (
    <CardFrame isViewport showCorners>
      <Header transparent />

      <main role="main">
        {/* Hero Section */}
        <Section
          id="hero"
          variant="default"
          spacing="none"
          container={false}
          className={styles.hero}
        >
          <div className={styles.hero__background}>
            <div className={styles.hero__suits} aria-hidden="true">
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.05, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                <SpadeIcon size="2xl" colored={false} />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.05, scale: 1 }}
                transition={{ delay: 0.7, duration: 1 }}
              >
                <HeartIcon size="2xl" colored={false} />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.05, scale: 1 }}
                transition={{ delay: 0.9, duration: 1 }}
              >
                <DiamondIcon size="2xl" colored={false} />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.05, scale: 1 }}
                transition={{ delay: 1.1, duration: 1 }}
              >
                <ClubIcon size="2xl" colored={false} />
              </motion.div>
            </div>
          </div>

          <div className={styles.hero__content}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <Text
                as="span"
                variant="overline"
                color="gold"
                className={styles.hero__overline}
              >
                Bangalore&apos;s Premier Poker Room
              </Text>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <Text
                as="h1"
                variant="display"
                size="6xl"
                color="inverse"
                className={styles.hero__title}
              >
                SHOONYAM
              </Text>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Text
                as="p"
                variant="body"
                size="lg"
                color="secondary"
                className={styles.hero__subtitle}
              >
                Where skill meets fortune. Experience poker like never before
                in an atmosphere of elegance and excitement.
              </Text>
            </motion.div>

            <motion.div
              className={styles.hero__cta}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <Button variant="gold" size="lg">
                View Events
              </Button>
              <Button variant="outline" size="lg">
                Contact Us
              </Button>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className={styles.hero__scroll}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
          >
            <span>Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              ↓
            </motion.div>
          </motion.div>
        </Section>

        {/* Events Section */}
        <Section
          id="events"
          titleId="events-title"
          variant="dark"
          spacing="xl"
          container={false}
        >
          <EventDeck events={mockEvents} title="Upcoming Events" />
        </Section>

        {/* About Section */}
        <Section
          id="about"
          titleId="about-title"
          variant="default"
          spacing="xl"
          animate
        >
          <div className={styles.about}>
            <div className={styles.about__content}>
              <Text as="h2" id="about-title" variant="heading" gradient>
                The Story of Shoonyam
              </Text>
              <Text variant="body" color="secondary">
                Born from a passion for the game, Shoonyam represents the pinnacle
                of poker in Bangalore. Our name, meaning &quot;zero&quot; in Sanskrit,
                symbolizes the clean slate every player starts with — and the
                infinite possibilities that await.
              </Text>
              <Text variant="body" color="secondary">
                With state-of-the-art tables, professional dealers, and an
                atmosphere that blends sophistication with comfort, we&apos;ve created
                a space where both beginners and seasoned pros can enjoy the
                beautiful game of poker.
              </Text>

              <div className={styles.about__stats}>
                <div className={styles.about__stat}>
                  <Text variant="display" size="3xl" gradient>10+</Text>
                  <Text variant="caption" color="secondary">Tables</Text>
                </div>
                <div className={styles.about__stat}>
                  <Text variant="display" size="3xl" gradient>24/7</Text>
                  <Text variant="caption" color="secondary">Action</Text>
                </div>
                <div className={styles.about__stat}>
                  <Text variant="display" size="3xl" gradient>₹50L+</Text>
                  <Text variant="caption" color="secondary">Monthly Prizes</Text>
                </div>
              </div>
            </div>

            <div className={styles.about__visual}>
              <motion.div
                className={styles.about__cards}
                initial={{ opacity: 0, rotateY: -20 }}
                whileInView={{ opacity: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <Card variant="default" corners className={styles.about__card}>
                  <CardBody>
                    <SpadeIcon size="2xl" />
                  </CardBody>
                </Card>
                <Card variant="default" corners className={styles.about__card}>
                  <CardBody>
                    <HeartIcon size="2xl" />
                  </CardBody>
                </Card>
              </motion.div>
            </div>
          </div>
        </Section>

        {/* Rules Section */}
        <Section
          id="rules"
          titleId="rules-title"
          variant="felt"
          spacing="xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.rules__header}
          >
            <Text as="h2" id="rules-title" variant="heading" color="inverse" align="center">
              House Rules
            </Text>
            <Text variant="body" color="secondary" align="center">
              Play fair, play smart, play Shoonyam
            </Text>
          </motion.div>

          <div className={styles.rules__grid}>
            {rulesData.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card variant="glass" className={styles.rules__card}>
                  <CardBody>
                    <div className={styles.rules__cardHeader}>
                      <SuitIcon suit={category.suit} size="lg" />
                      <Text as="h3" variant="subheading" color="gold">
                        {category.title}
                      </Text>
                    </div>
                    <ul className={styles.rules__list}>
                      {category.rules.map((rule, i) => (
                        <li key={i}>
                          <SuitIcon suit={category.suit} size="xs" />
                          {rule}
                        </li>
                      ))}
                    </ul>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Location Section */}
        <Section
          id="location"
          titleId="location-title"
          variant="dark"
          spacing="xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.location__header}
          >
            <Text as="h2" id="location-title" variant="heading" color="inverse">
              Find Us
            </Text>
          </motion.div>

          <LocationMap
            address="123 MG Road, Bangalore, Karnataka 560001"
            directions="Located in the heart of Bangalore, easily accessible by metro. Exit at MG Road station and walk 5 minutes towards Brigade Road."
            landmarks={[
              'Near Brigade Road',
              '5 min from MG Road Metro',
              'Opposite UB City Mall',
            ]}
            directionsUrl="https://maps.google.com"
          />
        </Section>

        {/* Contact Section */}
        <Section
          id="contact"
          titleId="contact-title"
          variant="default"
          spacing="xl"
        >
          <div className={styles.contact}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={styles.contact__header}
            >
              <Text as="h2" id="contact-title" variant="heading" gradient>
                Get in Touch
              </Text>
              <Text variant="body" color="secondary">
                Have questions? Want to book a table? Reach out to us!
              </Text>
            </motion.div>

            <ContactForm
              whatsappNumber="+919876543210"
              email="play@shoonyam.com"
            />
          </div>
        </Section>
      </main>

      <Footer
        contact={{
          phone: '+91 98765 43210',
          email: 'play@shoonyam.com',
          whatsapp: '+919876543210',
          address: '123 MG Road, Bangalore, Karnataka 560001',
        }}
        socialLinks={[
          { platform: 'Instagram', url: 'https://instagram.com/shoonyam' },
          { platform: 'Twitter', url: 'https://twitter.com/shoonyam' },
        ]}
      />
    </CardFrame>
  );
}
