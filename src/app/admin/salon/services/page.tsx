'use client';

import React, { useState } from 'react';
import { SALON_SERVICES } from '@/lib/data/salonData';
import { SalonService } from '@/lib/types';
import { formatPriceINR } from '@/lib/utils';
import { Plus, Edit2, Clock, Search } from 'lucide-react';

export default function AdminSalonServicesPage() {
  const [services, setServices] = useState<SalonService[]>(SALON_SERVICES);
  const [search, setSearch] = useState('');

  const togglePublish = (id: string) => {
    setServices(services.map(s => s.id === id ? { ...s, published: !s.published } : s));
  };

  const filtered = services.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Salon Services Catalog ({services.length})</h1>
          <p className="text-xs text-gray-500 mt-1">Manage all 20 service offerings, prices, and durations.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-2 bg-white rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
          <button
            onClick={() => alert('New Service modal ready')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" /> Add Service
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 text-gray-500 uppercase font-semibold border-b border-gray-200">
              <tr>
                <th className="p-4">#</th>
                <th className="p-4">Service Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Starting Price</th>
                <th className="p-4">Duration</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((s, idx) => (
                <tr key={s.id} className="hover:bg-gray-50/50">
                  <td className="p-4 text-gray-400 font-medium">{idx + 1}</td>
                  <td className="p-4">
                    <p className="font-bold text-gray-900">{s.name}</p>
                    <p className="text-[11px] text-gray-400 line-clamp-1">{s.description}</p>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded-full bg-orange-50 text-salon-orange font-bold text-[10px]">
                      {s.category}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-gray-900">{formatPriceINR(s.startingPrice)}</td>
                  <td className="p-4 text-gray-600 font-medium">{s.durationMinutes} mins</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      s.published ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-700'
                    }`}>
                      {s.published ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => togglePublish(s.id)}
                      className="text-xs font-semibold text-gray-600 hover:text-gray-900"
                    >
                      {s.published ? 'Hide' : 'Show'}
                    </button>
                    <button
                      onClick={() => alert(`Editing service: ${s.name}`)}
                      className="text-xs font-bold text-orange-600 hover:underline"
                    >
                      Edit
                    </button>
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
