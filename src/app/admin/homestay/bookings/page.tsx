'use client';

import React, { useState } from 'react';
import { formatPriceINR } from '@/lib/utils';
import { Check, X, Clock, MessageSquare, Phone } from 'lucide-react';

export default function AdminHomestayBookingsPage() {
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'pending'>('all');
  const [bookings, setBookings] = useState([
    {
      id: 'BK-849201',
      guestName: 'Ramesh Kumar',
      guestPhone: '+91 98471 23456',
      roomName: 'Teak Heritage Suite',
      checkIn: '2026-11-28',
      checkOut: '2026-11-30',
      nights: 2,
      guests: 3,
      totalAmount: 7000,
      status: 'confirmed',
    },
    {
      id: 'BK-849202',
      guestName: 'Sneha & Arun Nair',
      guestPhone: '+91 97471 98765',
      roomName: 'Muzhakkunnu Hillside Deluxe',
      checkIn: '2026-12-01',
      checkOut: '2026-12-03',
      nights: 2,
      guests: 4,
      totalAmount: 5600,
      status: 'pending',
    },
    {
      id: 'BK-849203',
      guestName: 'Dr. Rahul Chandran',
      guestPhone: '+91 95624 11223',
      roomName: 'Serene Courtyard Villa Room',
      checkIn: '2026-12-05',
      checkOut: '2026-12-06',
      nights: 1,
      guests: 2,
      totalAmount: 2400,
      status: 'confirmed',
    },
  ]);

  const updateStatus = (id: string, newStatus: string) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Homestay Reservations</h1>
          <p className="text-xs text-gray-500 mt-1">Review, confirm, or release room reservations.</p>
        </div>

        <div className="flex items-center gap-2">
          {(['all', 'confirmed', 'pending'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                filter === st ? 'bg-slate-900 text-white' : 'bg-white text-gray-600 border border-gray-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 uppercase font-semibold border-b border-gray-200">
              <tr>
                <th className="p-4">Booking ID</th>
                <th className="p-4">Guest Details</th>
                <th className="p-4">Room & Dates</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50/50">
                  <td className="p-4 font-bold text-gray-900">#{b.id}</td>
                  <td className="p-4">
                    <p className="font-bold text-gray-900">{b.guestName}</p>
                    <a href={`tel:${b.guestPhone}`} className="text-gray-500 hover:text-emerald-700 flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3" /> {b.guestPhone}
                    </a>
                  </td>
                  <td className="p-4">
                    <p className="font-semibold text-gray-800">{b.roomName}</p>
                    <p className="text-gray-400 mt-0.5">{b.checkIn} to {b.checkOut} ({b.nights}n, {b.guests}p)</p>
                  </td>
                  <td className="p-4 font-black text-gray-900">{formatPriceINR(b.totalAmount)}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    {b.status === 'pending' && (
                      <button
                        onClick={() => updateStatus(b.id, 'confirmed')}
                        className="px-2.5 py-1 bg-emerald-600 text-white rounded-md font-bold hover:bg-emerald-700"
                      >
                        Confirm
                      </button>
                    )}
                    {b.status !== 'cancelled' && (
                      <button
                        onClick={() => updateStatus(b.id, 'cancelled')}
                        className="px-2.5 py-1 bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-md font-bold"
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
