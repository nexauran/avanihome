import { MetadataRoute } from 'next';
import { INITIAL_ROOMS } from '@/lib/data/homestayData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://avanihome.in';

  // Homestay routes
  const homestayRoutes = [
    '',
    '/about',
    '/rooms',
    '/amenities',
    '/gallery',
    '/reviews',
    '/contact',
    '/book',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // Room details routes
  const roomRoutes = INITIAL_ROOMS.map((room) => ({
    url: `${baseUrl}/rooms/${room.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Shared legal routes
  const legalRoutes = ['/privacy', '/terms'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.3,
  }));

  return [
    ...homestayRoutes,
    ...roomRoutes,
    ...legalRoutes,
  ];
}
