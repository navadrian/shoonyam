/**
 * Shoonyam - Contentful Client
 * CMS integration with data fetching utilities
 */

import { createClient, Asset } from 'contentful';
import { Document } from '@contentful/rich-text-types';
import { Suit } from '@/components/ui/SuitIcon';

/* ===== CLIENT SETUP ===== */

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID || '',
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN || '',
});

const previewClient = createClient({
  space: process.env.CONTENTFUL_SPACE_ID || '',
  accessToken: process.env.CONTENTFUL_PREVIEW_TOKEN || '',
  host: 'preview.contentful.com',
});

const getClient = (preview = false) => (preview ? previewClient : client);

/* ===== OUTPUT TYPES ===== */

export interface Event {
  id: string;
  title: string;
  slug: string;
  date: Date;
  eventType: 'tournament' | 'cash' | 'special' | 'satellite';
  buyIn?: number;
  prizePool?: string;
  description?: Document;
  shortDescription?: string;
  imageUrl?: string;
  suit: Suit;
  featured: boolean;
  registrationOpen: boolean;
}

export interface About {
  heading: string;
  subheading?: string;
  content: Document;
  images: string[];
  stats: { label: string; value: string }[];
}

export interface Rules {
  id: string;
  category: string;
  order: number;
  rules: Document;
  icon?: string;
}

export interface Location {
  address: string;
  googleMapsEmbedUrl?: string;
  googleMapsDirectionsUrl?: string;
  directions?: Document;
  landmarks: string[];
  operatingHours?: string;
}

export interface Contact {
  whatsappNumber?: string;
  phone?: string;
  email?: string;
  socialLinks: { platform: string; url: string }[];
}

export interface Hero {
  title: string;
  subtitle?: string;
  backgroundImageUrl?: string;
  ctaText?: string;
  ctaLink?: string;
}

/* ===== HELPER FUNCTIONS ===== */

function getAssetUrl(asset: Asset | undefined): string | undefined {
  if (!asset?.fields?.file?.url) return undefined;
  const url = asset.fields.file.url;
  return typeof url === 'string' ? `https:${url}` : undefined;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type QueryParams = Record<string, any>;

/* ===== DATA FETCHERS ===== */

export async function getEvents(preview = false): Promise<Event[]> {
  try {
    const query: QueryParams = {
      content_type: 'event',
      order: ['fields.date'],
      'fields.date[gte]': new Date().toISOString(),
    };
    
    const response = await getClient(preview).getEntries(query);

    return response.items.map((entry) => {
      const fields = entry.fields as Record<string, unknown>;
      return {
        id: entry.sys.id,
        title: fields.title as string,
        slug: fields.slug as string,
        date: new Date(fields.date as string),
        eventType: fields.eventType as Event['eventType'],
        buyIn: fields.buyIn as number | undefined,
        prizePool: fields.prizePool as string | undefined,
        description: fields.description as Document | undefined,
        shortDescription: fields.shortDescription as string | undefined,
        imageUrl: getAssetUrl(fields.image as Asset | undefined),
        suit: fields.suit as Suit,
        featured: (fields.featured as boolean) ?? false,
        registrationOpen: (fields.registrationOpen as boolean) ?? true,
      };
    });
  } catch (error) {
    console.error('Error fetching events:', error);
    return [];
  }
}

export async function getEvent(slug: string, preview = false): Promise<Event | null> {
  try {
    const query: QueryParams = {
      content_type: 'event',
      'fields.slug': slug,
      limit: 1,
    };
    
    const response = await getClient(preview).getEntries(query);

    if (response.items.length === 0) return null;
    
    const entry = response.items[0];
    const fields = entry.fields as Record<string, unknown>;
    
    return {
      id: entry.sys.id,
      title: fields.title as string,
      slug: fields.slug as string,
      date: new Date(fields.date as string),
      eventType: fields.eventType as Event['eventType'],
      buyIn: fields.buyIn as number | undefined,
      prizePool: fields.prizePool as string | undefined,
      description: fields.description as Document | undefined,
      shortDescription: fields.shortDescription as string | undefined,
      imageUrl: getAssetUrl(fields.image as Asset | undefined),
      suit: fields.suit as Suit,
      featured: (fields.featured as boolean) ?? false,
      registrationOpen: (fields.registrationOpen as boolean) ?? true,
    };
  } catch (error) {
    console.error('Error fetching event:', error);
    return null;
  }
}

export async function getFeaturedEvents(preview = false): Promise<Event[]> {
  try {
    const query: QueryParams = {
      content_type: 'event',
      order: ['fields.date'],
      'fields.date[gte]': new Date().toISOString(),
      'fields.featured': true,
      limit: 5,
    };
    
    const response = await getClient(preview).getEntries(query);

    return response.items.map((entry) => {
      const fields = entry.fields as Record<string, unknown>;
      return {
        id: entry.sys.id,
        title: fields.title as string,
        slug: fields.slug as string,
        date: new Date(fields.date as string),
        eventType: fields.eventType as Event['eventType'],
        buyIn: fields.buyIn as number | undefined,
        prizePool: fields.prizePool as string | undefined,
        description: fields.description as Document | undefined,
        shortDescription: fields.shortDescription as string | undefined,
        imageUrl: getAssetUrl(fields.image as Asset | undefined),
        suit: fields.suit as Suit,
        featured: true,
        registrationOpen: (fields.registrationOpen as boolean) ?? true,
      };
    });
  } catch (error) {
    console.error('Error fetching featured events:', error);
    return [];
  }
}

export async function getAbout(preview = false): Promise<About | null> {
  try {
    const query: QueryParams = {
      content_type: 'about',
      limit: 1,
    };
    
    const response = await getClient(preview).getEntries(query);

    if (response.items.length === 0) return null;
    
    const entry = response.items[0];
    const fields = entry.fields as Record<string, unknown>;
    const images = (fields.images as Asset[] | undefined) ?? [];
    
    return {
      heading: fields.heading as string,
      subheading: fields.subheading as string | undefined,
      content: fields.content as Document,
      images: images.map((img) => getAssetUrl(img) || '').filter(Boolean),
      stats: (fields.stats as { label: string; value: string }[]) ?? [],
    };
  } catch (error) {
    console.error('Error fetching about:', error);
    return null;
  }
}

export async function getRules(preview = false): Promise<Rules[]> {
  try {
    const query: QueryParams = {
      content_type: 'rules',
      order: ['fields.order'],
    };
    
    const response = await getClient(preview).getEntries(query);

    return response.items.map((entry) => {
      const fields = entry.fields as Record<string, unknown>;
      return {
        id: entry.sys.id,
        category: fields.category as string,
        order: fields.order as number,
        rules: fields.rules as Document,
        icon: fields.icon as string | undefined,
      };
    });
  } catch (error) {
    console.error('Error fetching rules:', error);
    return [];
  }
}

export async function getLocation(preview = false): Promise<Location | null> {
  try {
    const query: QueryParams = {
      content_type: 'location',
      limit: 1,
    };
    
    const response = await getClient(preview).getEntries(query);

    if (response.items.length === 0) return null;
    
    const entry = response.items[0];
    const fields = entry.fields as Record<string, unknown>;
    
    return {
      address: fields.address as string,
      googleMapsEmbedUrl: fields.googleMapsEmbedUrl as string | undefined,
      googleMapsDirectionsUrl: fields.googleMapsDirectionsUrl as string | undefined,
      directions: fields.directions as Document | undefined,
      landmarks: (fields.landmarks as string[]) ?? [],
      operatingHours: fields.operatingHours as string | undefined,
    };
  } catch (error) {
    console.error('Error fetching location:', error);
    return null;
  }
}

export async function getContact(preview = false): Promise<Contact | null> {
  try {
    const query: QueryParams = {
      content_type: 'contact',
      limit: 1,
    };
    
    const response = await getClient(preview).getEntries(query);

    if (response.items.length === 0) return null;
    
    const entry = response.items[0];
    const fields = entry.fields as Record<string, unknown>;
    
    return {
      whatsappNumber: fields.whatsappNumber as string | undefined,
      phone: fields.phone as string | undefined,
      email: fields.email as string | undefined,
      socialLinks: (fields.socialLinks as { platform: string; url: string }[]) ?? [],
    };
  } catch (error) {
    console.error('Error fetching contact:', error);
    return null;
  }
}

export async function getHero(preview = false): Promise<Hero | null> {
  try {
    const query: QueryParams = {
      content_type: 'hero',
      limit: 1,
    };
    
    const response = await getClient(preview).getEntries(query);

    if (response.items.length === 0) return null;
    
    const entry = response.items[0];
    const fields = entry.fields as Record<string, unknown>;
    
    return {
      title: fields.title as string,
      subtitle: fields.subtitle as string | undefined,
      backgroundImageUrl: getAssetUrl(fields.backgroundImage as Asset | undefined),
      ctaText: fields.ctaText as string | undefined,
      ctaLink: fields.ctaLink as string | undefined,
    };
  } catch (error) {
    console.error('Error fetching hero:', error);
    return null;
  }
}

/* ===== AGGREGATE FETCHER ===== */

export async function getSiteData(preview = false) {
  const [hero, about, events, rules, location, contact] = await Promise.all([
    getHero(preview),
    getAbout(preview),
    getEvents(preview),
    getRules(preview),
    getLocation(preview),
    getContact(preview),
  ]);

  return {
    hero,
    about,
    events,
    rules,
    location,
    contact,
  };
}
