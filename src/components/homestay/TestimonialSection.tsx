import React from 'react';
import { Star, Quote } from 'lucide-react';
import { HOMESTAY_REVIEWS } from '@/lib/data/homestayData';

export default function TestimonialSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#fcfbf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d4a373]">
            Genuine Guest Words
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1c3d2e]">
            Memories Made at Avani
          </h2>
          <p className="text-xs sm:text-sm text-[#6b7264]">
            Real feedback from travelers, temple visitors, and vacationing families.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {HOMESTAY_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white p-8 rounded-2xl border border-[#e6e1d5] shadow-sm relative space-y-4"
            >
              <Quote className="w-8 h-8 text-[#d4a373]/30 absolute top-6 right-6" />
              <div className="flex items-center space-x-1 text-[#d4a373]">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#222621] leading-relaxed italic">
                “{review.content}”
              </p>
              <div className="pt-2 border-t border-[#f6f3eb]">
                <p className="font-serif text-base font-bold text-[#1c3d2e]">
                  {review.authorName}
                </p>
                <p className="text-xs text-[#6b7264]">
                  {review.authorLocation} • {review.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
