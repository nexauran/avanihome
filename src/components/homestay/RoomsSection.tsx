import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Bed, Bath, Users, Check, Sparkles, MessageSquare, ArrowUpRight } from 'lucide-react';
import { INITIAL_ROOMS } from '@/lib/data/homestayData';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

interface RoomSpecHighlight {
  [key: string]: {
    subtitle: string;
    highlights: string[];
    tag: string;
  };
}

const ROOM_METADATA: RoomSpecHighlight = {
  'room-1': {
    subtitle: 'Surrounded by tranquil garden greenery and fresh Malabar breezes.',
    highlights: [
      'Beautiful garden surroundings',
      'Comfortable sleeping arrangements',
      'Private and peaceful atmosphere',
      'Suitable for families and groups',
    ],
    tag: 'Garden View',
  },
  'room-2': {
    subtitle: 'Extra spacious layout engineered for larger family comfort and relaxation.',
    highlights: [
      'Spacious accommodation',
      'Comfortable bedding',
      'Ideal for families and groups',
      'Relaxing and peaceful environment',
    ],
    tag: 'Deluxe Comfort',
  },
  'room-3': {
    subtitle: 'Our largest accommodation designed for joint family reunions and groups.',
    highlights: [
      'Large group accommodation',
      'Multiple sleeping arrangements',
      'Spacious and comfortable interiors',
      'Ideal for family gatherings and group stays',
    ],
    tag: 'Family Suite',
  },
};

export default function RoomsSection() {
  const getWhatsAppInquiryUrl = (roomName: string, beds: string, maxGuests: number) => {
    const text = `Hello Avani Home Stay, I would like to inquire about booking ${roomName} (${beds}, up to ${maxGuests} guests) at your homestay in Muzhakkunnu, Kannur.`;
    return `https://wa.me/${HOMESTAY_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const getFullBuyoutWhatsAppUrl = () => {
    const text = `Hello Avani Home Stay, I would like to inquire about a Full Homestay Buyout (all 3 suites, 17 beds, 12 bathrooms) for our family/group stay in Muzhakkunnu, Kannur.`;
    return `https://wa.me/${HOMESTAY_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="rooms" className="py-20 lg:py-28 bg-[#FAFBF6] border-b border-[#222621]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5E8CE]/80 border border-[#737F58]/25 text-[#737F58] text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Accommodations & Suites</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#222621] tracking-tight leading-tight mb-4">
            Spacious Suites Designed for Families & Groups
          </h2>
          <p className="text-base sm:text-lg text-[#222621]/75 leading-relaxed font-light">
            Set amidst the scenic hills of Muzhakkunnu, Kannur. Each spacious room is thoughtfully designed with generous bedding, attached private bathrooms, modern air conditioning, and genuine Kerala hospitality.
          </p>
        </div>

        {/* 3 Room Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-14">
          {INITIAL_ROOMS.map((room) => {
            const meta = ROOM_METADATA[room.id] || {
              subtitle: '',
              highlights: room.amenities.slice(0, 4),
              tag: 'Homestay Suite',
            };

            return (
              <div
                key={room.id}
                className="group bg-white rounded-3xl border border-[#222621]/10 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#737F58]/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top Image & Badge */}
                <div>
                  <div className="relative aspect-[16/11] overflow-hidden bg-zinc-100">
                    <Image
                      src={room.featuredImage}
                      alt={`${room.name} at Avani Home Stay Muzhakkunnu`}
                      fill
                      sizes="(max-width: 768px) 100vw, 420px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    {/* Dark gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

                    {/* Room Tag Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide bg-white/90 backdrop-blur-md text-[#222621] shadow-sm">
                        {meta.tag}
                      </span>
                    </div>

                    {/* AC Available Badge */}
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#737F58]/90 text-white backdrop-blur-md shadow-sm">
                        AC Equipped
                      </span>
                    </div>

                    {/* Capacity pill on bottom image overlay */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                      <span className="font-medium drop-shadow-sm flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#E5E8CE]" />
                        Up to {room.maxGuests} Guests
                      </span>
                      <span className="text-[11px] text-white/90 drop-shadow-sm bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
                        Direct Owner Rates
                      </span>
                    </div>
                  </div>

                  {/* Room Details Body */}
                  <div className="p-6 sm:p-7 space-y-5">
                    {/* Title & Short Subtitle */}
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-[#222621] group-hover:text-[#737F58] transition-colors leading-snug">
                        {room.name}
                      </h3>
                      <p className="text-xs text-[#222621]/60 mt-1">
                        {meta.subtitle}
                      </p>
                    </div>

                    {/* Capacity Specs Grid */}
                    <div className="grid grid-cols-3 gap-2 py-3 px-3.5 rounded-2xl bg-[#FAFBF6] border border-[#222621]/5 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <div className="flex items-center gap-1 text-[#737F58] mb-0.5">
                          <Bed className="w-4 h-4" />
                          <span className="font-semibold text-sm text-[#222621]">{room.beds}</span>
                        </div>
                        <span className="text-[10px] text-[#222621]/60 uppercase tracking-wider">Bedding</span>
                      </div>

                      <div className="flex flex-col items-center justify-center border-x border-[#222621]/10 px-1">
                        <div className="flex items-center gap-1 text-[#737F58] mb-0.5">
                          <Bath className="w-4 h-4" />
                          <span className="font-semibold text-sm text-[#222621]">{room.bathrooms}</span>
                        </div>
                        <span className="text-[10px] text-[#222621]/60 uppercase tracking-wider">Bathrooms</span>
                      </div>

                      <div className="flex flex-col items-center justify-center">
                        <div className="flex items-center gap-1 text-[#737F58] mb-0.5">
                          <Users className="w-4 h-4" />
                          <span className="font-semibold text-sm text-[#222621]">{room.maxGuests}</span>
                        </div>
                        <span className="text-[10px] text-[#222621]/60 uppercase tracking-wider">Max Guests</span>
                      </div>
                    </div>

                    {/* Description Paragraph */}
                    <p className="text-xs sm:text-sm text-[#222621]/80 leading-relaxed">
                      {room.description}
                    </p>

                    {/* Key Highlights Checklist */}
                    <div className="space-y-2 pt-2 border-t border-[#222621]/10">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#737F58]">
                        Suite Highlights
                      </p>
                      <ul className="space-y-1.5">
                        {meta.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start gap-2 text-xs text-[#222621]/85">
                            <Check className="w-3.5 h-3.5 text-[#737F58] shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Footer */}
                <div className="p-6 sm:p-7 pt-0 mt-2">
                  <a
                    href={getWhatsAppInquiryUrl(room.name, room.beds, room.maxGuests)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#737F58] hover:bg-[#5f6948] text-white text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow transition-all group/btn"
                  >
                    <MessageSquare className="w-4 h-4 text-[#E5E8CE]" />
                    <span>Inquire / Reserve {meta.tag}</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Homestay Buyout Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#2D3325] to-[#222621] text-white p-8 sm:p-10 lg:p-12 overflow-hidden shadow-lg border border-white/10">
          {/* Subtle background glow */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#737F58]/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5E8CE]/15 border border-[#E5E8CE]/20 text-[#E5E8CE] text-xs font-semibold uppercase tracking-wider">
                <span>Exclusive Property Buyout</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Planning a Large Family Gathering or Temple Pilgrimage?
              </h3>
              <p className="text-sm sm:text-base text-[#FAFBF6]/80 leading-relaxed font-light">
                Reserve all 3 spacious suites together. Accommodate up to <strong>15–40+ guests</strong> across <strong>17 comfortable beds</strong> and <strong>12 bathrooms</strong> with private access to the entire property, lush plantation grounds, and the outdoor badminton court.
              </p>
            </div>

            <div className="shrink-0 w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3">
              <a
                href={getFullBuyoutWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#E5E8CE] hover:bg-white text-[#222621] text-sm font-semibold tracking-wide shadow-md transition-all group"
              >
                <MessageSquare className="w-4 h-4 text-[#737F58]" />
                <span>Inquire Full Homestay Buyout</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <Link
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white text-sm font-medium border border-white/15 transition-all text-center"
              >
                Contact Host
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
