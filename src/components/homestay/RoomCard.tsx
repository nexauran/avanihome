import React from 'react';
import Link from 'next/link';
import { Users, Bed, Bath, ArrowRight } from 'lucide-react';
import { Room } from '@/lib/types';
import { formatPriceINR } from '@/lib/utils';

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <div className="homestay-card overflow-hidden flex flex-col group">
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
        <img
          src={room.featuredImage}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-[#1c3d2e]/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
          {formatPriceINR(room.pricePerNight)} <span className="text-[10px] font-normal opacity-80">/ night</span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="font-serif text-xl font-bold text-[#1c3d2e] group-hover:text-[#d4a373] transition-colors">
            {room.name}
          </h3>
          <p className="text-xs text-[#6b7264] line-clamp-2 leading-relaxed">
            {room.shortDescription}
          </p>

          <div className="pt-2 flex items-center space-x-4 text-xs text-[#222621]">
            <div className="flex items-center space-x-1">
              <Users className="w-3.5 h-3.5 text-[#1c3d2e]" />
              <span>Up to {room.maxGuests} Guests</span>
            </div>
            <div className="flex items-center space-x-1">
              <Bed className="w-3.5 h-3.5 text-[#1c3d2e]" />
              <span>{room.beds}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Bath className="w-3.5 h-3.5 text-[#1c3d2e]" />
              <span>{room.bathrooms} Bath</span>
            </div>
          </div>

          <div className="pt-3 flex flex-wrap gap-1.5">
            {room.amenities.slice(0, 4).map((amenity) => (
              <span
                key={amenity}
                className="text-[10px] bg-[#f6f3eb] text-[#1c3d2e] px-2 py-0.5 rounded border border-[#e6e1d5]"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[#e6e1d5] flex items-center justify-between">
          <Link
            href={`/rooms/${room.slug}`}
            className="text-xs font-semibold text-[#1c3d2e] hover:text-[#d4a373] transition-colors flex items-center space-x-1"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href={`/book?roomId=${room.id}`}
            className="px-4 py-2 rounded-lg bg-[#1c3d2e] hover:bg-[#12271d] text-white text-xs font-semibold uppercase tracking-wider transition-all"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}
