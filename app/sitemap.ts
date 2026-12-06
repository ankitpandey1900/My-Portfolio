import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
  const paths = [
    '',
    '/profile',
    '/profile/projects',
    '/profile/experience',
    '/profile/contact',
    '/solar-system',
    '/resume',
    '/freelance',
    ...projects.map((p) => `/projects/${p.slug}`),
  ];

  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));
}
