import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Impossible Car Stunt - Play Free Online Racing Game',
  description: 'Experience the ultimate impossible car stunt racing game! Drive on sky-high tracks, perform gravity-defying stunts, and master challenging impossible tracks. Play free now in your browser!',
  keywords: 'impossible car stunt, car racing game, stunt driving, online racing game, free browser game, 3D racing, impossible tracks',
  authors: [{ name: 'Impossible Car Stunt' }],
  creator: 'Impossible Car Stunt',
  publisher: 'Impossible Car Stunt',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://www.impossiblecarstunt.net'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Impossible Car Stunt - Play Free Online Racing Game',
    description: 'Experience the ultimate impossible car stunt racing game with gravity-defying tracks!',
    url: 'https://www.impossiblecarstunt.net',
    siteName: 'Impossible Car Stunt',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/impossible-car-stunt.jpeg',
        width: 1200,
        height: 630,
        alt: 'Impossible Car Stunt Game',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Impossible Car Stunt - Play Free Online Racing Game',
    description: 'Experience the ultimate impossible car stunt racing game with gravity-defying tracks!',
    images: ['/impossible-car-stunt.jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-touch-icon.svg', type: 'image/svg+xml' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/favicon.svg',
        color: '#ea580c',
      },
    ],
  },
  manifest: '/site.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Car Stunt',
  },
  applicationName: 'Impossible Car Stunt',
  category: 'games',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#ea580c" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0f172a" media="(prefers-color-scheme: dark)" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Car Stunt" />
        <meta name="application-name" content="Impossible Car Stunt" />
        <meta name="msapplication-TileColor" content="#ea580c" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <link rel="canonical" href="https://www.impossiblecarstunt.net" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
