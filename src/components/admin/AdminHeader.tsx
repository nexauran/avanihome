'use client';

import React from 'react';
import Link from 'next/link';
import { Bell, ShieldCheck, User } from 'lucide-react';

export default function AdminHeader() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      <div>
        <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
          Owner Portal
        </span>
        <h2 className="text-sm font-bold text-gray-800">
          Avani Management Hub
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Owner Authenticated</span>
        </div>

        <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shadow-sm">
          A
        </div>
      </div>
    </header>
  );
}
