import React from 'react';
import type { Metadata } from 'next';
import HomestayHero from '@/components/homestay/Hero';
import QuickBookingBar from '@/components/homestay/QuickBookingBar';
import RoomsSection from '@/components/homestay/RoomsSection';
import AboutSection from '@/components/homestay/AboutSection';
import AmenitiesSection from '@/components/homestay/AmenitiesSection';
import TestimonialsSection from '@/components/homestay/TestimonialsSection';
import LocationSection from '@/components/homestay/LocationSection';
import InquiryAndFaqSection from '@/components/homestay/InquiryAndFaqSection';

export const metadata: Metadata = {
  title: 'Avani Home Stay | Heritage Homestay in Muzhakkunnu, Kannur',
  description:
    'Book your stay at Avani Home Stay, Muzhakkunnu. 3 mins from Mridangasaileshwari Temple. 17 beds across 3 AC suites, home-cooked Kerala food & badminton court.',
  alternates: {
    canonical: 'https://avanihome.in',
  },
  openGraph: {
    title: 'Avani Home Stay | Heritage Homestay in Muzhakkunnu, Kannur',
    description:
      'Tranquil Kerala country homestead in Thalipoyil, Muzhakkunnu. 3 mins from Mridangasaileshwari Temple. 17 beds, split AC suites, home-cooked food & floodlit badminton court.',
    url: 'https://avanihome.in',
    siteName: 'Avani Home Stay',
    images: [
      {
        url: '/images/hero-homestay.webp',
        width: 1200,
        height: 630,
        alt: 'Avani Home Stay Night View in Muzhakkunnu Kannur',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Avani Home Stay | Heritage Homestay in Muzhakkunnu, Kannur',
    description:
      'Heritage Kerala country homestay 3 mins from Mridangasaileshwari Temple. 17 beds, home-cooked Kerala cuisine & badminton court.',
    images: ['/images/hero-homestay.webp'],
  },
};

export default function HomestayHomePage() {
  return (
    <>
      {/* Hero Section with H1 */}
      <HomestayHero />

      {/* Accommodations & Suites Grid */}
      <RoomsSection />

      {/* Quick Booking Bar Widget */}
      <QuickBookingBar />

      {/* Our Roots & Heritage Section */}
      <AboutSection />

      {/* Thoughtful Hospitality / Amenities Grid */}
      <AmenitiesSection />

      {/* Part 7: Echoes of Malabar Hospitality / Guest Reviews & Pilgrim Stories */}
      <TestimonialsSection />

      {/* Part 8: Mridangasaileshwari Temple Proximity, Location & Interactive Map */}
      <LocationSection />

      {/* Part 9: Direct Reservation Inquiry Form & Frequently Asked Questions */}
      <InquiryAndFaqSection />
    </>
  );
}
