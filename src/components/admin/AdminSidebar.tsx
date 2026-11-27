'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Home,
  CalendarDays,
  Sparkles,
  Scissors,
  Image as ImageIcon,
  Star,
  MessageSquare,
  Settings,
  ExternalLink,
  LogOut
} from 'lucide-react';

export default function AdminSidebar() {
  const pathname = usePathname();

  const navSections = [
    {
      title: 'Overview',
      items: [
        { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
      ],
    },
    {
      title: 'Avani Home Stay',
      items: [
        { label: 'Rooms & Pricing', href: '/admin/homestay/rooms', icon: Home },
        { label: 'Homestay Bookings', href: '/admin/homestay/bookings', icon: CalendarDays },
      ],
    },
    {
      title: 'Avani Makeover',
      items: [
        { label: 'Salon Services (20)', href: '/admin/salon/services', icon: Scissors },
        { label: 'Salon Appointments', href: '/admin/salon/appointments', icon: Sparkles },
      ],
    },
    {
      title: 'Shared Content',
      items: [
        { label: 'Media Gallery', href: '/admin/gallery', icon: ImageIcon },
        { label: 'Reviews & Feedback', href: '/admin/reviews', icon: Star },
        { label: 'Contact Inquiries', href: '/admin/messages', icon: MessageSquare },
        { label: 'Settings', href: '/admin/settings', icon: Settings },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0 min-h-screen border-r border-slate-800">
      <div className="p-5">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 pb-6 border-b border-slate-800">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-orange-500 flex items-center justify-center text-white font-black text-sm shadow-md">
            AH
          </div>
          <div>
            <h1 className="font-bold text-white text-sm tracking-tight">Avani Admin</h1>
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Dual Business Console</span>
          </div>
        </div>

        {/* Navigation list */}
        <div className="mt-6 space-y-6">
          {navSections.map((sec, idx) => (
            <div key={idx}>
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2 px-3">
                {sec.title}
              </p>
              <div className="space-y-1">
                {sec.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Quick Links & Logout */}
      <div className="p-4 border-t border-slate-800 space-y-2 text-xs">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <span>View Homestay</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/avanimakeover"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <span>View Salon</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <Link
          href="/admin/login"
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </Link>
      </div>
    </aside>
  );
}
