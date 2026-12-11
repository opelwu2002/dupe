import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/', '/dashboard/', '/auth'],
      },
    ],
    sitemap: 'https://dupe-one.vercel.app/sitemap.xml',
  };
}
