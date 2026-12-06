import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Standalone output enables Docker-based container hosting (as planned in 19_Deployment.md)
  output: 'standalone',

  // Enable production asset optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },

  // Configure high-performance web asset handling
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'ipwala.vercel.app',
      },
    ],
  },

  // Security Headers to protect the app in production environments
  async headers() {
    return [
      {
        // Textures and logos never change in place; let browsers and CDNs keep them for a year.
        source: '/:dir(textures|assets)/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
