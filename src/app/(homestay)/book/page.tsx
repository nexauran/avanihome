'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { INITIAL_ROOMS } from '@/lib/data/homestayData';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';
import { Room } from '@/lib/types';
import { formatPriceINR, buildWhatsAppLink } from '@/lib/utils';
import {
  Calendar,
  Users,
  CheckCircle2,
  AlertCircle,
  Clock,
  Send,
  MessageSquare,
  ShieldCheck,
  ChevronRight,
  Info
} from 'lucide-react';

function BookingFormInner() {
  const searchParams = useSearchParams();
  const preselectedSlug = searchParams.get('room');

  // Today and tomorrow in YYYY-MM-DD
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    INITIAL_ROOMS.find((r) => r.slug === preselectedSlug)?.id || INITIAL_ROOMS[0].id
  );
  const [checkInDate, setCheckInDate] = useState<string>(todayStr);
  const [checkOutDate, setCheckOutDate] = useState<string>(tomorrowStr);
  const [guests, setGuests] = useState<number>(2);

  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    id: string;
    roomName: string;
    checkIn: string;
    checkOut: string;
    nights: number;
    totalAmount: number;
    guests: number;
  } | null>(null);

  const currentRoom = INITIAL_ROOMS.find((r) => r.id === selectedRoomId) || INITIAL_ROOMS[0];

  // Calculate nights
  const nights = React.useMemo(() => {
    if (!checkInDate || !checkOutDate) return 1;
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }, [checkInDate, checkOutDate]);

  const totalAmount = currentRoom.pricePerNight * nights;

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (nights <= 0) {
      alert('Check-out date must be after check-in date.');
      return;
    }
    if (guests > currentRoom.maxGuests) {
      alert(`The selected room accommodates a maximum of ${currentRoom.maxGuests} guests.`);
      return;
    }

    setSubmitting(true);
    // Simulate booking confirmation / DB write
    setTimeout(() => {
      setSubmitting(false);
      setConfirmedBooking({
        id: `BK-${Date.now().toString().slice(-6)}`,
        roomName: currentRoom.name,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        nights,
        totalAmount,
        guests,
      });
    }, 700);
  };

  const whatsappConfirmationUrl = confirmedBooking
    ? buildWhatsAppLink(
        HOMESTAY_CONFIG.contact.whatsappNumber,
        `*New Booking Request #${confirmedBooking.id}*\n` +
          `Room: ${confirmedBooking.roomName}\n` +
          `Check-in: ${confirmedBooking.checkIn}\n` +
          `Check-out: ${confirmedBooking.checkOut} (${confirmedBooking.nights} night(s))\n` +
          `Guests: ${confirmedBooking.guests}\n` +
          `Guest Name: ${guestName}\n` +
          `Phone: ${guestPhone}\n` +
          `Total: ${formatPriceINR(confirmedBooking.totalAmount)}\n` +
          `Notes: ${specialRequests || 'None'}\n\n` +
          `Please confirm my reservation. Thank you!`
      )
    : '#';

  if (confirmedBooking) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-emerald-100 text-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            Reservation Request Submitted
          </span>
          <h2 className="font-serif text-3xl font-bold text-homestay-forest mt-3 mb-2">
            Thank You, {guestName}!
          </h2>
          <p className="text-gray-600 text-sm max-w-lg mx-auto mb-8">
            Your booking request has been registered with reference ID{' '}
            <strong className="text-homestay-forest">{confirmedBooking.id}</strong>. Click below to verify and confirm your stay instantly via WhatsApp with our host.
          </p>

          {/* Booking Summary Card */}
          <div className="bg-homestay-cream/60 rounded-2xl p-6 text-left border border-homestay-forest/10 mb-8 max-w-md mx-auto space-y-3 text-sm">
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="text-gray-600">Room</span>
              <strong className="text-homestay-forest">{confirmedBooking.roomName}</strong>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="text-gray-600">Check-In</span>
              <strong className="text-homestay-forest">{confirmedBooking.checkIn}</strong>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="text-gray-600">Check-Out</span>
              <strong className="text-homestay-forest">{confirmedBooking.checkOut} ({confirmedBooking.nights} night{confirmedBooking.nights > 1 ? 's' : ''})</strong>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="text-gray-600">Guests</span>
              <strong className="text-homestay-forest">{confirmedBooking.guests} Person(s)</strong>
            </div>
            <div className="flex justify-between pt-1 text-base">
              <span className="font-bold text-homestay-forest">Total Estimate</span>
              <strong className="font-serif text-homestay-forest text-lg">
                {formatPriceINR(confirmedBooking.totalAmount)}
              </strong>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappConfirmationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl shadow-md transition-all text-sm"
            >
              <MessageSquare className="w-5 h-5" /> Confirm on WhatsApp (Instant)
            </a>
            <button
              onClick={() => {
                setConfirmedBooking(null);
                setGuestName('');
                setGuestPhone('');
                setSpecialRequests('');
              }}
              className="w-full sm:w-auto px-6 py-4 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium rounded-xl text-sm transition-all"
            >
              Book Another Room
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form Column */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-homestay-forest/10">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-homestay-forest mb-2">
              Reserve Your Stay
            </h2>
            <p className="text-gray-600 text-sm mb-8">
              Guaranteed best direct rates. No pre-payment required to place your booking request.
            </p>

            <form onSubmit={handleBookingSubmit} className="space-y-6">
              {/* Room Selection */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Select Room / Suite *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {INITIAL_ROOMS.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => {
                        setSelectedRoomId(room.id);
                        if (guests > room.maxGuests) {
                          setGuests(room.maxGuests);
                        }
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-all ${
                        selectedRoomId === room.id
                          ? 'border-homestay-forest bg-homestay-forest/5 ring-2 ring-homestay-forest/20'
                          : 'border-gray-200 hover:border-gray-400 bg-white'
                      }`}
                    >
                      <p className="font-serif font-bold text-xs text-homestay-forest line-clamp-1">
                        {room.name}
                      </p>
                      <p className="text-xs text-homestay-accent font-semibold mt-1">
                        {formatPriceINR(room.pricePerNight)}/nt
                      </p>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        Max {room.maxGuests} Guests
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dates Selection */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Check-In Date *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      min={todayStr}
                      value={checkInDate}
                      onChange={(e) => {
                        setCheckInDate(e.target.value);
                        if (e.target.value >= checkOutDate) {
                          const nextD = new Date(e.target.value);
                          nextD.setDate(nextD.getDate() + 1);
                          setCheckOutDate(nextD.toISOString().split('T')[0]);
                        }
                      }}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-homestay-forest/50 text-sm font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Check-Out Date *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      min={checkInDate || todayStr}
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-homestay-forest/50 text-sm font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Guest Count */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Number of Guests (Max {currentRoom.maxGuests} for this room) *
                </label>
                <div className="flex items-center gap-3">
                  {[...Array(currentRoom.maxGuests)].map((_, i) => {
                    const count = i + 1;
                    return (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setGuests(count)}
                        className={`w-12 h-12 rounded-xl font-medium text-sm transition-all ${
                          guests === count
                            ? 'bg-homestay-forest text-homestay-cream shadow-sm'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {count}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contact Information */}
              <div className="border-t border-gray-100 pt-6 space-y-4">
                <h3 className="font-serif text-lg font-bold text-homestay-forest">
                  Guest Contact Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Suresh Kumar"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-homestay-forest/50 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Phone Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-homestay-forest/50 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="suresh@example.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-homestay-forest/50 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Special Requests / Food Preferences
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Early check-in requested, vegetarian Kerala breakfast, temple darshan guidance..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-homestay-forest/50 text-sm"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-homestay-forest hover:bg-homestay-forest/90 text-homestay-cream font-medium rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-base"
              >
                {submitting ? 'Processing Request...' : 'Proceed to Instant WhatsApp Confirmation'}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Zero pre-payment required. 100% genuine host interaction.</span>
              </div>
            </form>
          </div>
        </div>

        {/* Pricing Summary Column */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-homestay-forest/10 space-y-6">
            <h3 className="font-serif text-xl font-bold text-homestay-forest border-b border-gray-100 pb-3">
              Booking Breakdown
            </h3>

            {/* Selected Room Preview */}
            <div className="flex gap-4">
              <img
                src={currentRoom.featuredImage}
                alt={currentRoom.name}
                className="w-24 h-20 object-cover rounded-xl shrink-0"
              />
              <div>
                <h4 className="font-serif font-bold text-sm text-homestay-forest">
                  {currentRoom.name}
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">{currentRoom.beds}</p>
                <p className="text-xs font-semibold text-homestay-accent mt-1">
                  {formatPriceINR(currentRoom.pricePerNight)} / night
                </p>
              </div>
            </div>

            {/* Calculations */}
            <div className="space-y-3 text-sm border-t border-gray-100 pt-4">
              <div className="flex justify-between text-gray-600">
                <span>Check-In</span>
                <span className="font-medium text-gray-900">{checkInDate}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Check-Out</span>
                <span className="font-medium text-gray-900">{checkOutDate}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Duration</span>
                <span className="font-medium text-gray-900">{nights} Night(s)</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Guests</span>
                <span className="font-medium text-gray-900">{guests} Guest(s)</span>
              </div>

              <div className="border-t border-gray-200 pt-3 flex justify-between items-baseline">
                <div>
                  <p className="font-bold text-homestay-forest text-base">Estimated Total</p>
                  <p className="text-[11px] text-gray-400">Includes all standard amenities</p>
                </div>
                <span className="font-serif text-2xl font-bold text-homestay-forest">
                  {formatPriceINR(totalAmount)}
                </span>
              </div>
            </div>

            {/* Highlights */}
            <div className="bg-homestay-cream/50 rounded-2xl p-4 text-xs text-gray-700 space-y-2 border border-homestay-forest/10">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Complimentary breakfast option available on request.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Free cancellation up to 24 hours prior to check-in.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Temple darshan timings & local directions provided.</span>
              </div>
            </div>

            {/* Direct Phone Assistance */}
            <div className="text-center pt-2">
              <p className="text-xs text-gray-500 mb-1">Prefer to book via direct phone call?</p>
              <a
                href={`tel:${HOMESTAY_CONFIG.contact.primaryPhone.replace(/\s+/g, '')}`}
                className="text-xs font-bold text-homestay-forest hover:text-homestay-accent underline"
              >
                Call {HOMESTAY_CONFIG.contact.primaryPhone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <div className="pt-24 pb-20 bg-homestay-cream min-h-screen">
      <section className="bg-homestay-forest text-homestay-cream py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-homestay-accent text-sm font-semibold tracking-widest uppercase mb-2 block">
            Easy Online Reservation
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-3">
            Book Your Stay at Avani
          </h1>
          <p className="text-homestay-cream/80 text-sm max-w-lg mx-auto">
            Select your preferred room, pick your travel dates, and receive instant WhatsApp confirmation.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="p-12 text-center text-gray-500">Loading booking form...</div>}>
        <BookingFormInner />
      </Suspense>
    </div>
  );
}
