import React from 'react';
import type { Metadata } from 'next';
import AmenitiesSection from '@/components/homestay/AmenitiesSection';
import QuickBookingBar from '@/components/homestay/QuickBookingBar';

export const metadata: Metadata = {
  title: 'Amenities & Badminton Court | Avani Home Stay Muzhakkunnu',
  description:
    'Enjoy modern amenities at Avani Home Stay: floodlit outdoor badminton court, split AC, home-cooked Kerala cuisine, fast Wi-Fi & gated parking in Kannur.',
  alternates: {
    canonical: 'https://avanihome.in/amenities',
  },
  openGraph: {
    title: 'Amenities & Badminton Court | Avani Home Stay Muzhakkunnu',
    description:
      'Enjoy modern amenities at Avani Home Stay: floodlit outdoor badminton court, split AC, home-cooked Kerala cuisine, fast Wi-Fi & gated parking in Kannur.',
    url: 'https://avanihome.in/amenities',
    siteName: 'Avani Home Stay',
    images: [{ url: '/images/experience/badminton.webp', width: 1200, height: 800, alt: 'Floodlit Badminton Court at Avani Home Stay' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amenities & Badminton Court | Avani Home Stay Muzhakkunnu',
    description:
      'Outdoor floodlit badminton court, AC suites, authentic Kerala cuisine & gated compound in Muzhakkunnu, Kannur.',
    images: ['/images/experience/badminton.webp'],
  },
};

export default function AmenitiesPage() {
  return (
    <div className="pt-4 pb-12">
      {/* Semantic SEO H1 */}
      <h1 className="sr-only">Homestay Amenities, Badminton Court & Kerala Dining in Muzhakkunnu</h1>

      {/* 8 Elevated Amenity Cards & Group Booking Console */}
      <AmenitiesSection />

      {/* Quick Booking Bar */}
      <div className="py-4">
        <QuickBookingBar />
      </div>
    </div>
  );
}
