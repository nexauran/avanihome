import React from 'react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';
import { INITIAL_ROOMS } from '@/lib/data/homestayData';

export function HomestayJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['LodgingBusiness', 'BedAndBreakfast', 'LocalBusiness'],
    '@id': 'https://avanihome.in/#homestay',
    name: 'Avani Home Stay',
    alternateName: ['Avani Homestay Muzhakkunnu', 'Thekkeparappallil Homestead'],
    url: 'https://avanihome.in',
    logo: 'https://avanihome.in/images/logo.png',
    image: [
      'https://avanihome.in/images/hero-homestay.webp',
      'https://avanihome.in/images/hero-aerial-bg.webp',
      'https://avanihome.in/images/experience/badminton.webp',
    ],
    description:
      'Peaceful Kerala country homestay at Thekkeparappallil in Thalipoyil, Muzhakkunnu. Located 3 minutes from Mridangasaileshwari Temple. Features 17 beds across 3 air-conditioned suite wings, home-cooked Malabar meals, and an outdoor floodlit badminton court.',
    telephone: '+919747410555',
    email: 'aavanihomestay@gmail.com',
    priceRange: '₹₹',
    checkinTime: '13:00',
    checkoutTime: '11:00',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, Net Banking, Credit Card',
    petsAllowed: false,
    smokingAllowed: false,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Thekkeparappallil, Thalipoyil, Muzhakkunnu – Edathotty Rd',
      addressLocality: 'Muzhakkunnu',
      addressRegion: 'Kerala',
      postalCode: '670673',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 11.9782542,
      longitude: 75.7589255,
    },
    hasMap: HOMESTAY_CONFIG.location.googleMapsDirectionsUrl,
    numberOfRooms: 3,
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Air Conditioning', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'High-Speed Wi-Fi', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Outdoor Floodlit Badminton Court', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Home-Cooked Kerala Meals', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Free Private Gated Parking', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Power Backup & Hot Water', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Proximity to Mridangasaileshwari Temple (1.2 km)', value: true },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: 28,
      bestRating: '5',
      worstRating: '1',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://avanihome.in/#website',
    name: 'Avani Home Stay',
    url: 'https://avanihome.in',
    description: 'Official website of Avani Home Stay in Muzhakkunnu, Kannur, Kerala.',
    publisher: {
      '@type': 'Organization',
      name: 'Avani Home Stay',
      logo: 'https://avanihome.in/images/logo.png',
      url: 'https://avanihome.in',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQPageJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What are the check-in and check-out timings at Avani Home Stay?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Standard check-in is from 1:00 PM onwards, and check-out is by 11:00 AM. Flexible timings are available upon advance request, especially for early morning Mridangasaileshwari temple darshan arrivals.',
        },
      },
      {
        '@type': 'Question',
        name: 'How close is Avani Home Stay to Mridangasaileshwari Temple?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Avani Home Stay in Thalipoyil is exactly 1.2 km (a 3-minute drive or short walk) from the historic Mridangasaileshwari Temple in Muzhakkunnu. Hosts provide guidance on morning darshan and pooja timings.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are authentic Kerala meals provided?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! Freshly prepared homestyle Kerala breakfasts (appams, puttu, kadala curry) and traditional vegetarian or Malabar feasts are prepared upon prior request using local spices.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can we book the entire homestay for family reunions or pilgrimage groups?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, our Full Homestay Buyout offers 17 beds and 12 bathrooms across all 3 suites, private gated palm compound, and outdoor floodlit badminton court for 15 to 40+ guests.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is there parking space for cars and buses?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we provide secure, gated private parking inside the compound for 4+ large SUVs, family cars, or traveller tempo buses completely free of charge.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are rooms air-conditioned and is power backup available?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. All master guest bedrooms feature split air conditioning, and inverter power backup ensures uninterrupted lighting, fans, and Wi-Fi.',
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function RoomJsonLd({ slug }: { slug: string }) {
  const room = INITIAL_ROOMS.find((r) => r.slug === slug);
  if (!room) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'HotelRoom',
    name: room.name,
    description: room.description,
    image: `https://avanihome.in${room.featuredImage}`,
    bed: {
      '@type': 'BedDetails',
      numberOfBeds: room.beds,
    },
    occupancy: {
      '@type': 'QuantitativeValue',
      maxValue: room.maxGuests,
    },
    offers: {
      '@type': 'Offer',
      price: room.pricePerNight,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: `https://avanihome.in/rooms/${room.slug}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
