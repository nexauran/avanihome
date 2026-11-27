import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Users,
  Bed,
  Bath,
  Check,
  ArrowLeft,
  CalendarCheck,
  ShieldCheck,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { INITIAL_ROOMS } from '@/lib/data/homestayData';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';
import { formatPriceINR } from '@/lib/utils';
import { RoomJsonLd } from '@/components/seo/JsonLd';

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return INITIAL_ROOMS.map((room) => ({
    slug: room.slug,
  }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const room = INITIAL_ROOMS.find((r) => r.slug === params.slug);
  if (!room) return {};

  const title = `${room.name} (${room.beds}) | Avani Home Stay`;
  const description = `${room.name} accommodates up to ${room.maxGuests} guests with ${room.beds} and ${room.bathrooms} private baths. Split AC, Kerala meals & temple proximity in Kannur.`;
  const url = `https://avanihome.in/rooms/${room.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Avani Home Stay',
      images: [{ url: room.featuredImage, width: 1200, height: 800, alt: room.name }],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [room.featuredImage],
    },
  };
}

export default function RoomDetailPage({ params }: PageProps) {
  const room = INITIAL_ROOMS.find((r) => r.slug === params.slug);

  if (!room) {
    notFound();
  }

  const getWhatsAppInquiryUrl = () => {
    const text = `Hello Avani Home Stay! I would like to inquire about booking ${room.name} (${room.beds}, ${room.bathrooms} baths, up to ${room.maxGuests} guests) at your Muzhakkunnu homestay.`;
    return `https://wa.me/${HOMESTAY_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 bg-[#FAFBF6]">
      {/* HotelRoom Schema for Google Rich Results */}
      <RoomJsonLd slug={room.slug} />

      <div>
        <Link
          href="/rooms"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-[#52604F] hover:text-[#1A2519] transition-colors px-3 py-1.5 rounded-full bg-white border border-[#789575]/25 shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#737F58]" />
          <span>Back to All Rooms & Buyouts</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Visuals & Specs (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-md border border-[#789575]/25 bg-[#1A2519]">
            <Image
              src={room.featuredImage}
              alt={room.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover"
            />
          </div>

          <div className="space-y-4 pt-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#737F58]/10 text-[#4E5935] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#737F58]" />
              <span>Avani Signature Suite</span>
            </div>
            
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A2519]">
              About this Accommodation
            </h2>
            
            <p className="text-sm sm:text-base text-[#465444] font-light leading-relaxed">
              {room.description}
            </p>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#789575]/15">
            <h3 className="font-serif text-xl font-bold text-[#1A2519]">
              Included Amenities &amp; Comforts
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {room.amenities.map((item) => (
                <div
                  key={item}
                  className="flex items-center space-x-2.5 p-3 rounded-xl bg-white border border-[#789575]/20 text-xs sm:text-sm text-[#1A2519]"
                >
                  <Check className="w-4 h-4 text-[#737F58] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Sticky Booking Card (4 cols) */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-white p-6 sm:p-8 rounded-3xl border border-[#789575]/25 shadow-lg space-y-6">
            
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#737F58]">
                Direct Reservation
              </span>
              <h1 className="font-serif text-2xl font-bold text-[#1A2519] leading-snug">
                {room.name}
              </h1>
            </div>

            <div className="py-4 border-y border-[#789575]/15 flex items-baseline justify-between">
              <div>
                <span className="text-3xl font-black text-[#1A2519]">
                  {formatPriceINR(room.pricePerNight)}
                </span>
                <span className="text-xs text-[#6F7D6D] ml-1">/ night</span>
              </div>
              <span className="text-[10px] font-bold text-[#3E4A28] bg-[#737F58]/15 px-2.5 py-1 rounded-full border border-[#737F58]/30">
                Direct Host Rate
              </span>
            </div>

            <div className="space-y-2.5 text-xs text-[#222C21]">
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAFBF6]">
                <span className="text-[#6F7D6D] flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#737F58]" /> Max Occupancy:
                </span>
                <span className="font-bold text-[#1A2519]">{room.maxGuests} Guests</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAFBF6]">
                <span className="text-[#6F7D6D] flex items-center gap-1.5">
                  <Bed className="w-3.5 h-3.5 text-[#737F58]" /> Sleeping Beds:
                </span>
                <span className="font-bold text-[#1A2519]">{room.beds}</span>
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-[#FAFBF6]">
                <span className="text-[#6F7D6D] flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5 text-[#737F58]" /> Bathrooms:
                </span>
                <span className="font-bold text-[#1A2519]">{room.bathrooms} Private Baths</span>
              </div>
            </div>

            <div className="pt-2 space-y-2.5">
              <a
                href={getWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-2xl bg-[#737F58] hover:bg-[#5f6948] text-white font-semibold text-xs tracking-wider transition-all shadow-md shadow-[#737F58]/20"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Book via WhatsApp</span>
              </a>

              <Link
                href="/contact"
                className="w-full flex items-center justify-center space-x-2 py-3 rounded-2xl bg-[#FAFBF6] hover:bg-white text-[#1A2519] border border-[#789575]/25 text-xs font-semibold transition-colors"
              >
                <CalendarCheck className="w-4 h-4 text-[#737F58]" />
                <span>Send Custom Inquiry</span>
              </Link>
            </div>

            <div className="flex items-center space-x-2 text-[11px] text-[#6F7D6D] pt-1">
              <ShieldCheck className="w-4 h-4 text-[#737F58] shrink-0" />
              <span>Zero middleman commission • 100% verified stay.</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
