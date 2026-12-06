import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Orbit, UserRound } from 'lucide-react';
import { ThemeToggle } from '@/components/normal/theme-toggle';

const THEMES = [
  {
    href: '/solar-system',
    title: 'Space',
    desc: 'An immersive 3D solar system. Planets are my sections.',
    icon: Orbit,
  },
  {
    href: '/profile',
    title: 'Profile',
    desc: 'A clean, simple page with everything laid out to read.',
    icon: UserRound,
  },
] as const;

export default function ChooseTheme() {
  return (
    <div id="normal-root" className="normal-root flex min-h-screen flex-col bg-nbg text-nfg font-sans">
      <header className="sticky top-0 z-40 border-b border-dashed border-nfg/10 bg-nbg/90 backdrop-blur">
        <nav aria-label="Main navigation" className="mx-auto flex h-12 max-w-5xl items-center justify-between px-4">
          <Link href="/" className="whitespace-nowrap font-serif text-2xl">
            Ankit Pandey
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden text-sm text-nfg/50 sm:block">Choose an experience</span>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-8 px-4 py-12 md:gap-10">
        <div className="text-center">
          <Image
            src="/assets/profile-avatar.webp"
            alt="Ankit Pandey"
            width={64}
            height={64}
            className="mx-auto mb-3 size-16 rounded-full object-cover"
          />
          <h1 className="font-serif text-4xl md:text-5xl">How do you want to explore?</h1>
        </div>

        <div className="grid w-full max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {THEMES.map(({ href, title, desc, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex min-h-52 flex-col border border-dashed border-nfg/15 p-6 transition-colors hover:bg-nfg/[0.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-naccent sm:p-8"
            >
              <div className="flex items-center justify-between text-nfg/45">
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
              <div className="mt-7">
                <h2 className="font-serif text-3xl">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-nfg/60">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-5xl flex-wrap justify-between gap-2 px-4 pb-8 text-sm text-nfg/40">
        <span>Designed &amp; developed by Ankit Pandey</span>
        <span>© {new Date().getFullYear()} All rights reserved.</span>
      </footer>
    </div>
  );
}
