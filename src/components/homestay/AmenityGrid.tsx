import React from 'react';
import { Wind, UtensilsCrossed, Trophy, Home, Wifi, TreePine } from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

const amenityIcons = [
  Wind,
  UtensilsCrossed,
  Trophy,
  Home,
  Wifi,
  TreePine,
];

export default function AmenityGrid() {
  return (
    <section className="py-16 sm:py-20 bg-[#f6f3eb] border-y border-[#e6e1d5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4a373]">
            Thoughtful Hospitality
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1c3d2e]">
            Everything for a Restful Kerala Stay
          </h2>
          <p className="text-xs sm:text-sm text-[#6b7264] leading-relaxed">
            Whether visiting with family for temple darshan or relaxing amidst nature, enjoy home-style convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOMESTAY_CONFIG.amenities.map((item, idx) => {
            const Icon = amenityIcons[idx % amenityIcons.length];
            return (
              <div
                key={item.title}
                className="bg-white p-6 rounded-xl border border-[#e6e1d5] hover:border-[#d4a373] transition-all shadow-sm space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1c3d2e]/10 text-[#1c3d2e] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#1c3d2e]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#6b7264] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
