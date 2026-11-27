'use client';

import React, { useState } from 'react';
import { Star, CheckCircle, Trash2 } from 'lucide-react';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState([
    {
      id: 'rev-h1',
      business: 'homestay',
      author: 'Dr. Rahul Chandran',
      rating: 5,
      content: 'The hospitality at Avani Home Stay was exceptional. Waking up to misty breezes...',
      published: true,
    },
    {
      id: 'rev-s1',
      business: 'salon',
      author: 'Aishwarya M.',
      rating: 5,
      content: 'Booked Avani Makeover for my wedding muhurtham. The kasavu saree pleating was crisp...',
      published: true,
    },
  ]);

  const togglePublish = (id: string) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, published: !r.published } : r));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Guest & Client Testimonials</h1>
        <p className="text-xs text-gray-500 mt-1">Moderate and approve authentic customer reviews.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  rev.business === 'homestay' ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-800'
                }`}>
                  {rev.business}
                </span>
                <div className="flex text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-gray-700 italic mb-4 leading-relaxed">&ldquo;{rev.content}&rdquo;</p>
              <p className="font-bold text-xs text-gray-900">{rev.author}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
              <span className={`text-[11px] font-semibold ${rev.published ? 'text-emerald-600' : 'text-gray-400'}`}>
                {rev.published ? 'Live on Website' : 'Pending Approval'}
              </span>
              <button
                onClick={() => togglePublish(rev.id)}
                className="font-bold text-slate-800 hover:underline"
              >
                {rev.published ? 'Unpublish' : 'Approve'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
