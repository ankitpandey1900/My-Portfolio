import type { Metadata } from 'next';
import { Instrument_Serif, Inter, JetBrains_Mono, Plus_Jakarta_Sans, Syne } from 'next/font/google';
import './globals.css';
import { ServiceWorkerRegister } from '@/components/pwa/service-worker-register';
import { ChatbotLazy } from '@/components/ui/chatbot-lazy';
import { CustomCursor } from '@/components/ui/custom-cursor';
import { SplashLoader } from '@/components/ui/splash-loader';
import { SITE_URL } from '@/lib/site-url';
import { cn } from '@/lib/utils';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  weight: '400',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Ankit Pandey | Full Stack Developer',
    template: '%s | Ankit Pandey',
  },
  description:
    'Software engineering student and full-stack developer building product systems, immersive web interfaces, and AI-assisted workflows.',
  openGraph: {
    title: 'Ankit Pandey — Portfolio',
    description:
      'Building modern web products with thoughtful engineering, clean design, and immersive experiences.',
    url: '/',
    siteName: 'Ankit Pandey Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ankit Pandey — Portfolio',
    description:
      'Building modern web products with thoughtful engineering, clean design, and immersive experiences.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        'h-full antialiased font-sans',
        jakarta.variable,
        inter.variable,
        instrumentSerif.variable,
        syne.variable,
        jetbrainsMono.variable
      )}
    >
      <body className="min-h-full flex flex-col bg-space-black text-foreground selection:bg-gold-soft/25 selection:text-white">
        <ServiceWorkerRegister />
        <CustomCursor />
        <SplashLoader />
        {children}
        <ChatbotLazy />
      </body>
    </html>
  );
}
