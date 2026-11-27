import React from 'react';
import Link from 'next/link';
import { Compass, Home, Bed, Phone, ArrowLeft } from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#FAFBF6] px-4 py-16 sm:py-24">
      <div className="max-w-xl mx-auto text-center space-y-6">
        
        <div className="w-16 h-16 rounded-3xl bg-[#737F58]/15 text-[#737F58] flex items-center justify-center mx-auto shadow-xs border border-[#789575]/25">
          <Compass className="w-8 h-8 animate-pulse" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#737F58]">
            404 &bull; Page Not Found
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A2519] tracking-tight">
            Lost in the Malabar Hills?
          </h1>
          <p className="text-sm sm:text-base text-[#465444] font-light leading-relaxed max-w-md mx-auto">
            The pathway you followed does not exist or has been relocated. Allow us to guide you back to our peaceful Thekkeparappallil homestead.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#737F58] hover:bg-[#5f6948] text-white text-xs font-semibold transition-all shadow-sm hover:scale-[1.02] active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/rooms"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#FAFBF6] text-[#1A2519] border border-[#789575]/25 text-xs font-semibold transition-colors shadow-xs"
          >
            <Bed className="w-4 h-4 text-[#737F58]" />
            <span>View Accommodations</span>
          </Link>
        </div>

        <div className="pt-6 border-t border-[#789575]/15 text-xs text-[#6F7D6D]">
          <span>Need immediate assistance? </span>
          <a
            href={`tel:${HOMESTAY_CONFIG.contact.primaryPhone.replace(/\s+/g, '')}`}
            className="text-[#737F58] font-bold hover:underline"
          >
            Call Host: +91 97474 10555
          </a>
        </div>

      </div>
    </div>
  );
}
