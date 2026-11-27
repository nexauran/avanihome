import React from 'react';
import type { Metadata } from 'next';
import RoomsSection from '@/components/homestay/RoomsSection';
import QuickBookingBar from '@/components/homestay/QuickBookingBar';

export const metadata: Metadata = {
  title: 'Suites & 17-Bed Buyout | Avani Home Stay Muzhakkunnu',
  description:
    'Explore our 3 spacious AC suites and 17-bed full homestay buyout in Muzhakkunnu, Kannur. Spotless en-suite baths, home-cooked food & badminton court.',
  alternates: {
    canonical: 'https://avanihome.in/rooms',
  },
  openGraph: {
    title: 'Suites & 17-Bed Buyout | Avani Home Stay Muzhakkunnu',
    description:
      'Explore our 3 spacious AC suites and 17-bed full homestay buyout in Muzhakkunnu, Kannur. Spotless en-suite baths, home-cooked food & badminton court.',
    url: 'https://avanihome.in/rooms',
    siteName: 'Avani Home Stay',
    images: [{ url: '/images/rooms/room-1.webp', width: 1200, height: 800, alt: 'Suites at Avani Home Stay Muzhakkunnu' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Suites & 17-Bed Buyout | Avani Home Stay Muzhakkunnu',
    description:
      'Spacious AC suites and 17-bed full homestay buyout in Muzhakkunnu, Kannur. 3 mins from Mridangasaileshwari Temple.',
    images: ['/images/rooms/room-1.webp'],
  },
};

export default function RoomsPage() {
  return (
    <div className="pt-4 pb-12">
      {/* Hidden SEO H1 for semantic hierarchy */}
      <h1 className="sr-only">Accommodations, Suites & Full Buyout at Avani Home Stay Muzhakkunnu</h1>

      {/* Rooms & Suites Grid with 17-bed Buyout Banner */}
      <RoomsSection />

      {/* Embedded Quick Booking Bar for Instant Rates */}
      <div className="py-4">
        <QuickBookingBar />
      </div>
    </div>
  );
}
