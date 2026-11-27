import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const allowedBots = [
    '*',
    'GPTBot',
    'ClaudeBot',
    'PerplexityBot',
    'Google-Extended',
    'OAI-SearchBot',
    'Applebot-Extended',
    'cohere-ai',
  ];

  return {
    rules: allowedBots.map((agent) => ({
      userAgent: agent,
      allow: '/',
      disallow: ['/admin/', '/api/'],
    })),
    sitemap: 'https://avanihome.in/sitemap.xml',
    host: 'https://avanihome.in',
  };
}
