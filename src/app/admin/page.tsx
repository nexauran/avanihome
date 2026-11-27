import React from 'react';
import Link from 'next/link';
import {
  CalendarDays,
  Sparkles,
  Home,
  Scissors,
  TrendingUp,
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { formatPriceINR } from '@/lib/utils';

export default function AdminDashboardPage() {
  const metrics = [
    {
      title: 'Homestay Bookings',
      value: '14',
      change: '+3 this week',
      icon: Home,
      color: 'bg-emerald-500',
      href: '/admin/homestay/bookings',
    },
    {
      title: 'Salon Appointments',
      value: '38',
      change: '+9 this week',
      icon: Sparkles,
      color: 'bg-orange-500',
      href: '/admin/salon/appointments',
    },
    {
      title: 'Active Rooms',
      value: '3 Suites',
      change: '100% Operational',
      icon: CalendarDays,
      color: 'bg-blue-500',
      href: '/admin/homestay/rooms',
    },
    {
      title: 'Salon Services',
      value: '20 Services',
      change: 'All Active',
      icon: Scissors,
      color: 'bg-purple-500',
      href: '/admin/salon/services',
    },
  ];

  const recentBookings = [
    {
      id: 'BK-849201',
      guest: 'Ramesh Kumar',
      room: 'Teak Heritage Suite',
      dates: '28 Nov – 30 Nov',
      amount: 7000,
      status: 'Confirmed',
    },
    {
      id: 'BK-849202',
      guest: 'Sneha & Arun Nair',
      room: 'Muzhakkunnu Hillside Deluxe',
      dates: '01 Dec – 03 Dec',
      amount: 5600,
      status: 'Pending Review',
    },
    {
      id: 'BK-849203',
      guest: 'Dr. Rahul Chandran',
      room: 'Serene Courtyard Villa Room',
      dates: '05 Dec – 06 Dec',
      amount: 2400,
      status: 'Confirmed',
    },
  ];

  const recentAppointments = [
    {
      id: 'MK-102941',
      client: 'Ananya Varma',
      service: 'Nanoplastia + Hair Cuts',
      date: 'Today, 02:00 PM',
      amount: 6350,
      status: 'Confirmed',
    },
    {
      id: 'MK-102942',
      client: 'Kavitha R.',
      service: 'Muhurtham Bridal Package',
      date: 'Tomorrow, 09:30 AM',
      amount: 8500,
      status: 'Confirmed',
    },
    {
      id: 'MK-102943',
      client: 'Reshma S.',
      service: 'Facial + Pedicure',
      date: 'Tomorrow, 03:00 PM',
      amount: 2000,
      status: 'Pending',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Executive Operations Overview
        </h1>
        <p className="text-gray-500 text-xs sm:text-sm mt-1">
          Real-time metrics across Avani Home Stay (Muzhakkunnu) and Avani Makeover (Kakkayangad).
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <Link
              key={idx}
              href={m.href}
              className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs hover:shadow-md transition-all flex items-center justify-between group"
            >
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  {m.title}
                </p>
                <p className="text-2xl font-black text-gray-900 mt-1">{m.value}</p>
                <span className="text-[11px] font-semibold text-emerald-600 mt-1 block">
                  {m.change}
                </span>
              </div>
              <div
                className={`w-12 h-12 rounded-xl ${m.color} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}
              >
                <Icon className="w-6 h-6" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Two Queues: Recent Homestay Bookings & Recent Salon Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Homestay Reservations Queue */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Home className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-base text-gray-900">
                Recent Homestay Bookings
              </h3>
            </div>
            <Link
              href="/admin/homestay/bookings"
              className="text-xs font-bold text-emerald-700 hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {recentBookings.map((b) => (
              <div
                key={b.id}
                className="p-3.5 rounded-xl border border-gray-100 hover:border-emerald-200 bg-gray-50/50 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">{b.guest}</span>
                    <span className="text-[10px] text-gray-400">#{b.id}</span>
                  </div>
                  <p className="text-gray-500 mt-0.5">{b.room} • {b.dates}</p>
                </div>
                <div className="text-right">
                  <span className="font-black text-gray-900 block">
                    {formatPriceINR(b.amount)}
                  </span>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mt-1 ${
                      b.status === 'Confirmed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Salon Appointments Queue */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-500" />
              <h3 className="font-bold text-base text-gray-900">
                Recent Salon Appointments
              </h3>
            </div>
            <Link
              href="/admin/salon/appointments"
              className="text-xs font-bold text-orange-600 hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {recentAppointments.map((a) => (
              <div
                key={a.id}
                className="p-3.5 rounded-xl border border-gray-100 hover:border-orange-200 bg-gray-50/50 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">{a.client}</span>
                    <span className="text-[10px] text-gray-400">#{a.id}</span>
                  </div>
                  <p className="text-gray-500 mt-0.5">{a.service} • {a.date}</p>
                </div>
                <div className="text-right">
                  <span className="font-black text-gray-900 block">
                    {formatPriceINR(a.amount)}
                  </span>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mt-1 ${
                      a.status === 'Confirmed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {a.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
