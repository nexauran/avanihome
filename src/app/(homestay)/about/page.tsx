import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  MapPin,
  HeartHandshake,
  Utensils,
  Activity,
  Users,
  ShieldCheck,
  Clock,
  Compass,
  ArrowUpRight,
  MessageSquare,
  Home,
} from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';
import TestimonialsSection from '@/components/homestay/TestimonialsSection';

export const metadata: Metadata = {
  title: 'Our Roots & Story | Avani Home Stay Thekkeparappallil, Kannur',
  description:
    'Learn about Avani Home Stay at Thekkeparappallil in Thalipoyil, Muzhakkunnu. Kerala vernacular architecture, family hosting by Nithya Suresh & temple proximity.',
  alternates: {
    canonical: 'https://avanihome.in/about',
  },
  openGraph: {
    title: 'Our Roots & Story | Avani Home Stay Thekkeparappallil, Kannur',
    description:
      'Learn about Avani Home Stay at Thekkeparappallil in Thalipoyil, Muzhakkunnu. Kerala vernacular architecture, family hosting by Nithya Suresh & temple proximity.',
    url: 'https://avanihome.in/about',
    siteName: 'Avani Home Stay',
    images: [{ url: '/images/hero-homestay.webp', width: 1200, height: 630, alt: 'Thekkeparappallil Homestead Verandah' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Roots & Story | Avani Home Stay Thekkeparappallil, Kannur',
    description:
      'Kerala vernacular architecture, 17-bed capacity & heartfelt Malabar family hospitality in Muzhakkunnu, Kannur.',
    images: ['/images/hero-homestay.webp'],
  },
};

export default function AboutPage() {
  const experiencePillars = [
    {
      icon: HeartHandshake,
      title: 'Genuine Malabar Hospitality',
      tag: 'Family Hosted',
      image: '/images/experience/hospitality.webp',
      alt: 'Family dining hall and warm hospitality at Avani Home Stay Muzhakkunnu',
      description:
        'Owned and lovingly operated with personal care by Nithya Suresh & family. We greet every arriving guest as family, ensuring elders, children, and pilgrims receive attentive, heartfelt Kerala care throughout their stay.',
    },
    {
      icon: Utensils,
      title: 'Authentic Kerala Culinary Heritage',
      tag: 'Home Cooked',
      image: '/images/experience/cuisine.webp',
      alt: 'Traditional kitchen and home cooked Kerala meals at Avani Home Stay',
      description:
        'Savor traditional homestyle Malabar breakfast — hot appams, steamed puttu with kadala curry, pathiris, and rich vegetable stews prepared fresh with locally sourced spices and cold-pressed coconut oil upon request.',
    },
    {
      icon: Activity,
      title: 'Floodlit Outdoor Badminton Court',
      tag: 'Recreation',
      image: '/images/experience/badminton.webp',
      alt: 'Outdoor badminton court illuminated at twilight at Avani Home Stay',
      description:
        'A dedicated on-premise badminton court situated right inside our palm grove compound. Fully floodlit for lively morning or twilight matches with family and friends after a peaceful day of temple visits.',
    },
    {
      icon: Users,
      title: 'Spacious Multi-Generational Group Comfort',
      tag: '15+ Guests',
      image: '/images/experience/comfort.webp',
      alt: 'Spacious guest bedroom suite at Avani Home Stay Kannur',
      description:
        'Featuring 17 comfortable beds and 12 spotless private bathrooms across 3 air-conditioned suite wings. Engineered specifically for extended family gatherings, temple groups, and private country retreats.',
    },
  ];

  const getWhatsAppInquiryUrl = () => {
    const text = `Hello Avani Home Stay! I was reading about your Thekkeparappallil homestead on your website and would like to ask about availability for our upcoming visit.`;
    return `https://wa.me/${HOMESTAY_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-[#FAFBF6] min-h-screen">
      
      {/* ─────────────────────────────────────────────────────────────
          1. EDITORIAL HERO INTRO BANNER
      ───────────────────────────────────────────────────────────── */}
      <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-[#789575]/15 overflow-hidden">
        {/* Subtle Ambient Lighting */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#E5E8CE]/40 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-96 h-96 rounded-full bg-[#789575]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          
          {/* Minimalist Premium Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md border border-[#789575]/25 text-[#4E5935] text-[11px] font-semibold tracking-[0.18em] uppercase shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#737F58]" />
            <span>Established in Thalipoyil &bull; Muzhakkunnu</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-[#1A2519] tracking-tight leading-[1.14] max-w-4xl">
            The Story of Thekkeparappallil Homestead
          </h1>

          <p className="text-base sm:text-lg text-[#465444] font-light leading-relaxed max-w-3xl">
            A tranquil country sanctuary where traditional Kerala vernacular architecture, sacred temple serenity, and warm Malabar family hospitality unite in the lush hills of Kannur.
          </p>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. THE HOMESTEAD HERITAGE & ARCHITECTURE (TWO-COLUMN)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24 border-b border-[#789575]/15 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-2.5 text-[#737F58]">
                <MapPin className="w-4 h-4 text-[#737F58]" />
                <span className="text-xs font-bold tracking-wider uppercase">
                  Thalipoyil, Muzhakkunnu &bull; Kannur, Kerala
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1A2519] leading-tight">
                Rooted in Traditional Kerala Charm, Built for Contemporary Peace.
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#465444] font-light leading-relaxed">
                <p>
                  Set quietly in <strong>Thekkeparappallil, Thalipoyil</strong> along the Muzhakkunnu – Edathotty road, our retreat rests just moments away from the historically renowned <strong>Mridangasaileshwari Temple</strong>.
                </p>
                <p>
                  We built Avani Home Stay around the timeless principles of Kerala vernacular architecture — sloping clay-tiled roofs that keep interiors naturally cool against the tropical sun, a wide welcoming verandah for morning conversations, and generous private grounds for family members to laugh, dine, and rest together.
                </p>
                <p>
                  Whether you are visiting for sacred temple darshan, exploring the tranquil hills of North Malabar, or hosting a multi-generational family reunion, Avani provides the undisturbed privacy of a personal country villa combined with genuine homestay warmth.
                </p>
              </div>

              {/* Direct Booking CTA */}
              <div className="pt-2">
                <a
                  href={getWhatsAppInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#737F58] hover:bg-[#5f6948] text-white text-xs font-semibold transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Inquire for Your Stay</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/70" />
                </a>
              </div>

            </div>

            {/* Right Architectural Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-[3px] border-white ring-1 ring-[#789575]/25 aspect-[4/3] sm:aspect-[16/11] bg-[#162015] group">
                <Image
                  src="/images/hero-homestay.webp"
                  alt="Avani Home Stay Night Exterior in Muzhakkunnu Kannur"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-white/80 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-serif text-sm font-bold text-[#1A2519]">
                        Thekkeparappallil Verandah
                      </h4>
                      <p className="text-[11px] text-[#4D5C4B]">
                        Warm Evening Lights &bull; Clay-Tiled Architecture
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#737F58]/15 text-[#737F58] text-[10px] font-bold uppercase">
                      Verified
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. KEY HOMESTEAD METRICS STRIP
      ───────────────────────────────────────────────────────────── */}
      <section className="py-12 bg-white border-b border-[#789575]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            
            <div className="p-5 rounded-2xl bg-[#FAFBF6] border border-[#789575]/15 text-center space-y-1">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#1A2519]">
                1.2 km
              </span>
              <p className="text-xs text-[#52604F] font-medium">
                3 Mins to Mridangasaileshwari Temple
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAFBF6] border border-[#789575]/15 text-center space-y-1">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#1A2519]">
                17 Beds
              </span>
              <p className="text-xs text-[#52604F] font-medium">
                Across 3 Air-Conditioned Suite Wings
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAFBF6] border border-[#789575]/15 text-center space-y-1">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#1A2519]">
                12 Baths
              </span>
              <p className="text-xs text-[#52604F] font-medium">
                Private, Modern & Spotless En-Suite
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAFBF6] border border-[#789575]/15 text-center space-y-1">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#1A2519]">
                15–40+
              </span>
              <p className="text-xs text-[#52604F] font-medium">
                Full Homestead Buyout Capacity
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. THE 4 SIGNATURE EXPERIENCES (EXPANSIVE 2x2 SHOWCASE)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 border-b border-[#789575]/15 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#737F58]">
              Signature Hospitality
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A2519]">
              Four Pillars of the Avani Experience
            </h2>
            <p className="text-sm sm:text-base text-[#465444] font-light leading-relaxed">
              Every detail at our homestead is designed around comfort, heritage, and genuine human connection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {experiencePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl bg-white border border-[#789575]/20 shadow-sm overflow-hidden hover:shadow-xl hover:border-[#737F58]/40 transition-all duration-300 flex flex-col group"
                >
                  {/* Photo Container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1A2519]">
                    <Image
                      src={pillar.image}
                      alt={pillar.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/80 text-[#1A2519] font-bold text-xs uppercase tracking-wider shadow-sm">
                        {pillar.tag}
                      </span>
                    </div>

                    <div className="absolute bottom-4 right-4 z-10">
                      <div className="w-10 h-10 rounded-2xl bg-[#FAFBF6]/90 backdrop-blur-md text-[#737F58] flex items-center justify-center shadow-md">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A2519]">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#465444] font-light leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#789575]/15 flex items-center justify-between text-xs text-[#737F58] font-semibold">
                      <span>Avani Signature Standard</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. MRIDANGASAILESHWARI TEMPLE PROXIMITY SPOTLIGHT
      ───────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-[#1C251B] to-[#141C13] text-white border-b border-[#789575]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5E8CE]">
                <Sparkles className="w-3.5 h-3.5 text-[#E5E8CE]" />
                <span>Sacred Pilgrimage Heritage</span>
              </div>
              
              <h3 className="font-serif text-2xl sm:text-4xl font-bold text-white tracking-tight">
                3 Minutes to Mridangasaileshwari Temple
              </h3>
              
              <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed max-w-2xl">
                One of the most revered ancient Durga shrines in Kerala. Staying at Avani ensures your family can attend morning Nirmalya darshan, evening poojas, or musical offerings without long, tiring commutes.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#737F58] hover:bg-[#5f6948] text-white text-xs font-semibold transition-all shadow-md text-center"
              >
                <Compass className="w-4 h-4" />
                <span>View Temple Location & Map</span>
              </Link>
              <Link
                href="/rooms"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold transition-colors text-center"
              >
                <Home className="w-4 h-4" />
                <span>Explore Suite Options</span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. GUEST REFLECTIONS & TESTIMONIALS
      ───────────────────────────────────────────────────────────── */}
      <TestimonialsSection />

    </div>
  );
}
