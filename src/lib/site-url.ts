const fallbackUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'https://ankitpandey19.vercel.app';

export const SITE_URL = (process.env.NEXT_PUBLIC_APP_URL || fallbackUrl).replace(/\/+$/, '');
