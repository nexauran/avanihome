export type BusinessType = 'homestay' | 'salon';

export interface Room {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  pricePerNight: number;
  maxGuests: number;
  beds: string;
  bathrooms: number;
  amenities: string[];
  images: string[];
  featuredImage: string;
  published: boolean;
  orderIndex: number;
}

export interface SalonService {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: 'Hair' | 'Skin & Facial' | 'Hands & Feet' | 'Makeup & Draping' | 'Treatments';
  startingPrice: number;
  durationMinutes: number;
  image: string;
  featured: boolean;
  published: boolean;
  orderIndex: number;
}

export interface Booking {
  id: string;
  roomId: string;
  roomName: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  numberOfGuests: number;
  totalAmount: number;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Appointment {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  appointmentDate: string;
  timeSlot: string;
  serviceIds: string[];
  serviceNames: string[];
  totalEstimatedPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  business: BusinessType;
  authorName: string;
  authorLocation?: string;
  rating: number;
  content: string;
  date: string;
  published: boolean;
}

export interface GalleryImage {
  id: string;
  business: BusinessType;
  category: string;
  url: string;
  title: string;
  caption?: string;
  published: boolean;
}

export interface ContactMessage {
  id: string;
  business: BusinessType;
  name: string;
  email: string;
  phone: string;
  subject?: string;
  message: string;
  createdAt: string;
  read: boolean;
}
