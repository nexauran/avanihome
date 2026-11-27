'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, ArrowUpRight, Menu, X } from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

export default function HomestayNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Rooms', href: '/rooms' },
    { name: 'About Us', href: '/about' },
    { name: 'Amenities', href: '/amenities' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAFBF6]/95 backdrop-blur-md border-b border-[#789575]/20 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Location Divider */}
          <Link href="/" className="flex items-center space-x-3.5 flex-shrink-0 group py-1 mr-3">
            <div className="relative h-12 w-auto flex items-center">
              <Image
                src="/images/logo.png"
                alt="Avani Home Stay"
                width={140}
                height={100}
                className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <div className="flex flex-col border-l border-[#789575]/25 pl-3 py-0.5 justify-center">
              <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#789575] font-bold leading-tight">
                MUZHAKKUNNU
              </span>
              <span className="text-[8.5px] font-sans uppercase tracking-[0.18em] text-[#627060] font-semibold leading-tight mt-0.5">
                KANNUR &bull; KERALA
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Visible on lg and above) */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.name === 'Home' && pathname === '/');
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[13px] font-medium whitespace-nowrap transition-colors duration-200 relative py-1.5 ${
                    isActive
                      ? 'text-[#789575] font-semibold border-b-2 border-[#789575] pb-1'
                      : 'text-[#4e5c4d] hover:text-[#789575]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Action Suite (Strictly hidden below lg, visible only on lg+) */}
          <div className="hidden lg:flex items-center space-x-5 flex-shrink-0">
            <a
              href={`tel:${HOMESTAY_CONFIG.contact.primaryPhone.replace(/\s+/g, '')}`}
              className="flex items-center space-x-2 text-xs text-[#4e5c4d] hover:text-[#789575] transition-colors"
            >
              <span className="w-7 h-7 rounded-full bg-[#E5E8CE] border border-[#789575]/20 flex items-center justify-center">
                <Phone className="w-3.5 h-3.5 text-[#789575]" />
              </span>
              <span className="font-medium">+91 97474 10555</span>
            </a>

            <Link
              href="#book"
              className="px-6 py-2.5 rounded-full bg-[#737F58] hover:bg-[#5f6948] text-white text-xs font-medium tracking-wide uppercase shadow-sm flex items-center space-x-1.5 transition-all hover:shadow"
            >
              <span>Book Stay</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile & Tablet Right Controls (Visible strictly below lg) */}
          <div className="flex lg:hidden items-center space-x-2.5">
            <Link
              href="#book"
              className="px-4 py-2 rounded-full bg-[#737F58] hover:bg-[#5f6948] text-white text-xs font-medium tracking-wide uppercase shadow-sm flex items-center space-x-1.5 transition-all"
            >
              <span>Book Stay</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="w-10 h-10 rounded-full border border-[#789575]/30 hover:border-[#737F58] bg-[#E5E8CE]/60 hover:bg-[#E5E8CE] flex items-center justify-center text-[#737F58] outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 active:scale-95 transition-all duration-200 cursor-pointer shadow-sm"
              style={{ WebkitTapHighlightColor: 'transparent', outline: 'none' }}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#737F58] transition-transform duration-200" strokeWidth={2.2} />
              ) : (
                <Menu className="w-5 h-5 text-[#737F58] transition-transform duration-200" strokeWidth={2.2} />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Simple, Pure, Quiet Luxury Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAFBF6]/98 backdrop-blur-2xl border-b border-[#789575]/20 shadow-[0_16px_30px_rgba(120,149,117,0.12)] px-6 pt-3 pb-6 space-y-5 transition-all">
          
          {/* Clean, Uncluttered Links List */}
          <div className="flex flex-col divide-y divide-[#789575]/10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.name === 'Home' && pathname === '/');
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-3 text-[15px] transition-colors flex items-center justify-between ${
                    isActive
                      ? 'text-[#789575] font-semibold'
                      : 'text-[#4e5c4d] hover:text-[#789575]'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#789575]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Minimal Bottom Section */}
          <div className="pt-2 flex flex-col space-y-3">
            <a
              href={`tel:${HOMESTAY_CONFIG.contact.primaryPhone.replace(/\s+/g, '')}`}
              className="flex items-center justify-center space-x-2 text-xs font-medium text-[#4e5c4d] hover:text-[#789575] py-1 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#789575]" />
              <span>Call Host &bull; +91 97474 10555</span>
            </a>

            <Link
              href="#book"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-full bg-[#737F58] hover:bg-[#5f6948] text-white text-xs font-medium tracking-wider uppercase shadow-sm transition-all"
            >
              <span>Book Your Stay</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      )}
    </header>
  );
}
