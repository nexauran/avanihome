import React from 'react';
import Link from 'next/link';
import {
  Wind,
  UtensilsCrossed,
  Activity,
  Wifi,
  Car,
  Trees,
  Compass,
  Zap,
  Sparkles,
  ArrowUpRight,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

export default function AmenitiesSection() {
  const amenitiesList = [
    {
      icon: Activity,
      title: 'Outdoor Badminton Court',
      shortTitle: 'Badminton Court',
      desc: 'Dedicated on-premise full-size badminton court equipped with evening floodlights for refreshing family games.',
      badge: 'Recreation',
    },
    {
      icon: Wind,
      title: 'Air Conditioned Suites',
      shortTitle: 'AC Suites',
      desc: 'Independent climate-controlled cooling in all master guest bedrooms for deep, peaceful sleep in every season.',
      badge: 'Climate Control',
    },
    {
      icon: UtensilsCrossed,
      title: 'Authentic Kerala Meals',
      shortTitle: 'Kerala Meals',
      desc: 'Homestyle Malabar breakfasts, fresh appams, puttu, and customized vegetarian & non-vegetarian dinners on request.',
      badge: 'Home Cooked',
    },
    {
      icon: Wifi,
      title: 'High-Speed Wi-Fi',
      shortTitle: 'Fast Wi-Fi',
      desc: 'Reliable high-speed wireless internet across the villa and verandah for remote work, streaming, and staying connected.',
      badge: 'Connectivity',
    },
    {
      icon: Car,
      title: 'Spacious Private Parking',
      shortTitle: 'Free Parking',
      desc: 'Gated on-premise gravel driveway with ample room to park multiple SUVs, cars, and group traveler vans securely.',
      badge: 'Convenience',
    },
    {
      icon: Trees,
      title: '100% Gated Nature Compound',
      shortTitle: 'Palm Grove',
      desc: 'Tranquil homestead surrounded by lush betel nut palms, coconut trees, fresh breezes, and complete peaceful privacy.',
      badge: 'Surroundings',
    },
    {
      icon: Compass,
      title: 'Near Mridangasaileshwari Temple',
      shortTitle: 'Temple Near',
      desc: 'Conveniently situated just minutes from the historic shrine, making morning and evening darshan effortless for pilgrims.',
      badge: 'Temple Access',
    },
    {
      icon: Zap,
      title: 'Power Backup & Hot Water',
      shortTitle: 'Power Backup',
      desc: 'Continuous electricity backup and 24/7 hot water supply across all attached private guest bathrooms.',
      badge: 'Comfort',
    },
  ];

  const getWhatsAppInquiryUrl = () => {
    const text = `Hello Avani Home Stay, I would like to inquire about your amenities, meal arrangements, and group facilities for an upcoming stay in Muzhakkunnu, Kannur.`;
    return `https://wa.me/${HOMESTAY_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="amenities" className="relative bg-[#FAFBF6] py-14 sm:py-20 lg:py-28 overflow-hidden border-b border-[#789575]/15">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 right-0 -mr-28 w-96 h-96 rounded-full bg-[#E5E8CE]/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 left-0 -ml-28 w-96 h-96 rounded-full bg-[#789575]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5E8CE]/80 border border-[#789575]/25 text-[#737F58] text-xs font-semibold uppercase tracking-widest mb-3.5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Thoughtful Hospitality</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1a2519] tracking-tight leading-tight mb-3 sm:mb-4">
            Everything for a Restful Kerala Stay
          </h2>
          <p className="text-xs sm:text-lg text-[#556353] leading-relaxed font-light max-w-2xl mx-auto">
            Whether visiting with family for temple darshan, exploring the green hills of Kannur, or holding a quiet group retreat, enjoy genuine home-style convenience.
          </p>
        </div>

        {/* 8-Card Amenities Grid: 4 per line on mobile, 2 per line on tablet, 4 per line on desktop */}
        <div className="grid grid-cols-4 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 lg:gap-6 mb-10 sm:mb-16">
          {amenitiesList.map((item) => (
            <div
              key={item.title}
              className="relative p-2.5 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl bg-white/90 sm:bg-white/85 hover:bg-white backdrop-blur-2xl border border-white/95 ring-1 ring-[#789575]/15 hover:ring-[#737F58]/40 shadow-[0_4px_20px_rgba(28,45,26,0.04)] sm:shadow-[0_12px_36px_rgba(28,45,26,0.07)] hover:shadow-[0_22px_48px_rgba(28,45,26,0.13)] hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col justify-between text-center sm:text-left overflow-hidden group"
            >
              {/* Subtle Luxury Top Accent Border on Hover */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#737F58]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between mb-2 sm:mb-4">
                  {/* Jewel / Linen Micro-Pill Icon Container */}
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#E5E8CE] to-[#d8dcc0] border border-[#789575]/25 flex items-center justify-center text-[#737F58] shadow-[0_4px_12px_rgba(115,127,88,0.12)] group-hover:scale-110 group-hover:shadow-[0_6px_16px_rgba(115,127,88,0.2)] transition-all duration-300 shrink-0">
                    <item.icon className="w-4 h-4 sm:w-6 sm:h-6 stroke-[1.8]" />
                  </div>

                  {/* Desktop Category Badge */}
                  <span className="hidden sm:inline-flex items-center text-[10px] uppercase tracking-widest font-bold text-[#737F58] bg-[#E5E8CE]/85 border border-[#789575]/25 px-2.5 py-1 rounded-full shadow-xs">
                    {item.badge}
                  </span>
                </div>

                {/* Mobile Short Title vs Desktop Full Title */}
                <h3 className="font-serif text-[11px] sm:text-lg font-bold text-[#1a2519] group-hover:text-[#737F58] transition-colors leading-tight sm:leading-snug">
                  <span className="sm:hidden">{item.shortTitle}</span>
                  <span className="hidden sm:inline">{item.title}</span>
                </h3>

                {/* Full editorial description on tablet & desktop */}
                <p className="hidden sm:block text-xs sm:text-[13px] text-[#556353] leading-relaxed mt-2.5 font-light">
                  {item.desc}
                </p>
              </div>

              {/* Bottom Feature Indicator */}
              <div className="hidden sm:flex pt-3.5 mt-3 border-t border-[#789575]/15 items-center justify-between text-[11px] font-medium text-[#737F58]">
                <span>Homestead Feature</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#737F58]/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Special Requests & Direct Inquiry Console */}
        <div className="rounded-3xl bg-white/85 backdrop-blur-xl border border-white/90 p-6 sm:p-8 lg:p-10 shadow-[0_16px_40px_rgba(28,45,26,0.08)] flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#737F58] uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#737F58]" />
              <span>Personalized Homestay Care</span>
            </div>
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#1a2519]">
              Special Meal Requests or Group Travel Requirements?
            </h4>
            <p className="text-xs sm:text-sm text-[#556353] leading-relaxed">
              We gladly accommodate custom temple vegetarian meal preparations, early pilgrim breakfast timings, and full property arrangements. Speak directly with your host.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <a
              href={getWhatsAppInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#737F58] hover:bg-[#5f6948] text-white text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow transition-all group"
            >
              <MessageSquare className="w-4 h-4 text-[#E5E8CE]" />
              <span>Ask About Custom Amenities</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <Link
              href="#book"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#E5E8CE] hover:bg-[#dbe0be] text-[#222621] text-xs sm:text-sm font-semibold transition-all text-center"
            >
              Check Availability
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
