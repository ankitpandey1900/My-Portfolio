import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';

const NAV = [
  { label: 'Home', href: '/profile' },
  { label: 'Projects', href: '/profile/projects' },
  { label: 'Experience', href: '/profile/experience' },
  { label: 'Contact', href: '/profile/contact' },
];

export function NormalShell({ children }: { children: React.ReactNode }) {
  return (
    <div id="normal-root" className="normal-root min-h-screen bg-nbg text-nfg font-sans">
      <header className="sticky top-0 z-40 bg-nbg/90 backdrop-blur border-b border-nfg/10">
        <nav className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/profile" className="font-serif text-lg sm:text-xl whitespace-nowrap">Ankit Pandey</Link>
          <ul className="flex gap-4 md:gap-6 text-sm text-nfg/60">
            {NAV.map((n) => (
              <li key={n.label}>
                <Link href={n.href} className="hover:text-nfg">{n.label}</Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <Link href="/solar-system" className="hidden sm:block text-sm text-nfg/60 hover:text-nfg">Space →</Link>
            <ThemeToggle />
          </div>
        </nav>
      </header>
      <main className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6">{children}</main>
      <footer className="max-w-3xl mx-auto px-4 pb-10 text-sm text-nfg/40 flex flex-wrap justify-between gap-2">
        <span>Designed &amp; developed by Ankit Pandey</span>
        <span>© {new Date().getFullYear()} All rights reserved.</span>
      </footer>
    </div>
  );
}
