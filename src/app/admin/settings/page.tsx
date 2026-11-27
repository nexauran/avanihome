'use client';

import React, { useState } from 'react';
import { HOMESTAY_CONFIG } from '@/lib/config/homestay';
import { SALON_CONFIG } from '@/lib/config/salon';
import { Save, ShieldCheck } from 'lucide-react';

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Business & Owner Settings</h1>
        <p className="text-xs text-gray-500 mt-1">Configure shared phone numbers, notification emails, and locations.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-gray-900 border-b border-gray-100 pb-2">
            Shared Direct Contact Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-gray-700 uppercase tracking-wider mb-1">Primary Phone</label>
              <input
                type="text"
                defaultValue={HOMESTAY_CONFIG.contact.primaryPhone}
                className="w-full px-3 py-2 rounded-xl border border-gray-200"
              />
            </div>
            <div>
              <label className="block font-bold text-gray-700 uppercase tracking-wider mb-1">Secondary Phone</label>
              <input
                type="text"
                defaultValue={HOMESTAY_CONFIG.contact.secondaryPhone}
                className="w-full px-3 py-2 rounded-xl border border-gray-200"
              />
            </div>
            <div>
              <label className="block font-bold text-gray-700 uppercase tracking-wider mb-1">Official Owner Email</label>
              <input
                type="email"
                defaultValue={HOMESTAY_CONFIG.contact.email}
                className="w-full px-3 py-2 rounded-xl border border-gray-200"
              />
            </div>
            <div>
              <label className="block font-bold text-gray-700 uppercase tracking-wider mb-1">WhatsApp Notification Number</label>
              <input
                type="text"
                defaultValue={HOMESTAY_CONFIG.contact.whatsappNumber}
                className="w-full px-3 py-2 rounded-xl border border-gray-200"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-4">
          <h3 className="font-bold text-sm text-gray-900 border-b border-gray-100 pb-2">
            Physical Addresses
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-gray-700 uppercase tracking-wider mb-1">Avani Home Stay Address (Muzhakkunnu)</label>
              <input
                type="text"
                defaultValue={`${HOMESTAY_CONFIG.location.addressLine1}, ${HOMESTAY_CONFIG.location.addressLine2}, Kerala 670673`}
                className="w-full px-3 py-2 rounded-xl border border-gray-200"
              />
            </div>
            <div>
              <label className="block font-bold text-gray-700 uppercase tracking-wider mb-1">Avani Makeover Address (Kakkayangad)</label>
              <input
                type="text"
                defaultValue={`${SALON_CONFIG.location.building}, ${SALON_CONFIG.location.landmark}, Kakkayangad, Kerala 670673`}
                className="w-full px-3 py-2 rounded-xl border border-gray-200"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-2"
        >
          <Save className="w-4 h-4" /> Save Settings
        </button>

        {saved && (
          <p className="text-xs font-bold text-emerald-600 flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" /> Settings updated successfully!
          </p>
        )}
      </form>
    </div>
  );
}
