'use client';

import React, { useState } from 'react';
import { HOMESTAY_GALLERY } from '@/lib/data/homestayData';
import { SALON_GALLERY } from '@/lib/data/salonData';
import { Plus, Trash2, Filter } from 'lucide-react';

export default function AdminGalleryPage() {
  const [businessFilter, setBusinessFilter] = useState<'all' | 'homestay' | 'salon'>('all');

  const allImages = [
    ...HOMESTAY_GALLERY.map(img => ({ ...img, business: 'homestay' })),
    ...SALON_GALLERY.map(img => ({ ...img, business: 'salon' })),
  ];

  const filtered = businessFilter === 'all'
    ? allImages
    : allImages.filter(img => img.business === businessFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Media & Photography Gallery</h1>
          <p className="text-xs text-gray-500 mt-1">Upload and categorize images for Homestay and Salon.</p>
        </div>

        <div className="flex items-center gap-2">
          {(['all', 'homestay', 'salon'] as const).map((b) => (
            <button
              key={b}
              onClick={() => setBusinessFilter(b)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                businessFilter === b ? 'bg-slate-900 text-white' : 'bg-white text-gray-600 border border-gray-200'
              }`}
            >
              {b}
            </button>
          ))}
          <button
            onClick={() => alert('Supabase Storage avani-media upload modal ready')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold ml-2"
          >
            <Plus className="w-3.5 h-3.5" /> Upload Image
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((img) => (
          <div key={img.id} className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
            <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-between text-white text-xs">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold self-start uppercase ${
                img.business === 'homestay' ? 'bg-emerald-600' : 'bg-orange-500'
              }`}>
                {img.business}
              </span>
              <p className="font-semibold line-clamp-1">{img.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
