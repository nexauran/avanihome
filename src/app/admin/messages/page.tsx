'use client';

import React, { useState } from 'react';
import { Mail, Phone, Calendar, CheckCircle2 } from 'lucide-react';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState([
    {
      id: 'msg-1',
      business: 'homestay',
      name: 'Ramesh Kumar',
      email: 'ramesh@example.com',
      phone: '+91 98471 23456',
      message: 'Looking for 3 rooms for family temple visit on Dec 12-14th. Do you provide traditional Kerala sadya?',
      date: '2026-11-26 10:30 AM',
      resolved: false,
    },
    {
      id: 'msg-2',
      business: 'salon',
      name: 'Suhara K.',
      email: 'suhara@example.com',
      phone: '+91 97471 66778',
      message: 'Can you travel to Iritty auditorium for bridesmaid makeup on Jan 5th?',
      date: '2026-11-25 04:15 PM',
      resolved: true,
    },
  ]);

  const toggleResolved = (id: string) => {
    setMessages(messages.map(m => m.id === id ? { ...m, resolved: !m.resolved } : m));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Contact & Stay Inquiries</h1>
        <p className="text-xs text-gray-500 mt-1">Web visitor messages and WhatsApp consultation leads.</p>
      </div>

      <div className="space-y-3">
        {messages.map((msg) => (
          <div key={msg.id} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  msg.business === 'homestay' ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-800'
                }`}>
                  {msg.business}
                </span>
                <span className="font-bold text-gray-900 text-sm">{msg.name}</span>
                <span className="text-gray-400 text-[11px]">{msg.date}</span>
              </div>
              <p className="text-gray-700 leading-relaxed pt-1">{msg.message}</p>
              <div className="flex items-center gap-4 text-gray-500 pt-1">
                <a href={`tel:${msg.phone}`} className="hover:text-slate-900 flex items-center gap-1">
                  <Phone className="w-3 h-3" /> {msg.phone}
                </a>
                {msg.email && (
                  <a href={`mailto:${msg.email}`} className="hover:text-slate-900 flex items-center gap-1">
                    <Mail className="w-3 h-3" /> {msg.email}
                  </a>
                )}
              </div>
            </div>

            <div className="shrink-0 flex items-center gap-2">
              <button
                onClick={() => toggleResolved(msg.id)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                  msg.resolved ? 'bg-gray-100 text-gray-600' : 'bg-emerald-600 text-white'
                }`}
              >
                {msg.resolved ? 'Mark Pending' : 'Mark Resolved'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
