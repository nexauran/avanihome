import React from 'react';
import type { Metadata } from 'next';
import TestimonialsSection from '@/components/homestay/TestimonialsSection';
import { Star, Quote, CheckCircle2, MapPin, Calendar, Users, MessageSquare } from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

export const metadata: Metadata = {
  title: 'Guest Reviews & Pilgrim Reflections | Avani Home Stay Kannur',
  description:
    'Read verified 5.0★ reviews from families, group gatherings & temple pilgrims who stayed at Avani Home Stay near Mridangasaileshwari Temple, Muzhakkunnu.',
  alternates: {
    canonical: 'https://avanihome.in/reviews',
  },
  openGraph: {
    title: 'Guest Reviews & Pilgrim Reflections | Avani Home Stay Kannur',
    description:
      'Read verified 5.0★ reviews from families, group gatherings & temple pilgrims who stayed at Avani Home Stay near Mridangasaileshwari Temple, Muzhakkunnu.',
    url: 'https://avanihome.in/reviews',
    siteName: 'Avani Home Stay',
    images: [{ url: '/images/hero-homestay.webp', width: 1200, height: 630, alt: 'Avani Home Stay Guest Reviews' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guest Reviews & Pilgrim Reflections | Avani Home Stay Kannur',
    description:
      'Verified 5.0★ ratings from families, reunions & temple pilgrims at Avani Home Stay Muzhakkunnu.',
    images: ['/images/hero-homestay.webp'],
  },
};

const DETAILED_REVIEWS = [
  {
    id: 'rev-p1',
    authorName: 'Dr. Rahul Chandran',
    authorLocation: 'Kochi, Kerala',
    category: 'Family Reunion',
    roomType: 'Full Homestead Buyout (17 Beds)',
    duration: '3 Nights Stay',
    rating: 5,
    date: 'October 2026',
    title: 'Warm hospitality and unforgettable family memories',
    content:
      'The hospitality at Avani Home Stay was exceptional. Waking up to misty breezes, playing badminton in the evening under the floodlights, and having authentic Malabar breakfast with hot, fresh appams made our 3-generation family trip truly memorable. 17 beds accommodated all our cousins comfortably.',
  },
  {
    id: 'rev-p2',
    authorName: 'Sneha & Arun Nair',
    authorLocation: 'Bengaluru, Karnataka',
    category: 'Temple Darshan',
    roomType: 'Garden View Room',
    duration: '2 Nights Stay',
    rating: 5,
    date: 'November 2026',
    title: 'Literally 3 minutes to Mridangasaileshwari Temple',
    content:
      'We drove down from Bangalore specifically for the temple darshan. The location in Thalipoyil is pristine and completely peaceful. The room was spotless, the split AC was whisper quiet, and the host gave us guidance on morning temple timings so we avoided queues. Pure serenity.',
  },
  {
    id: 'rev-p3',
    authorName: 'K. V. Mohandas & Relatives',
    authorLocation: 'Calicut (Kozhikode)',
    category: 'Group Pilgrimage',
    roomType: 'Family Suite & Deluxe Rooms',
    duration: '2 Nights Stay',
    rating: 5,
    date: 'September 2026',
    title: '14 family members, 5 clean bathrooms & home-cooked meals',
    content:
      'Finding accommodation in Kannur for a 14-member pilgrimage group where everyone has real beds and spotless bathrooms was our biggest worry. Avani solved it completely. The dining area accommodated all of us comfortably, and the home-cooked vegetarian meals were delicious.',
  },
  {
    id: 'rev-p4',
    authorName: 'Mathew Varghese & Friends',
    authorLocation: 'Ernakulam, Kerala',
    category: 'Recreation & Sports',
    roomType: 'Deluxe Comfort Room',
    duration: 'Weekend Stay',
    rating: 5,
    date: 'August 2026',
    title: 'The outdoor badminton court at twilight is fantastic!',
    content:
      'We loved the evening badminton sessions on the floodlit court surrounded by palm trees. Zero highway commotion, solid high-speed Wi-Fi to wrap up remote work on Friday, and ample secure parking for our two SUVs. The care from the family hosts is rare to find.',
  },
  {
    id: 'rev-p5',
    authorName: 'Anjali & Deepak Menon',
    authorLocation: 'Chennai, Tamil Nadu',
    category: 'Spiritual Retreat',
    roomType: 'Garden View Room',
    duration: '2 Nights Stay',
    rating: 5,
    date: 'July 2026',
    title: 'Serene mornings, birds chirping & pure calm',
    content:
      'A quiet paradise tucked away in Muzhakkunnu. We loved sitting in the verandah listening to morning birds and the distant temple chimes. Spotless rooms, fragrant coffee on arrival, and very caring hosts who treat you like family guests.',
  },
  {
    id: 'rev-p6',
    authorName: 'Rajesh Nambiar & Family',
    authorLocation: 'Dubai, UAE',
    category: 'NRI Holiday Gathering',
    roomType: 'Full Homestead Buyout',
    duration: '4 Nights Stay',
    rating: 5,
    date: 'December 2025',
    title: 'The best homestay experience in Kannur district',
    content:
      'We booked all 3 rooms for our annual homecoming. The kids spent hours playing on the badminton court, while the elders relaxed in the open compound. Delicious traditional Kannur-style meals arranged by the hosts. Outstanding value and warmth.',
  },
];

export default function ReviewsPage() {
  return (
    <div className="pt-4 pb-16 bg-[#FAFBF6]">
      {/* Semantic SEO H1 */}
      <h1 className="sr-only">Guest Reviews & Pilgrim Reflections at Avani Home Stay Muzhakkunnu</h1>
      {/* Featured Auto-scrolling Review Ribbon */}
      <TestimonialsSection />

      {/* Complete Review Archive Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#737F58]">
            Full Guest Archive
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A2519]">
            All Verified Guest Reflections
          </h2>
          <p className="text-xs sm:text-sm text-[#465444] font-light">
            Read comprehensive stories from guests across Kerala, Karnataka, and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DETAILED_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="rounded-3xl bg-white p-7 border border-[#789575]/20 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-[#737F58]/10 text-[#4E5935]">
                    {review.category}
                  </span>
                </div>

                <h3 className="font-serif text-base font-bold text-[#1A2519] leading-snug mb-2">
                  “{review.title}”
                </h3>
                <p className="text-xs sm:text-sm text-[#465444] leading-relaxed font-light">
                  {review.content}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#789575]/15 flex items-center justify-between text-xs text-[#52604F]">
                <div>
                  <h4 className="font-serif font-bold text-[#1A2519] flex items-center gap-1">
                    {review.authorName}
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#737F58]" />
                  </h4>
                  <p className="text-[11px] text-[#6F7D6D] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-2.5 h-2.5 text-[#737F58]" />
                    {review.authorLocation}
                  </p>
                </div>
                <span className="text-[11px] text-[#869483]">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
