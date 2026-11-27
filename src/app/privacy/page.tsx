import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Avani Home (Homestay & Salon)',
  description: 'Privacy Policy for Avani Home Stay and Avani Makeover.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20 text-gray-800">
      <Link href="/" className="text-xs font-bold text-emerald-700 hover:underline mb-6 inline-block">
        ← Back to Avani Home Stay
      </Link>
      <h1 className="text-3xl font-extrabold mb-4">Privacy Policy</h1>
      <p className="text-xs text-gray-400 mb-8">Last updated: November 2026</p>

      <div className="space-y-6 text-sm leading-relaxed text-gray-700">
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-2">1. Overview</h2>
          <p>
            Avani Home operates two distinctive business units under the domain <strong>avanihome.in</strong>:
            <strong>Avani Home Stay</strong> (located in Muzhakkunnu, Kannur) and <strong>Avani Makeover</strong> (located in Kakkayangad, Kannur).
            We are committed to protecting your privacy and ensuring your personal data is handled responsibly.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-2">2. Information We Collect</h2>
          <p>When booking rooms or salon appointments, we collect:</p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Contact details: Name, phone number (WhatsApp), and email address.</li>
            <li>Reservation details: Dates of stay, number of guests, or chosen salon services.</li>
            <li>Inquiry messages and feedback submitted via our online forms.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-2">3. How We Use Your Data</h2>
          <p>
            Your information is used solely to coordinate your room booking, schedule your salon appointment, provide check-in directions, and respond to your direct queries. We never sell, rent, or trade guest data to third-party advertisers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-2">4. Direct Contact & WhatsApp</h2>
          <p>
            For customer convenience, reservations provide a 1-click option to connect with our host via WhatsApp. Any conversation conducted through WhatsApp is subject to Meta's privacy policy.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-2">5. Contact Us</h2>
          <p>
            For privacy inquiries, contact us at <strong>aavanihomestay@gmail.com</strong> or via phone at <strong>+91 9747410555</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
