'use client';

import React, { useState } from 'react';
import { INITIAL_ROOMS } from '@/lib/data/homestayData';
import { Room } from '@/lib/types';
import { formatPriceINR } from '@/lib/utils';
import { Plus, Edit2, CheckCircle2, Eye, Bed, Users } from 'lucide-react';

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);

  const togglePublish = (id: string) => {
    setRooms(rooms.map(r => r.id === id ? { ...r, published: !r.published } : r));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Homestay Rooms & Suites</h1>
          <p className="text-xs text-gray-500 mt-1">Manage guest rooms, inventory pricing, and capacity.</p>
        </div>
        <button
          onClick={() => alert('New Room creation modal or Supabase insert ready')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" /> Add New Room
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div key={room.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs flex flex-col justify-between">
            <div>
              <div className="relative aspect-[16/10] bg-gray-100">
                <img src={room.featuredImage} alt={room.name} className="w-full h-full object-cover" />
                <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold ${room.published ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-700'}`}>
                  {room.published ? 'Published' : 'Draft'}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-base text-gray-900">{room.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{room.shortDescription}</p>
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-gray-600">
                    <Users className="w-3.5 h-3.5" /> Max {room.maxGuests} Guests
                  </div>
                  <span className="font-black text-emerald-800 text-sm">
                    {formatPriceINR(room.pricePerNight)} / nt
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs">
              <button
                onClick={() => togglePublish(room.id)}
                className={`font-semibold ${room.published ? 'text-amber-600 hover:underline' : 'text-emerald-600 hover:underline'}`}
              >
                {room.published ? 'Unpublish' : 'Publish'}
              </button>
              <button
                onClick={() => alert(`Editing room: ${room.name}`)}
                className="inline-flex items-center gap-1 font-semibold text-gray-700 hover:text-gray-900"
              >
                <Edit2 className="w-3.5 h-3.5" /> Edit
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
