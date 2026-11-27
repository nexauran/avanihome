'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { HOMESTAY_GALLERY } from '@/lib/data/homestayData';
import { X, ZoomIn } from 'lucide-react';

const CATEGORIES = ['All', 'Property & Nature', 'Common Hall', 'Activities', 'Rooms'];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const images = [
    ...HOMESTAY_GALLERY,
    {
      id: 'gal-h4',
      business: 'homestay',
      category: 'Rooms',
      title: 'Teak Heritage Suite Bedroom',
      url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
      published: true,
    },
    {
      id: 'gal-h5',
      business: 'homestay',
      category: 'Rooms',
      title: 'Muzhakkunnu Hillside Deluxe View',
      url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
      published: true,
    },
    {
      id: 'gal-h6',
      business: 'homestay',
      category: 'Property & Nature',
      title: 'Morning Mist over Kannur Greenery',
      url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
      published: true,
    },
  ];

  const filteredImages = selectedCategory === 'All'
    ? images
    : images.filter((img) => img.category === selectedCategory);

  return (
    <div className="pt-24 pb-20 bg-homestay-cream">
      {/* Header */}
      <section className="bg-homestay-forest text-homestay-cream py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-homestay-accent text-sm font-semibold tracking-widest uppercase mb-3 block">
            Visual Walkthrough
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4">
            Avani Home Stay Photo Gallery
          </h1>
          <p className="text-homestay-cream/80 max-w-xl mx-auto leading-relaxed">
            Take a glimpse into the tranquil surroundings, architectural spaces, and warm hospitality waiting for you at Muzhakkunnu.
          </p>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="max-w-6xl mx-auto px-4 pt-12 pb-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-homestay-forest text-homestay-cream shadow-sm'
                  : 'bg-white text-homestay-forest border border-homestay-forest/20 hover:border-homestay-forest/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Image Grid */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img) => (
            <div
              key={img.id}
              onClick={() => setActiveImage(img.url)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer bg-black/5 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <img
                src={img.url}
                alt={img.title || 'Avani Home Stay'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="text-homestay-accent text-xs font-semibold uppercase tracking-wider">
                  {img.category}
                </span>
                <p className="text-white font-serif text-lg font-medium flex items-center justify-between">
                  <span>{img.title}</span>
                  <ZoomIn className="w-5 h-5 text-homestay-cream ml-2" />
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveImage(null)}
        >
          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-6 right-6 text-white hover:text-homestay-accent p-2 rounded-full bg-white/10 transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-7 h-7" />
          </button>
          <img
            src={activeImage}
            alt="Enlarged view"
            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
