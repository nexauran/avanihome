'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  ArrowUp,
  Compass,
} from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

export default function HomestayFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Accommodations & Suites', href: '/rooms' },
    { name: 'Our Roots & Heritage', href: '/about' },
    { name: 'Thoughtful Hospitality', href: '/amenities' },
    { name: 'Guest Reviews & Stories', href: '/reviews' },
    { name: 'Location, Temple & Contact', href: '/contact' },
  ];

  return (
    <footer className="bg-[#141C13] text-[#FAFBF6] border-t border-white/10 pt-16 sm:pt-20 pb-12 relative overflow-hidden">
      {/* Subtle Ambient Lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#737F58]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 rounded-full bg-[#E5E8CE]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Column 1: Brand & Homestead Identity (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="relative h-12 w-auto flex items-center bg-white/95 rounded-xl px-2.5 py-1">
                <Image
                  src="/images/logo.png"
                  alt="Avani Home Stay"
                  width={140}
                  height={100}
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div className="flex flex-col border-l border-white/20 pl-3 py-0.5 justify-center">
                <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#E5E8CE] font-bold leading-tight">
                  MUZHAKKUNNU
                </span>
                <span className="text-[8.5px] font-sans uppercase tracking-[0.18em] text-white/60 font-semibold leading-tight mt-0.5">
                  KANNUR &bull; KERALA
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#A8B5A5] leading-relaxed font-light max-w-sm">
              A peaceful country homestead nestled in Thalipoyil, Muzhakkunnu. Located just 3 minutes from the sacred Mridangasaileshwari Temple, offering 17 beds across 3 suite wings, home-cooked Kerala cuisine, and an outdoor floodlit badminton court.
            </p>

            <div className="pt-2">
              <a
                href={`https://wa.me/${HOMESTAY_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Avani Home Stay, I would like to inquire about booking a stay.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 text-[#4EED88] text-xs font-semibold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat with Host on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Section Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E5E8CE]">
              Explore Homestead
            </h4>
            <ul className="space-y-2.5 text-xs text-[#A8B5A5]">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#737F58]" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Location & Coordinates (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E5E8CE]">
              Location & Proximity
            </h4>
            
            <div className="space-y-3 text-xs text-[#A8B5A5] leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#789575] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-medium">Avani Home Stay</strong>
                  <span>
                    {HOMESTAY_CONFIG.location.addressLine1}, {HOMESTAY_CONFIG.location.addressLine2}<br />
                    Muzhakkunnu – Edathotty Road<br />
                    {HOMESTAY_CONFIG.location.village}, Kannur, Kerala — {HOMESTAY_CONFIG.location.pincode}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-[#E5E8CE]/80 pt-1">
                <Sparkles className="w-3.5 h-3.5 text-[#E5E8CE]" />
                <span>1.2 km from Mridangasaileshwari Temple</span>
              </div>

              <div className="pt-2">
                <a
                  href={HOMESTAY_CONFIG.location.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-white hover:text-[#E5E8CE] font-semibold underline underline-offset-4 transition-colors"
                >
                  <span>Open Turn-by-Turn GPS</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Host Touchpoints (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#E5E8CE]">
              Host Contact
            </h4>

            <div className="space-y-3 text-xs text-[#A8B5A5]">
              <div>
                <span className="text-[10px] text-white/50 uppercase block">Direct Calling</span>
                <a
                  href={`tel:${HOMESTAY_CONFIG.contact.primaryPhone.replace(/\s+/g, '')}`}
                  className="text-white hover:text-[#E5E8CE] font-medium block mt-0.5"
                >
                  {HOMESTAY_CONFIG.contact.primaryPhone}
                </a>
                <a
                  href={`tel:${HOMESTAY_CONFIG.contact.secondaryPhone.replace(/\s+/g, '')}`}
                  className="text-white/80 hover:text-white font-medium block mt-0.5"
                >
                  {HOMESTAY_CONFIG.contact.secondaryPhone}
                </a>
              </div>

              <div className="pt-1">
                <span className="text-[10px] text-white/50 uppercase block">Email Inquiries</span>
                <a
                  href={`mailto:${HOMESTAY_CONFIG.contact.email}`}
                  className="text-white hover:text-[#E5E8CE] break-all block mt-0.5"
                >
                  {HOMESTAY_CONFIG.contact.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Strip */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A9887]">
          
          <div className="space-y-1 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} Avani Home Stay. All Rights Reserved.
            </p>
            <p className="text-[11px] text-white/50">
              Thekkeparappallil Homestead • Muzhakkunnu, Kannur, Kerala (670673)
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Stay
            </Link>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-medium transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
