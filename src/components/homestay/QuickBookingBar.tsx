'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Users, BedDouble, Search, Sparkles, ArrowUpRight, CheckCircle2, ChevronDown, Check } from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';

export default function QuickBookingBar() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const formatDate = (date: Date) => date.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(formatDate(today));
  const [checkOut, setCheckOut] = useState(formatDate(tomorrow));

  const guestOptions = [
    { value: 'Up to 12 Guests (Room 1)', label: 'Up to 12 Guests', desc: 'Room 1 – Garden View (4 Beds, 3 Baths)' },
    { value: 'Up to 14 Guests (Room 2)', label: 'Up to 14 Guests', desc: 'Room 2 – Deluxe Comfort (6 Beds, 4 Baths)' },
    { value: 'Up to 15 Guests (Room 3)', label: 'Up to 15 Guests', desc: 'Room 3 – Family Suite (7 Beds, 5 Baths)' },
    { value: 'Full Homestay Buyout (Group / 15+ Guests)', label: 'Full Homestay Buyout', desc: 'All 3 Rooms (17 Beds, 12 Baths)' },
  ];

  const roomOptions = [
    { value: 'Room 1 – Garden View Room (4 Beds • 3 Baths)', label: 'Room 1 – Garden View Room', desc: '4 Beds • 3 Baths • Max 12 Guests' },
    { value: 'Room 2 – Deluxe Comfort Room (6 Beds • 4 Baths)', label: 'Room 2 – Deluxe Comfort Room', desc: '6 Beds • 4 Baths • Max 14 Guests' },
    { value: 'Room 3 – Family Suite (7 Beds • 5 Baths)', label: 'Room 3 – Family Suite', desc: '7 Beds • 5 Baths • Max 15 Guests' },
    { value: 'Full Homestay Buyout (All 3 Rooms)', label: 'Full Homestay Buyout', desc: 'All 3 Rooms • 17 Beds • 12 Baths' },
  ];

  const [guests, setGuests] = useState(guestOptions[0].value);
  const [roomType, setRoomType] = useState(roomOptions[0].value);

  const [guestDropdownOpen, setGuestDropdownOpen] = useState(false);
  const [roomDropdownOpen, setRoomDropdownOpen] = useState(false);

  const guestRef = useRef<HTMLDivElement>(null);
  const roomRef = useRef<HTMLDivElement>(null);

  // Close custom dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (guestRef.current && !guestRef.current.contains(event.target as Node)) {
        setGuestDropdownOpen(false);
      }
      if (roomRef.current && !roomRef.current.contains(event.target as Node)) {
        setRoomDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hello Avani Home Stay! I would like to check availability for:\n\n• Check-In: ${checkIn}\n• Check-Out: ${checkOut}\n• Guests: ${guests}\n• Room Preference: ${roomType}\n\nPlease let me know availability and best direct rates.`
    );
    const whatsappUrl = `https://wa.me/${HOMESTAY_CONFIG.contact.whatsappNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const selectedGuestObj = guestOptions.find(g => g.value === guests) || guestOptions[0];
  const selectedRoomObj = roomOptions.find(r => r.value === roomType) || roomOptions[0];

  return (
    <section id="book" className="relative z-20 my-10 sm:my-14 lg:my-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Floating Glassmorphic Booking Console */}
      <div className="relative rounded-3xl bg-white/85 backdrop-blur-2xl border border-white/90 shadow-[0_24px_60px_-12px_rgba(28,45,26,0.14)] p-4 sm:p-5 lg:p-6 transition-all">
        
        {/* Subtle Console Header / Direct Booking Guarantee */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-3 border-b border-[#789575]/15 text-xs">
          <div className="flex items-center space-x-2 text-[#425041] font-medium">
            <span className="w-6 h-6 rounded-full bg-[#E5E8CE] flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-[#737F58]" />
            </span>
            <span className="font-semibold text-[#1f2b1e]">Check Live Room Availability</span>
            <span className="hidden sm:inline text-[#789575]">&bull;</span>
            <span className="hidden sm:inline text-[#556353]">Direct Owner Booking with Zero Platform Fees</span>
          </div>

          <div className="flex items-center space-x-3 text-[11px] text-[#556353]">
            <span className="inline-flex items-center space-x-1 text-[#737F58] font-medium">
              <CheckCircle2 className="w-3 h-3 text-[#737F58]" />
              <span>Instant Confirmation</span>
            </span>
          </div>
        </div>

        {/* Booking Form Grid */}
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 items-center">
          
          {/* 1. Check-In Date */}
          <div className="lg:col-span-3 p-3 rounded-2xl bg-[#FAFBF6] hover:bg-[#E5E8CE]/30 border border-[#789575]/20 focus-within:border-[#737F58] transition-all">
            <label htmlFor="check-in-date" className="block text-[10px] uppercase tracking-wider font-bold text-[#737F58] mb-1">
              Check-In Date
            </label>
            <div className="flex items-center space-x-2.5">
              <Calendar className="w-4 h-4 text-[#737F58] shrink-0" />
              <input
                id="check-in-date"
                type="date"
                value={checkIn}
                min={formatDate(today)}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#1f2b1e] focus:outline-none cursor-pointer"
              />
            </div>
          </div>

          {/* 2. Check-Out Date */}
          <div className="lg:col-span-3 p-3 rounded-2xl bg-[#FAFBF6] hover:bg-[#E5E8CE]/30 border border-[#789575]/20 focus-within:border-[#737F58] transition-all">
            <label htmlFor="check-out-date" className="block text-[10px] uppercase tracking-wider font-bold text-[#737F58] mb-1">
              Check-Out Date
            </label>
            <div className="flex items-center space-x-2.5">
              <Calendar className="w-4 h-4 text-[#737F58] shrink-0" />
              <input
                id="check-out-date"
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#1f2b1e] focus:outline-none cursor-pointer"
              />
            </div>
          </div>

          {/* 3. Custom Glassmorphic Guests Selector */}
          <div ref={guestRef} className="lg:col-span-3 relative">
            <div
              onClick={() => {
                setGuestDropdownOpen(!guestDropdownOpen);
                setRoomDropdownOpen(false);
              }}
              className={`p-3 rounded-2xl bg-[#FAFBF6] hover:bg-[#E5E8CE]/30 border transition-all cursor-pointer ${
                guestDropdownOpen ? 'border-[#737F58] shadow-sm bg-[#E5E8CE]/20' : 'border-[#789575]/20'
              }`}
            >
              <span className="block text-[10px] uppercase tracking-wider font-bold text-[#737F58] mb-1">
                Guests
              </span>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5 min-w-0 pr-1">
                  <Users className="w-4 h-4 text-[#737F58] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#1f2b1e] truncate">
                    {selectedGuestObj.label}
                  </span>
                </div>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#737F58] transition-transform duration-200 shrink-0 ${
                    guestDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </div>

            {/* Custom Styled Popover Menu (Solid Opaque Background for 100% Crisp Legibility) */}
            {guestDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 z-50 p-2 rounded-2xl bg-white border border-[#789575]/30 shadow-[0_20px_50px_rgba(20,35,20,0.25)] ring-1 ring-black/5 space-y-1">
                {guestOptions.map((opt) => {
                  const isSelected = opt.value === guests;
                  return (
                    <div
                      key={opt.value}
                      onClick={() => {
                        setGuests(opt.value);
                        setGuestDropdownOpen(false);
                      }}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#737F58] text-white shadow-sm'
                          : 'text-[#1f2b1e] hover:bg-[#E5E8CE]/60'
                      }`}
                    >
                      <div>
                        <p className={`text-xs sm:text-sm font-bold leading-tight ${isSelected ? 'text-white' : 'text-[#1f2b1e]'}`}>
                          {opt.label}
                        </p>
                        <p className={`text-[11px] mt-0.5 leading-tight ${isSelected ? 'text-[#E5E8CE]' : 'text-[#556353]'}`}>
                          {opt.desc}
                        </p>
                      </div>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#E5E8CE] shrink-0 ml-2" />
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 4. Custom Glassmorphic Room Preference Selector */}
          <div ref={roomRef} className="lg:col-span-3 relative">
            <div
              onClick={() => {
                setRoomDropdownOpen(!roomDropdownOpen);
                setGuestDropdownOpen(false);
              }}
              className={`p-3 rounded-2xl bg-[#FAFBF6] hover:bg-[#E5E8CE]/30 border transition-all cursor-pointer ${
                roomDropdownOpen ? 'border-[#737F58] shadow-sm bg-[#E5E8CE]/20' : 'border-[#789575]/20'
              }`}
            >
              <span className="block text-[10px] uppercase tracking-wider font-bold text-[#737F58] mb-1">
                Room Category
              </span>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5 min-w-0 pr-1">
                  <BedDouble className="w-4 h-4 text-[#737F58] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#1f2b1e] truncate">
                    {selectedRoomObj.label}
                  </span>
                </div>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#737F58] transition-transform duration-200 shrink-0 ${
                    roomDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </div>

            {/* Custom Styled Popover Menu (Solid Opaque Background for 100% Crisp Legibility) */}
            {roomDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 z-50 p-2 rounded-2xl bg-white border border-[#789575]/30 shadow-[0_20px_50px_rgba(20,35,20,0.25)] ring-1 ring-black/5 space-y-1">
                {roomOptions.map((opt) => {
                  const isSelected = opt.value === roomType;
                  return (
                    <div
                      key={opt.value}
                      onClick={() => {
                        setRoomType(opt.value);
                        setRoomDropdownOpen(false);
                      }}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#737F58] text-white shadow-sm'
                          : 'text-[#1f2b1e] hover:bg-[#E5E8CE]/60'
                      }`}
                    >
                      <div>
                        <p className={`text-xs sm:text-sm font-bold leading-tight ${isSelected ? 'text-white' : 'text-[#1f2b1e]'}`}>
                          {opt.label}
                        </p>
                        <p className={`text-[11px] mt-0.5 leading-tight ${isSelected ? 'text-[#E5E8CE]' : 'text-[#556353]'}`}>
                          {opt.desc}
                        </p>
                      </div>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#E5E8CE] shrink-0 ml-2" />
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 5. Submit CTA Button */}
          <div className="lg:col-span-12 flex items-center pt-1">
            <button
              type="submit"
              className="w-full h-[52px] rounded-2xl bg-[#737F58] hover:bg-[#5f6948] text-white font-medium text-xs sm:text-sm tracking-wide uppercase shadow-[0_8px_20px_-4px_rgba(115,127,88,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(115,127,88,0.5)] flex items-center justify-center space-x-2 transition-all active:scale-[0.99] cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Check Live Rates &amp; Availability</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

        </form>

      </div>
    </section>
  );
}
