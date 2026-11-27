import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service | Avani Home (Homestay & Salon)',
  description: 'Terms of Service for Avani Home Stay and Avani Makeover.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-gray-800">
      <Link href="/" className="text-xs font-bold text-emerald-700 hover:underline mb-6 inline-block">
        ← Back to Avani Home Stay
      </Link>
      <h1 className="text-3xl font-extrabold mb-4">Terms of Service</h1>
      <p className="text-xs text-gray-400 mb-8">Last updated: November 2026</p>

      <div className="space-y-6 text-sm leading-relaxed text-gray-700">
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-2">1. Booking & Reservations</h2>
          <p>
            Avani Home Stay provides accommodations in Muzhakkunnu, Kannur. Online requests are confirmed upon host verification. Guests agree to follow property guidelines regarding guest capacity, safety, and respect for the natural environment.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-2">2. Salon Appointments</h2>
          <p>
            Avani Makeover operates at P V Complex, Kakkayangad. We request clients to arrive promptly at their scheduled slot time. For major bridal bookings, an advance consultation is recommended.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-2">3. Cancellations & Modifications</h2>
          <p>
            We strive to provide fair and flexible hospitality. Cancellations made at least 24 hours prior to check-in or appointment time incur zero penalty fees.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-2">4. Contact Information</h2>
          <p>
            Official inquiries: <strong>aavanihomestay@gmail.com</strong> | Primary phone: <strong>+91 9747410555</strong>
          </p>
        </section>
      </div>
    </div>
  );
}
