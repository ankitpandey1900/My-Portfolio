import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ankit Pandey Portfolio',
    short_name: 'Ankit',
    description: 'Full-stack developer portfolio featuring Ankit Pandey’s projects and experience.',
    start_url: '/',
    display: 'standalone',
    background_color: '#030305',
    theme_color: '#ff6a00',
    icons: [
      {
        src: '/icon.png',
        sizes: '128x128',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
