'use client';

import React, { useState } from 'react';
import { formatPriceINR } from '@/lib/utils';
import { Phone, Check, X, Clock } from 'lucide-react';

export default function AdminSalonAppointmentsPage() {
  const [appointments, setAppointments] = useState([
    {
      id: 'MK-102941',
      clientName: 'Ananya Varma',
      clientPhone: '+91 94471 22334',
      date: '2026-11-26',
      slot: '02:00 PM',
      services: ['Nanoplastia', 'Hair Cuts'],
      amount: 6350,
      status: 'confirmed',
    },
    {
      id: 'MK-102942',
      clientName: 'Kavitha R.',
      clientPhone: '+91 98475 55667',
      date: '2026-11-27',
      slot: '09:30 AM',
      services: ['Classic Muhurtham Package'],
      amount: 8500,
      status: 'confirmed',
    },
    {
      id: 'MK-102943',
      clientName: 'Reshma S.',
      clientPhone: '+91 97471 11223',
      date: '2026-11-27',
      slot: '03:00 PM',
      services: ['Facial', 'Pedicure'],
      amount: 2000,
      status: 'pending',
    },
  ]);

  const updateStatus = (id: string, newStatus: string) => {
    setAppointments(appointments.map(a => a.id === id ? { ...a, status: newStatus } : a));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Salon Appointments & Bookings</h1>
          <p className="text-xs text-gray-500 mt-1">Review scheduled slots and guest services at Kakkayangad.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 uppercase font-semibold border-b border-gray-200">
              <tr>
                <th className="p-4">Appt ID</th>
                <th className="p-4">Client</th>
                <th className="p-4">Date & Slot</th>
                <th className="p-4">Services Selected</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {appointments.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50/50">
                  <td className="p-4 font-bold text-gray-900">#{a.id}</td>
                  <td className="p-4">
                    <p className="font-bold text-gray-900">{a.clientName}</p>
                    <a href={`tel:${a.clientPhone}`} className="text-gray-500 hover:text-orange-600 flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3" /> {a.clientPhone}
                    </a>
                  </td>
                  <td className="p-4 font-semibold text-gray-800">
                    <p>{a.date}</p>
                    <p className="text-gray-400 mt-0.5">{a.slot}</p>
                  </td>
                  <td className="p-4 text-gray-700">
                    {a.services.join(' • ')}
                  </td>
                  <td className="p-4 font-black text-gray-900">{formatPriceINR(a.amount)}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      a.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    {a.status === 'pending' && (
                      <button
                        onClick={() => updateStatus(a.id, 'confirmed')}
                        className="px-2.5 py-1 bg-emerald-600 text-white rounded-md font-bold hover:bg-emerald-700"
                      >
                        Confirm
                      </button>
                    )}
                    {a.status !== 'cancelled' && (
                      <button
                        onClick={() => updateStatus(a.id, 'cancelled')}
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
