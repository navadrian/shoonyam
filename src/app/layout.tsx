import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shoonyam | Bangalore\'s Premier Poker Room',
  description: 'Experience the thrill of poker at Shoonyam - Bangalore\'s most exclusive poker room. Join our tournaments, cash games, and special events.',
  keywords: ['poker', 'poker room', 'bangalore', 'poker tournament', 'texas holdem', 'shoonyam'],
  authors: [{ name: 'Shoonyam Poker' }],
  openGraph: {
    title: 'Shoonyam | Bangalore\'s Premier Poker Room',
    description: 'Experience the thrill of poker at Shoonyam - Bangalore\'s most exclusive poker room.',
    url: 'https://shoonyam.com',
    siteName: 'Shoonyam',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shoonyam | Bangalore\'s Premier Poker Room',
    description: 'Experience the thrill of poker at Shoonyam - Bangalore\'s most exclusive poker room.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0A0A0A',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
