'use client';

import React, { useState } from 'react';
import {
  Star,
  Quote,
  CheckCircle2,
  Heart,
  Sparkles,
  MapPin,
  Calendar,
  Users,
  MessageSquare,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  category: 'all' | 'pilgrim' | 'family' | 'group';
  categoryLabel: string;
  roomType: string;
  duration: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  avatarBg: string;
  avatarText: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Dr. Rahul Chandran',
    location: 'Kochi, Kerala',
    category: 'family',
    categoryLabel: 'Family Reunion',
    roomType: 'Full Homestead Buyout (17 Beds)',
    duration: '3 Nights Stay',
    rating: 5,
    date: 'October 2026',
    title: 'Warm hospitality and unforgettable family memories',
    comment:
      'The hospitality at Avani Home Stay was exceptional. Waking up to misty breezes, playing badminton in the evening under the floodlights, and having authentic Malabar breakfast with hot, fresh appams made our 3-generation family trip truly memorable.',
    avatarBg: 'bg-[#737F58]/20 text-[#364221]',
    avatarText: 'RC',
  },
  {
    id: 'rev-2',
    name: 'Sneha & Arun Nair',
    location: 'Bengaluru, Karnataka',
    category: 'pilgrim',
    categoryLabel: 'Temple Darshan',
    roomType: 'Garden View Room',
    duration: '2 Nights Stay',
    rating: 5,
    date: 'November 2026',
    title: 'Literally 3 minutes to Mridangasaileshwari Temple',
    comment:
      'We drove down from Bangalore specifically for the temple darshan. The location in Thalipoyil is pristine and completely peaceful. The room was spotless, the split AC was whisper quiet, and the host gave us guidance on morning temple timings so we avoided queues.',
    avatarBg: 'bg-[#789575]/25 text-[#1C3D2E]',
    avatarText: 'SA',
  },
  {
    id: 'rev-3',
    name: 'K. V. Mohandas & Relatives',
    location: 'Calicut (Kozhikode)',
    category: 'group',
    categoryLabel: 'Group Pilgrimage',
    roomType: 'Family Suite & Deluxe Rooms',
    duration: '2 Nights Stay',
    rating: 5,
    date: 'September 2026',
    title: '14 family members, 5 clean bathrooms & home-cooked meals',
    comment:
      'Finding accommodation in Kannur for a 14-member pilgrimage group where everyone has real beds and spotless bathrooms was our biggest worry. Avani solved it completely. The dining area accommodated all of us comfortably, and the home-cooked vegetarian meals were delicious.',
    avatarBg: 'bg-[#D4A373]/20 text-[#6D4C1B]',
    avatarText: 'KM',
  },
  {
    id: 'rev-4',
    name: 'Mathew Varghese & Friends',
    location: 'Ernakulam, Kerala',
    category: 'group',
    categoryLabel: 'Recreation & Sports',
    roomType: 'Deluxe Comfort Room',
    duration: 'Weekend Stay',
    rating: 5,
    date: 'August 2026',
    title: 'The outdoor badminton court at twilight is fantastic!',
    comment:
      'We loved the evening badminton sessions on the floodlit court surrounded by palm trees. Zero highway commotion, solid high-speed Wi-Fi to wrap up remote work on Friday, and ample secure parking for our two SUVs. The care from the family hosts is rare to find.',
    avatarBg: 'bg-[#737F58]/25 text-[#2C3818]',
    avatarText: 'MV',
  },
  {
    id: 'rev-5',
    name: 'Anjali & Deepak Menon',
    location: 'Chennai, Tamil Nadu',
    category: 'pilgrim',
    categoryLabel: 'Spiritual Retreat',
    roomType: 'Garden View Room',
    duration: '2 Nights Stay',
    rating: 5,
    date: 'July 2026',
    title: 'Serene mornings, birds chirping & pure calm',
    comment:
      'A quiet paradise tucked away in Muzhakkunnu. We loved sitting in the verandah listening to morning birds and the distant temple chimes. Spotless rooms, fragrant coffee on arrival, and very caring hosts who treat you like family guests.',
    avatarBg: 'bg-[#789575]/20 text-[#1C3D2E]',
    avatarText: 'AD',
  },
  {
    id: 'rev-6',
    name: 'Rajesh Nambiar & Family',
    location: 'Dubai, UAE',
    category: 'family',
    categoryLabel: 'NRI Holiday Gathering',
    roomType: 'Full Homestead Buyout',
    duration: '4 Nights Stay',
    rating: 5,
    date: 'December 2025',
    title: 'The best homestay experience in Kannur district',
    comment:
      'We booked all 3 rooms for our annual homecoming. The kids spent hours playing on the badminton court, while the elders relaxed in the open compound. Delicious traditional Kannur-style meals arranged by the hosts. Outstanding value and warmth.',
    avatarBg: 'bg-[#D4A373]/25 text-[#6D4C1B]',
    avatarText: 'RN',
  },
];

export default function TestimonialsSection() {
  const [isPaused, setIsPaused] = useState(false);

  const getWhatsAppReviewInquiry = () => {
    const text = `Hello Avani Home Stay! I was reading the guest reviews on your website and would like to ask about availability for our upcoming trip to Muzhakkunnu.`;
    return `https://wa.me/${HOMESTAY_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  // We duplicate the list to create a seamless infinite looping ribbon
  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="reviews" className="relative py-20 lg:py-28 bg-[#FAFBF6] overflow-hidden border-b border-[#789575]/15">
      {/* Background Decorative Rings */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 rounded-full bg-[#E5E8CE]/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-40 w-96 h-96 rounded-full bg-[#789575]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#737F58]/10 border border-[#737F58]/20 text-[#4E5935] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#737F58]" />
            <span>Echoes of Malabar Hospitality</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1A2519]">
            Cherished Memories & Pilgrim Stories
          </h2>

          <p className="text-sm sm:text-base text-[#465444] font-light leading-relaxed">
            Real reflections from families, group gatherings, and temple pilgrims who found quiet comfort and genuine warmth at our Thekkeparappallil homestead.
          </p>

          {/* Social Proof Trust Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-[#465444]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-[#789575]/20 shadow-xs">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-semibold text-[#1A2519]">5.0 / 5.0</span>
              <span className="text-[#6B7869]">• 100% Guest Satisfaction</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-[#789575]/20 shadow-xs">
              <ShieldCheck className="w-4 h-4 text-[#737F58]" />
              <span className="font-medium text-[#1A2519]">Verified Guest Stays</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-[#789575]/20 shadow-xs">
              <MapPin className="w-4 h-4 text-[#737F58]" />
              <span>3 Mins to Mridangasaileshwari Temple</span>
            </div>
          </div>
        </div>

      </div>

      {/* FULL-BLEED AUTO-SCROLL HORIZONTAL REVIEW STRIP */}
      <div 
        className="relative w-full mt-6 py-4 overflow-hidden group/track"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left & Right Smooth Edge Fade Masks */}
        <div className="absolute top-0 left-0 bottom-0 w-16 sm:w-28 lg:w-40 bg-gradient-to-r from-[#FAFBF6] via-[#FAFBF6]/90 to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-16 sm:w-28 lg:w-40 bg-gradient-to-l from-[#FAFBF6] via-[#FAFBF6]/90 to-transparent z-20 pointer-events-none" />

        {/* The Animated Single-Line Container */}
        <div
          className="animate-marquee-infinite flex gap-5 sm:gap-6 items-stretch pl-4"
          style={{
            animationPlayState: isPaused ? 'paused' : 'running',
          }}
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[310px] sm:w-[380px] lg:w-[420px] flex-shrink-0 rounded-3xl bg-white p-6 sm:p-7 border border-[#789575]/20 shadow-xs hover:shadow-xl hover:border-[#737F58]/50 transition-all duration-300 flex flex-col justify-between select-none"
            >
              <div>
                {/* Top Quote & Rating Header */}
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-1.5">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                    <span className="text-xs font-bold text-[#1A2519] ml-1">
                      5.0
                    </span>
                  </div>

                  <div className="w-8 h-8 rounded-xl bg-[#FAFBF6] border border-[#789575]/15 flex items-center justify-center text-[#737F58]/60 group-hover/track:text-[#737F58]">
                    <Quote className="w-4 h-4 fill-current" />
                  </div>
                </div>

                {/* Review Headline & Text */}
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#1A2519] leading-snug mb-2 line-clamp-1">
                  “{item.title}”
                </h3>
                <p className="text-xs sm:text-sm text-[#465444] leading-relaxed font-light line-clamp-4">
                  {item.comment}
                </p>
              </div>

              {/* Room & Stay Pill */}
              <div className="mt-4 pt-3 border-t border-[#789575]/15 space-y-3">
                <div className="py-1.5 px-3 rounded-lg bg-[#FAFBF6] border border-[#789575]/15 flex items-center justify-between text-[11px] text-[#586655]">
                  <div className="flex items-center gap-1.5 font-medium truncate max-w-[200px]">
                    <Users className="w-3 h-3 text-[#737F58] shrink-0" />
                    <span className="truncate">{item.roomType}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#6F7D6D] shrink-0">
                    <Calendar className="w-3 h-3" />
                    <span>{item.duration}</span>
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs tracking-wider shadow-inner shrink-0 ${item.avatarBg}`}
                    >
                      {item.avatarText}
                    </div>
                    <div>
                      <h4 className="font-serif text-xs sm:text-sm font-bold text-[#1A2519] flex items-center gap-1">
                        {item.name}
                        <CheckCircle2 className="w-3 h-3 text-[#737F58]" />
                      </h4>
                      <p className="text-[11px] text-[#6F7D6D] flex items-center gap-0.5">
                        <MapPin className="w-2.5 h-2.5 text-[#737F58]" />
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#737F58]/10 text-[#4B5633] uppercase tracking-wider">
                    {item.categoryLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Callout Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16 relative z-10">
        <div className="rounded-3xl bg-gradient-to-r from-[#212C20] to-[#161E15] p-7 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5E8CE]">
              <Heart className="w-3.5 h-3.5 text-[#E5E8CE] fill-current" />
              <span>Experience The Warmth Yourself</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Planning a Temple Darshan or Family Gathering?
            </h3>
            <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed">
              Contact our host family directly for custom group dates, Kerala sadhya meals, and personalized pilgrimage arrangements.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
            <a
              href={getWhatsAppReviewInquiry()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#737F58] hover:bg-[#5f6948] text-white font-medium text-sm transition-all duration-200 shadow-md shadow-black/20 hover:scale-[1.02] active:scale-95"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Inquire with Host</span>
              <ChevronRight className="w-4 h-4 ml-0.5" />
            </a>

            <a
              href="#book"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium text-sm transition-all duration-200 hover:scale-[1.02] active:scale-95"
            >
              <span>Quick Booking Bar</span>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
