import React from 'react';
import HomestayNavbar from '@/components/homestay/Navbar';
import HomestayFooter from '@/components/homestay/Footer';
import { HomestayJsonLd, WebSiteJsonLd, FAQPageJsonLd } from '@/components/seo/JsonLd';
import '@/styles/homestay.css';

export default function HomestayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="homestay-theme min-h-screen flex flex-col font-sans bg-[#FAFBF6]">
      {/* Search Engine & AI Structured Data */}
      <HomestayJsonLd />
      <WebSiteJsonLd />
      <FAQPageJsonLd />

      {/* Navigation */}
      <HomestayNavbar />
      
      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <HomestayFooter />
    </div>
  );
}
