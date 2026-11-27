'use client';

import React from 'react';
import {
  MapPin,
  Navigation,
  Phone,
  MessageSquare,
  Clock,
  Car,
  Compass,
  ArrowUpRight,
  ShieldCheck,
  Plane,
  Train,
  Bus,
  Sparkles,
  TreePine,
} from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

export default function LocationSection() {
  const transitDistances = [
    {
      icon: Sparkles,
      title: 'Mridangasaileshwari Temple',
      distance: '1.2 km',
      duration: '3 mins',
      highlight: true,
      category: 'Sacred Temple',
    },
    {
      icon: Bus,
      title: 'Iritty Town & Bus Station',
      distance: '9.5 km',
      duration: '15 mins',
      highlight: false,
      category: 'Transit Hub',
    },
    {
      icon: Plane,
      title: 'Kannur Intl. Airport (CNN)',
      distance: '32 km',
      duration: '40 mins',
      highlight: false,
      category: 'Airport',
    },
    {
      icon: Train,
      title: 'Thalassery Railway Station',
      distance: '44 km',
      duration: '1 hour',
      highlight: false,
      category: 'Railways',
    },
    {
      icon: TreePine,
      title: 'Pazhassi Dam & Reservoir',
      distance: '16 km',
      duration: '25 mins',
      highlight: false,
      category: 'Sightseeing',
    },
    {
      icon: Compass,
      title: 'Aralam Wildlife Sanctuary',
      distance: '24 km',
      duration: '35 mins',
      highlight: false,
      category: 'Eco Tourism',
    },
  ];

  const getWhatsAppDirectionsUrl = () => {
    const text = `Hello Avani Home Stay! I need directions to your property at Thekkeparappallil, Thalipoyil, Muzhakkunnu. We are travelling by car/bus.`;
    return `https://wa.me/${HOMESTAY_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 bg-[#FAFBF6] overflow-hidden border-b border-[#789575]/15">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 -left-40 w-96 h-96 rounded-full bg-[#E5E8CE]/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-40 w-96 h-96 rounded-full bg-[#789575]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#737F58]/10 border border-[#737F58]/20 text-[#4E5935] text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-[#737F58]" />
            <span>Sacred Sanctuary & Convenient Location</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1A2519]">
            3 Minutes to Mridangasaileshwari Temple
          </h2>

          <p className="text-sm sm:text-base text-[#465444] font-light leading-relaxed">
            Nestled peacefully in the lush palm groves of Thalipoyil, Muzhakkunnu — combining pristine rural calm with effortless temple darshan access and smooth Kannur transit connections.
          </p>
        </div>

        {/* Main Architectural 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Left Column: Heritage Card & Host Contacts (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Temple Heritage Highlight Box */}
            <div className="rounded-3xl bg-white p-7 sm:p-8 border border-[#789575]/20 shadow-sm relative overflow-hidden space-y-4">
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#E5E8CE]/30 pointer-events-none" />
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#737F58]/15 text-[#3E4926] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#737F58]" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737F58]">
                    Divine Proximity
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1A2519]">
                    Muzhakkunnu Temple Darshan
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#465444] leading-relaxed font-light">
                Revered as one of the ancient Shakti peethams, the legendary Mridangasaileshwari Temple is just 1.2 km away. Stay here to attend early morning Nirmalya Darshan, Athazha Pooja, or musical offerings without long travel delays.
              </p>

              <div className="pt-2 border-t border-[#789575]/15 flex items-center justify-between text-xs text-[#52604F]">
                <span className="flex items-center gap-1.5 font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#737F58]" />
                  Darshan timings assistance
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#737F58]/10 text-[#4E5935] font-semibold text-[11px]">
                  3 Mins Drive
                </span>
              </div>
            </div>

            {/* Exact Location & Contact Card */}
            <div className="rounded-3xl bg-white p-7 sm:p-8 border border-[#789575]/20 shadow-sm space-y-6 flex-1 flex flex-col justify-between">
              
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#789575]/15 text-[#1C3D2E] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-[#737F58]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-[#1A2519] uppercase tracking-wider">
                      Homestead Postal Address
                    </h4>
                    <p className="text-xs sm:text-sm text-[#465444] mt-1 leading-relaxed">
                      <strong className="text-[#1A2519] font-semibold">Avani Home Stay</strong><br />
                      {HOMESTAY_CONFIG.location.addressLine1}, {HOMESTAY_CONFIG.location.addressLine2}<br />
                      Muzhakkunnu – Edathotty Road<br />
                      {HOMESTAY_CONFIG.location.village}, {HOMESTAY_CONFIG.location.district}, {HOMESTAY_CONFIG.location.state} — {HOMESTAY_CONFIG.location.pincode}
                    </p>
                    <p className="text-[11px] text-[#737F58] font-medium mt-1.5 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Landmark: {HOMESTAY_CONFIG.location.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#789575]/15 text-[#1C3D2E] flex items-center justify-center shrink-0 mt-0.5">
                    <Car className="w-5 h-5 text-[#737F58]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-[#1A2519] uppercase tracking-wider">
                      Parking & Vehicle Access
                    </h4>
                    <p className="text-xs sm:text-sm text-[#465444] mt-1 leading-relaxed">
                      Direct tarred road access right to our private gate. Ample free parking inside our gated palm compound for 4+ SUVs, cars, or tempo travellers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Calling & WhatsApp CTA Buttons */}
              <div className="pt-5 border-t border-[#789575]/15 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${HOMESTAY_CONFIG.contact.primaryPhone.replace(/\s+/g, '')}`}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#737F58] hover:bg-[#5f6948] text-white text-xs font-semibold transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-95"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call: 97474 10555</span>
                  </a>

                  <a
                    href={`tel:${HOMESTAY_CONFIG.contact.secondaryPhone.replace(/\s+/g, '')}`}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#FAFBF6] hover:bg-white text-[#1A2519] border border-[#789575]/25 hover:border-[#737F58]/50 text-xs font-semibold transition-all duration-200 shadow-xs hover:scale-[1.02] active:scale-95"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#737F58]" />
                    <span>Call: 95624 10555</span>
                  </a>
                </div>

                <a
                  href={getWhatsAppDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-2xl bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] border border-[#25D366]/30 text-xs font-bold transition-all duration-200 hover:scale-[1.01] active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366]" />
                  <span>Ask Host for Live Directions on WhatsApp</span>
                </a>
              </div>

            </div>

          </div>

          {/* Right Column: Interactive Map & Transit Grid (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Interactive Google Map Embed Card */}
            <div className="relative rounded-3xl bg-white p-3 sm:p-4 border border-[#789575]/20 shadow-sm overflow-hidden flex flex-col">
              <div className="relative w-full h-[320px] sm:h-[380px] rounded-2xl overflow-hidden border border-[#789575]/15 bg-[#E5E8CE]/20">
                <iframe
                  title="Avani Home Stay Google Map Location"
                  src={HOMESTAY_CONFIG.location.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full filter contrast-[1.02]"
                />

                {/* Floating GPS Directions Button Bar */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto z-10">
                  <a
                    href={HOMESTAY_CONFIG.location.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1A2519]/90 backdrop-blur-md hover:bg-[#1A2519] text-white text-xs font-semibold shadow-xl border border-white/20 transition-all duration-200 hover:scale-105"
                  >
                    <Navigation className="w-4 h-4 text-[#E5E8CE]" />
                    <span>Open in Google Maps (Turn-by-Turn)</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white/70" />
                  </a>
                </div>
              </div>

              {/* Coordinates & Location Strip */}
              <div className="pt-3 px-2 flex flex-wrap items-center justify-between text-xs text-[#52604F] gap-2">
                <div className="flex items-center gap-1.5 font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#737F58] animate-pulse" />
                  <span>GPS: 11.9782° N, 75.7589° E</span>
                </div>
                <span className="text-[#6F7D6D]">Muzhakkunnu, Kannur (670673)</span>
              </div>
            </div>

            {/* Travel Distances & Connectivity Matrix */}
            <div className="rounded-3xl bg-white p-6 sm:p-7 border border-[#789575]/20 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-serif text-base font-bold text-[#1A2519]">
                  Travel Connectivity & Distances
                </h4>
                <span className="text-[11px] text-[#737F58] font-medium">
                  Scenic Kerala Roads
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {transitDistances.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className={`p-3.5 rounded-2xl border transition-all duration-200 ${
                        item.highlight
                          ? 'bg-[#737F58]/10 border-[#737F58]/35 shadow-xs'
                          : 'bg-[#FAFBF6] border-[#789575]/15 hover:border-[#737F58]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <Icon
                          className={`w-4 h-4 ${
                            item.highlight ? 'text-[#737F58]' : 'text-[#627060]'
                          }`}
                        />
                        <span className="text-[10px] font-semibold text-[#6F7D6D] uppercase">
                          {item.duration}
                        </span>
                      </div>
                      <p className="font-bold text-xs text-[#1A2519] leading-tight line-clamp-1">
                        {item.title}
                      </p>
                      <p
                        className={`text-xs mt-1 font-semibold ${
                          item.highlight ? 'text-[#4E5935]' : 'text-[#789575]'
                        }`}
                      >
                        {item.distance}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
