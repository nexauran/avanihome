import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Utensils, HeartHandshake, MapPin, Activity, ArrowUpRight, Users } from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

export default function AboutSection() {
  const heritagePillars = [
    {
      icon: HeartHandshake,
      title: 'Genuine Malabar Hospitality',
      desc: 'Owned and operated with personal care, welcoming every guest as family to our Thekkeparappallil homestead.',
      badge: 'Family Hosted',
      image: '/images/experience/hospitality.webp',
    },
    {
      icon: Utensils,
      title: 'Authentic Kerala Cuisine',
      desc: 'Savor traditional homestyle Malabar delicacies, fresh appams, puttu, and fragrant curries cooked with local spices.',
      badge: 'Home Cooked',
      image: '/images/experience/cuisine.webp',
    },
    {
      icon: Activity,
      title: 'Outdoor Badminton Court',
      desc: 'Enjoy refreshing morning and evening games with family on our dedicated outdoor on-premise recreation court.',
      badge: 'Recreation',
      image: '/images/experience/badminton.webp',
    },
    {
      icon: Users,
      title: 'Spacious Group Comfort',
      desc: '3 generous room options featuring 17 beds and 12 bathrooms, perfect for family reunions and temple pilgrim groups.',
      badge: '15+ Guests',
      image: '/images/experience/comfort.webp',
    },
  ];

  return (
    <section id="about" className="relative bg-[#FAFBF6] py-16 sm:py-24 lg:py-28 overflow-hidden border-b border-[#789575]/15">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-0 -ml-28 w-96 h-96 rounded-full bg-[#E5E8CE]/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 -mr-28 w-96 h-96 rounded-full bg-[#789575]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#E5E8CE]/80 border border-[#789575]/25 text-[#737F58] text-xs font-semibold tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#737F58]" />
            <span>Our Roots &amp; Heritage</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1a2519] tracking-tight leading-[1.18]">
            A Peaceful Kerala Sanctuary Rooted in Malabar Warmth.
          </h2>

          <p className="text-base sm:text-lg text-[#556353] leading-relaxed font-light">
            Located in the serene hills of Muzhakkunnu, Kannur, Avani Home Stay was created to give travelers, families, and pilgrims an authentic, unhurried taste of traditional Kerala life with the comforts of modern living.
          </p>
        </div>

        {/* Content & Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-12">
          
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-white/75 backdrop-blur-xl border border-white/90 shadow-[0_16px_40px_rgba(28,45,26,0.08)] space-y-5">
              <div className="flex items-center space-x-2.5 text-[#737F58]">
                <MapPin className="w-4 h-4" />
                <span className="text-xs font-bold tracking-wider uppercase">Muzhakkunnu &bull; Kannur</span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1a2519]">
                The Story of Thekkeparappallil Homestead
              </h3>

              <div className="space-y-4 text-sm text-[#4c5b4b] leading-relaxed">
                <p>
                  Set in <strong>Thekkeparappallil, Thalipoyil</strong> along the Muzhakkunnu - Edathotty road, our retreat rests close to the historically renowned <strong>Mridangasaileshwari Temple</strong>.
                </p>
                <p>
                  We built Avani Home Stay around the timeless principles of Kerala vernacular architecture — sloping clay-tiled roofs that keep the interior naturally cool, a wide welcoming verandah, and plenty of space for family members to laugh, dine, and rest together.
                </p>
                <p>
                  Whether you are visiting for temple darshan, exploring the lush hills of North Malabar, or hosting a multi-generational family retreat, Avani provides the privacy of a personal villa combined with genuine homestay warmth.
                </p>
              </div>

              {/* Direct Booking Link */}
              <div className="pt-2">
                <Link
                  href="#book"
                  className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full bg-[#737F58] hover:bg-[#5f6948] text-white text-xs font-semibold tracking-wide uppercase shadow-md hover:shadow-lg transition-all group"
                >
                  <span>Inquire for Your Dates</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right 4-Card Photographic Grid - strictly 2 per line */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
            {heritagePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-3.5 sm:p-5 lg:p-6 rounded-2xl sm:rounded-3xl bg-white/85 hover:bg-white backdrop-blur-xl border border-white/90 hover:border-[#789575]/35 shadow-[0_10px_28px_rgba(28,45,26,0.06)] hover:shadow-[0_18px_40px_rgba(28,45,26,0.12)] transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Photo Showcase with Glass Badge & Micro-Icon */}
                  <div className="relative aspect-[16/11] rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-4 bg-zinc-100 shadow-inner">
                    <Image
                      src={pillar.image}
                      alt={`${pillar.title} at Avani Home Stay Thekkeparappallil`}
                      fill
                      sizes="(max-width: 768px) 50vw, 300px"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                    {/* Floating Badge */}
                    <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
                      <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-bold text-[#222621] bg-white/95 backdrop-blur-md px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full shadow-sm">
                        {pillar.badge}
                      </span>
                    </div>

                    {/* Floating Icon */}
                    <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-[#E5E8CE]/95 backdrop-blur-md border border-[#789575]/25 flex items-center justify-center text-[#737F58] shadow-sm">
                      <pillar.icon className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                  </div>

                  <h4 className="font-serif text-sm sm:text-lg lg:text-xl font-bold text-[#1a2519] group-hover:text-[#737F58] transition-colors leading-snug">
                    {pillar.title}
                  </h4>

                  <p className="text-[11px] sm:text-xs lg:text-sm text-[#556353] leading-relaxed mt-1 sm:mt-2 font-normal line-clamp-3 sm:line-clamp-none">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-2 sm:pt-3 mt-2 sm:mt-4 border-t border-[#789575]/15 flex items-center justify-between text-[9.5px] sm:text-[11px] font-semibold text-[#737F58]">
                  <span className="truncate">Avani Signature</span>
                  <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
