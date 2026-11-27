import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#737F58',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://avanihome.in'),
  title: {
    template: '%s | Avani Home Stay Muzhakkunnu',
    default: 'Avani Home Stay | Heritage Homestay near Mridangasaileshwari Temple, Kannur',
  },
  description:
    'Peaceful Kerala country homestay at Thekkeparappallil in Thalipoyil, Muzhakkunnu. 3 mins to Mridangasaileshwari Temple. 17 beds across 3 suite wings, split AC, authentic home-cooked Malabar meals & outdoor badminton court.',
  keywords: [
    'Homestay in Muzhakkunnu',
    'Homestay near Mridangasaileshwari Temple',
    'Homestay in Kannur Kerala',
    'Family homestay Kannur',
    'Homestay with badminton court Kerala',
    'Avani Home Stay',
    'Thalipoyil homestay',
    'Muzhakkunnu accommodation',
  ],
  authors: [{ name: 'Nithya Suresh', url: 'https://avanihome.in' }],
  creator: 'Avani Home Stay',
  publisher: 'Avani Home Stay',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://avanihome.in',
    siteName: 'Avani Home Stay',
    title: 'Avani Home Stay | Heritage Homestay near Mridangasaileshwari Temple, Kannur',
    description:
      'Tranquil Kerala country homestead in Thalipoyil, Muzhakkunnu. 3 mins from Mridangasaileshwari Temple. 17 beds, split AC suites, home-cooked food & floodlit badminton court.',
    images: [
      {
        url: '/images/hero-homestay.webp',
        width: 1200,
        height: 630,
        alt: 'Avani Home Stay Night Exterior in Muzhakkunnu, Kannur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Avani Home Stay | Heritage Homestay in Muzhakkunnu, Kannur',
    description:
      'Serene Kerala country homestay 3 mins from Mridangasaileshwari Temple. 17 beds, home-cooked Kerala cuisine & private badminton court.',
    images: ['/images/hero-homestay.webp'],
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
      { url: '/icon', sizes: '32x32', type: 'image/png' },
      { url: '/images/logo.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/logo.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon', sizes: '180x180', type: 'image/png' }],
    apple: [{ url: '/images/logo.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#FAFBF6] text-[#1A2519] antialiased selection:bg-[#E5E8CE] selection:text-[#1A2519]">
        {children}
      </body>
    </html>
  );
}
