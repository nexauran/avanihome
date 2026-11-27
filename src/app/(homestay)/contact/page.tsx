import React from 'react';
import type { Metadata } from 'next';
import LocationSection from '@/components/homestay/LocationSection';
import InquiryAndFaqSection from '@/components/homestay/InquiryAndFaqSection';

export const metadata: Metadata = {
  title: 'Contact & Temple Location | Avani Home Stay Muzhakkunnu',
  description:
    'Contact Avani Home Stay in Thalipoyil, Muzhakkunnu (3 mins to Mridangasaileshwari Temple). Call host Nithya Suresh at +91 97474 10555 or book on WhatsApp.',
  alternates: {
    canonical: 'https://avanihome.in/contact',
  },
  openGraph: {
    title: 'Contact & Temple Location | Avani Home Stay Muzhakkunnu',
    description:
      'Contact Avani Home Stay in Thalipoyil, Muzhakkunnu (3 mins to Mridangasaileshwari Temple). Call host Nithya Suresh at +91 97474 10555 or book on WhatsApp.',
    url: 'https://avanihome.in/contact',
    siteName: 'Avani Home Stay',
    images: [{ url: '/images/hero-homestay.webp', width: 1200, height: 630, alt: 'Avani Home Stay Location and Contact' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact & Temple Location | Avani Home Stay Muzhakkunnu',
    description:
      'Mridangasaileshwari Temple directions, host phone numbers & direct WhatsApp reservation in Kannur.',
    images: ['/images/hero-homestay.webp'],
  },
};

export default function ContactPage() {
  return (
    <div className="pt-4 pb-12">
      {/* Semantic SEO H1 */}
      <h1 className="sr-only">Contact Avani Home Stay, Mridangasaileshwari Temple Directions & Reservations</h1>

      {/* Temple Proximity, Interactive Google Map & Transit Matrix */}
      <LocationSection />

      {/* Direct Reservation Inquiry Console & FAQ Accordion */}
      <InquiryAndFaqSection />
    </div>
  );
}
