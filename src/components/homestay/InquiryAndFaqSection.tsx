'use client';

import React, { useState } from 'react';
import {
  Calendar,
  Users,
  Send,
  MessageSquare,
  HelpCircle,
  ChevronDown,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Clock,
  HeartHandshake,
  UtensilsCrossed,
  Phone,
} from 'lucide-react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';
import { INITIAL_ROOMS } from '@/lib/data/homestayData';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQS: FAQItem[] = [
  {
    category: 'Timings & Policies',
    question: 'What are the check-in and check-out timings?',
    answer:
      'Standard check-in is from 1:00 PM onwards, and check-out is by 11:00 AM. Early check-in or late check-out is readily accommodated based on availability, especially for guests arriving early morning for temple Nirmalya darshan.',
  },
  {
    category: 'Temple Proximity',
    question: 'How close is Avani to Mridangasaileshwari Temple?',
    answer:
      'Our homestead in Thalipoyil is exactly 1.2 km (a 3-minute drive or gentle 12-minute walk) from the historic Mridangasaileshwari Temple. Our host family can guide you with pooja schedules, darshan timings, and traditional dress etiquette.',
  },
  {
    category: 'Authentic Meals',
    question: 'Can we request traditional Kerala meals during our stay?',
    answer:
      'Yes! We prepare authentic Kerala homestyle breakfasts (hot appams, puttu with kadala curry, idiyappam) and traditional vegetarian or Malabar feasts upon prior notice. Let us know your dietary preferences during booking.',
  },
  {
    category: 'Group Buyout',
    question: 'Can we book the entire homestead exclusively for our group?',
    answer:
      'Absolutely. Our Full Homestead Buyout provides exclusive access to all 3 suite wings (17 beds, 12 bathrooms), the spacious dining hall, private palm compound, and the floodlit badminton court for 15 to 40+ guests with complete privacy.',
  },
  {
    category: 'Amenities & Wi-Fi',
    question: 'Is there power backup, split AC, and high-speed Wi-Fi?',
    answer:
      'Yes. All master guest bedrooms feature split air conditioning. We have inverter power backup to maintain uninterrupted lighting, fans, and Wi-Fi connectivity throughout your stay in peaceful Kannur.',
  },
  {
    category: 'Vehicle Parking',
    question: 'Is there secure parking space for multiple cars or tempo vans?',
    answer:
      'Yes, we have a large, gated private compound with easy tarred road access that comfortably parks 4+ large SUVs, family cars, or traveller tempo buses completely free of charge.',
  },
];

export default function InquiryAndFaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    roomType: 'all',
    guests: '2',
    specialRequests: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const roomLabel =
      formData.roomType === 'all'
        ? 'Full Homestead Buyout (17 Beds)'
        : INITIAL_ROOMS.find((r) => r.id === formData.roomType)?.name || formData.roomType;

    const message = `*Avani Home Stay — Direct Reservation Inquiry*
• Guest Name: ${formData.name}
• Contact: ${formData.phone}
• Check-In: ${formData.checkIn || 'To be decided'}
• Check-Out: ${formData.checkOut || 'To be decided'}
• Accommodation: ${roomLabel}
• Guests: ${formData.guests} Guests
• Special Notes / Meal Requests: ${formData.specialRequests || 'None'}

Please confirm room availability and tariff details.`;

    const whatsappUrl = `https://wa.me/${HOMESTAY_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  return (
    <section id="inquiry" className="relative py-20 lg:py-28 bg-[#FAFBF6] overflow-hidden border-b border-[#789575]/15">
      {/* Ambient Lighting Circles */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 rounded-full bg-[#E5E8CE]/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-40 w-96 h-96 rounded-full bg-[#789575]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#737F58]/10 border border-[#737F58]/20 text-[#4E5935] text-xs font-semibold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5 text-[#737F58]" />
            <span>Direct Reservations & Honest Answers</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1A2519]">
            Plan Your Stay & Frequently Asked Questions
          </h2>

          <p className="text-sm sm:text-base text-[#465444] font-light leading-relaxed">
            Reserve directly with our host family for zero middleman fees, verified best rates, and personalized arrangements for temple darshan or Kerala feasts.
          </p>
        </div>

        {/* 2-Column Layout: Left Form + Right FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT: Direct Reservation Inquiry Console (7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-white p-7 sm:p-10 border border-[#789575]/25 shadow-sm space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#789575]/15">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A2519]">
                  Send a Direct Stay Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-[#465444] font-light mt-0.5">
                  Host family responds within 15 minutes with availability and exact quote.
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#737F58]/10 text-[#4E5935] text-xs font-semibold shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#737F58]" />
                <span>Zero Booking Fees</span>
              </div>
            </div>

            {isSuccess ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#737F58]/15 text-[#737F58] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#1A2519]">
                  Inquiry Sent Successfully!
                </h4>
                <p className="text-sm text-[#465444] max-w-md mx-auto leading-relaxed">
                  Your details have been forwarded to our host team via WhatsApp. We will connect with you right away to finalize your reservation.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2.5 rounded-full bg-[#737F58] text-white text-xs font-semibold hover:bg-[#5f6948] transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                
                {/* Full Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1A2519] uppercase tracking-wider">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Rahul Chandran"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFBF6] border border-[#789575]/25 focus:border-[#737F58] focus:bg-white text-sm text-[#1A2519] placeholder:text-[#8E9B8B] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1A2519] uppercase tracking-wider">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFBF6] border border-[#789575]/25 focus:border-[#737F58] focus:bg-white text-sm text-[#1A2519] placeholder:text-[#8E9B8B] transition-colors"
                    />
                  </div>
                </div>

                {/* Dates: Check-in & Check-out */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1A2519] uppercase tracking-wider flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#737F58]" />
                      <span>Check-In Date</span>
                    </label>
                    <input
                      type="date"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFBF6] border border-[#789575]/25 focus:border-[#737F58] focus:bg-white text-sm text-[#1A2519] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1A2519] uppercase tracking-wider flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#737F58]" />
                      <span>Check-Out Date</span>
                    </label>
                    <input
                      type="date"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFBF6] border border-[#789575]/25 focus:border-[#737F58] focus:bg-white text-sm text-[#1A2519] transition-colors"
                    />
                  </div>
                </div>

                {/* Room Selection & Number of Guests */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1A2519] uppercase tracking-wider">
                      Room / Accommodation Choice
                    </label>
                    <select
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFBF6] border border-[#789575]/25 focus:border-[#737F58] focus:bg-white text-sm text-[#1A2519] transition-colors"
                    >
                      <option value="all">Full Homestead Buyout (17 Beds • 15-40+ Guests)</option>
                      {INITIAL_ROOMS.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} ({room.beds} • Max {room.maxGuests} Guests)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#1A2519] uppercase tracking-wider flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#737F58]" />
                      <span>Approx. Guest Count</span>
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFBF6] border border-[#789575]/25 focus:border-[#737F58] focus:bg-white text-sm text-[#1A2519] transition-colors"
                    >
                      <option value="1-2">1 – 2 Guests</option>
                      <option value="3-5">3 – 5 Guests</option>
                      <option value="6-10">6 – 10 Guests (Family Group)</option>
                      <option value="11-15">11 – 15 Guests (Pilgrimage Team)</option>
                      <option value="16-40">16 – 40+ Guests (Full Homestead Buyout)</option>
                    </select>
                  </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#1A2519] uppercase tracking-wider">
                    Special Requests or Questions
                  </label>
                  <textarea
                    name="specialRequests"
                    rows={3}
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    placeholder="e.g. Vegetarian Kerala breakfast, morning temple darshan timing guidance, early check-in request..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAFBF6] border border-[#789575]/25 focus:border-[#737F58] focus:bg-white text-sm text-[#1A2519] placeholder:text-[#8E9B8B] transition-colors"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-[#737F58] hover:bg-[#5f6948] text-white text-sm font-semibold tracking-wide transition-all duration-200 shadow-md shadow-[#737F58]/25 hover:scale-[1.01] active:scale-95 disabled:opacity-60 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{isSubmitting ? 'Formatting WhatsApp Inquiry...' : 'Submit Inquiry via WhatsApp'}</span>
                  </button>
                  <p className="text-[11px] text-[#6F7D6D] text-center mt-2.5">
                    Connects directly with Nithya Suresh & family • No automated bots • Instant real-human response.
                  </p>
                </div>

              </form>
            )}

          </div>

          {/* RIGHT: Frequently Asked Questions Accordion (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="space-y-1.5 mb-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#737F58]">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Help & Clarity</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#1A2519]">
                Frequently Asked Questions
              </h3>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className={`rounded-2xl border transition-all duration-200 ${
                      isOpen
                        ? 'bg-white border-[#737F58]/40 shadow-sm'
                        : 'bg-white/80 hover:bg-white border-[#789575]/20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="font-serif text-sm sm:text-base font-bold text-[#1A2519] leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#737F58] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4.5 pt-1 text-xs sm:text-sm text-[#465444] font-light leading-relaxed border-t border-[#789575]/10">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
