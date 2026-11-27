'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  CalendarCheck,
  ArrowUpRight,
  Sparkles,
  Wind,
  Utensils,
  Activity,
  Wifi,
  ShieldCheck,
  Sun,
  Moon,
} from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

export default function HomestayHero() {
  const [activeView, setActiveView] = useState<'aerial' | 'evening'>('aerial');

  const highlights = [
    { title: 'Air Conditioned', desc: 'Climate controlled comfort', icon: Wind },
    { title: 'Kerala Meals', desc: 'Fresh Malabar cooking', icon: Utensils },
    { title: 'Badminton Court', desc: 'Outdoor private play', icon: Activity },
    { title: 'High-Speed Wi-Fi', desc: 'Fast reliable internet', icon: Wifi },
  ];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#789575]/15 bg-[#FAFBF6]">
      {/* ─────────────────────────────────────────────────────────────
          HERO BACKGROUND IMAGE LAYER WITH ATMOSPHERIC EFFECTS
      ───────────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* Full-bleed Aerial Property Image with slow Ken Burns effect */}
        <div className="relative w-full h-full">
          <Image
            src="/images/hero-aerial-bg.webp"
            alt="Avani Home Stay Hillside Property in Muzhakkunnu"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center lg:object-[center_35%] animate-kenburns opacity-60"
          />
        </div>

        {/* Directional Gradient Scrim: ensures 100% text readability on the left while showcasing trees on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAFBF6] via-[#FAFBF6]/95 via-35% lg:via-[#FAFBF6]/85 to-[#FAFBF6]/40 lg:to-transparent" />

        {/* Top fade into sticky navbar */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FAFBF6] via-[#FAFBF6]/80 to-transparent" />

        {/* Bottom fade into Quick Booking Bar canvas */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FAFBF6] via-[#FAFBF6]/85 to-transparent" />

        {/* Ambient Warm Sunbeam & Emerald Nature Glows */}
        <div className="absolute -top-24 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-100/35 blur-3xl pointer-events-none mix-blend-screen" />
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-[#789575]/15 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-10 w-80 h-80 rounded-full bg-[#737F58]/12 blur-2xl pointer-events-none" />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          HERO MAIN CONTENT (Z-10)
      ───────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6">

            {/* Location & Heritage Badge with Glass Effect & Live Google Maps Directions */}
            <a
              href={HOMESTAY_CONFIG.location.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Get directions to Avani Home Stay on Google Maps"
              className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full bg-[#E5E8CE]/85 hover:bg-[#E5E8CE] backdrop-blur-xl border border-[#789575]/30 hover:border-[#737F58] text-[#344233] hover:text-[#737F58] text-xs font-semibold tracking-wide shadow-sm hover:shadow transition-all group cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-[#789575] animate-pulse" />
              <MapPin className="w-3.5 h-3.5 text-[#737F58] group-hover:scale-110 transition-transform" />
              <span>Muzhakkunnu, Kannur &bull; Kerala</span>
              <ArrowUpRight className="w-3 h-3 text-[#737F58]/70 group-hover:text-[#737F58] transition-colors ml-0.5" />
            </a>

            {/* Main Editorial Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold text-[#1a2519] tracking-tight leading-[1.14]">
              Where Heritage Kerala Charm Meets Serene Hillside Comfort.
            </h1>

            {/* Evocative Tagline */}
            <p className="text-base sm:text-lg text-[#3d4b3b] max-w-xl leading-relaxed">
              Nestled in the lush landscape of Muzhakkunnu near the historic Mridangasaileshwari Temple. Experience warm Malabar hospitality, fresh home-cooked Kerala cuisine, air-conditioned rooms, and total privacy.
            </p>

            {/* Primary & Secondary Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-1">
              <Link
                href="#book"
                className="inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-full bg-[#737F58] hover:bg-[#5f6948] text-white font-medium text-xs sm:text-sm tracking-wide uppercase shadow-[0_8px_20px_-4px_rgba(115,127,88,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(115,127,88,0.5)] transition-all"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Your Stay</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                href="#rooms"
                className="inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-full bg-white/80 hover:bg-white backdrop-blur-md text-[#737F58] border border-[#737F58]/35 font-medium text-xs sm:text-sm tracking-wide transition-all shadow-sm hover:shadow"
              >
                <span>View Rooms &amp; Rates</span>
              </Link>
            </div>

            {/* Micro Feature Glass Tiles */}
            <div className="pt-6 border-t border-[#789575]/20 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="p-3 sm:p-3.5 rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-[#789575]/25 hover:border-[#737F58]/50 shadow-[0_4px_16px_rgba(120,149,117,0.08)] hover:shadow-md transition-all group"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#E5E8CE] border border-[#789575]/25 flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <item.icon className="w-4 h-4 text-[#737F58]" />
                  </div>
                  <p className="text-xs font-semibold text-[#1f2b1e]">{item.title}</p>
                  <p className="text-[11px] text-[#556353] mt-0.5 line-clamp-1">{item.desc}</p>
                </div>
              ))}
            </div>

          </div>

          {/* Right Photographic Showcase with Liquid Glassmorphism & Day/Night Toggle */}
          <div className="lg:col-span-5 relative mt-2 lg:mt-0">
            {/* Ambient Backing Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#737F58]/30 via-[#E5E8CE]/60 to-transparent rounded-3xl blur-2xl transform scale-95 pointer-events-none" />

            {/* Architectural Framed Image Container */}
            <div className="relative rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(20,35,18,0.3)] border-[3px] border-white/80 ring-1 ring-[#789575]/25 bg-[#162015] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3.4] group">
              <Image
                src={activeView === 'aerial' ? '/images/hero-aerial-bg.webp' : '/images/hero-homestay.webp'}
                alt={activeView === 'aerial' ? 'Avani Home Stay - Aerial Hillside View' : 'Avani Home Stay - Evening Lights'}
                width={1024}
                height={768}
                priority
                className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
              />

              {/* Gentle Vignette for Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

              {/* Top View Mode Switcher Pill */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-20">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-xl border border-white/25 text-[#FAFBF6] shadow-md">
                  <Sparkles className="w-3 h-3 text-[#E5E8CE]" />
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-[#E5E8CE]">
                    Thekkeparappallil
                  </span>
                </div>

                {/* Day / Night View Toggle */}
                <div className="inline-flex items-center p-0.5 rounded-full bg-black/50 backdrop-blur-xl border border-white/25 shadow-md">
                  <button
                    type="button"
                    onClick={() => setActiveView('aerial')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${activeView === 'aerial'
                      ? 'bg-[#E5E8CE] text-[#222621] shadow-sm'
                      : 'text-white/80 hover:text-white'
                      }`}
                  >
                    <Sun className="w-3 h-3" />
                    <span>Aerial</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('evening')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all ${activeView === 'evening'
                      ? 'bg-[#737F58] text-white shadow-sm'
                      : 'text-white/80 hover:text-white'
                      }`}
                  >
                    <Moon className="w-3 h-3" />
                    <span>Evening</span>
                  </button>
                </div>
              </div>

              {/* Bottom Integrated Frosted Glass Console Bar */}
              <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-4 sm:bottom-4 p-3.5 sm:p-4 rounded-2xl bg-white/85 backdrop-blur-2xl border border-white/85 shadow-[0_16px_36px_rgba(0,0,0,0.22)] flex items-center justify-between transition-all group-hover:bg-white/95 z-20">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-[#789575] animate-pulse" />
                    <p className="font-serif text-base sm:text-lg font-bold text-[#192418] tracking-tight leading-snug">
                      Avani Home Stay
                    </p>
                  </div>
                  <p className="text-[11.5px] text-[#4d5c4b] font-medium line-clamp-1">
                    {activeView === 'aerial'
                      ? 'Muzhakkunnu • Nestled in Lush Hillside Palms'
                      : 'Muzhakkunnu • Illuminated Homestead & Warm Evening Lights'}
                  </p>
                </div>

                <div className="pl-3 shrink-0">
                  <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-[#737F58]/15 border border-[#737F58]/25 text-[#737F58] text-[11px] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#737F58]" />
                    <span>Verified</span>
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
