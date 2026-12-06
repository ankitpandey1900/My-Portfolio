import Link from 'next/link';
import { Briefcase, ChevronDown, GraduationCap, Mail, Menu, X } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

const NAV = [
  { label: 'Home', href: '/profile' },
  { label: 'Projects', href: '/profile/projects' },
  { label: 'Experience', href: '/profile/experience' },
];

const MORE_NAV = [
  { label: 'Education', href: '/profile/education', icon: GraduationCap },
  { label: 'Services', href: '/freelance?from=profile', icon: Briefcase },
  { label: 'Contact', href: '/profile/contact', icon: Mail },
];

export function NormalShell({ children }: { children: React.ReactNode }) {
  return (
    <div id="normal-root" className="normal-root min-h-screen bg-nbg text-nfg font-sans">
      <header className="sticky top-0 z-40 border-b border-dashed border-nfg/10 bg-nbg/90 backdrop-blur">
        <nav aria-label="Profile navigation" className="mx-auto flex h-12 max-w-5xl items-center justify-between px-4">
          <Link href="/profile" className="font-serif text-2xl whitespace-nowrap">Ankit Pandey</Link>
          <ul className="hidden items-center gap-6 text-sm text-nfg/60 md:ml-auto md:mr-6 md:flex">
            {NAV.map((n) => (
              <li key={n.label}>
                <Link href={n.href} className="hover:text-nfg">{n.label}</Link>
              </li>
            ))}
            <li>
              <details className="group relative">
                <summary className="flex cursor-pointer list-none items-center gap-1 rounded-md px-2 py-1.5 transition-colors hover:bg-nfg/5 hover:text-nfg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-naccent">
                  More
                  <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <ul className="pointer-events-none absolute right-0 top-full z-50 mt-2 w-52 origin-top-right translate-y-1 scale-95 rounded-xl border border-nfg/10 bg-nbg/95 p-1.5 text-sm text-nfg/70 opacity-0 shadow-2xl ring-1 ring-black/5 backdrop-blur-xl transition duration-150 ease-out group-open:pointer-events-auto group-open:translate-y-0 group-open:scale-100 group-open:opacity-100">
                  {MORE_NAV.map(({ label, href, icon: Icon }) => (
                    <li key={label}>
                      <Link href={href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-nfg/5 hover:text-nfg focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-naccent">
                        <Icon className="size-4 text-nfg/45" aria-hidden="true" />
                        <span>{label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          </ul>
          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <details className="group relative md:hidden">
              <summary aria-label="Toggle navigation menu" className="grid size-9 cursor-pointer list-none place-items-center rounded-md text-nfg/60 transition-colors hover:bg-nfg/5 hover:text-nfg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-naccent">
                <Menu className="size-5 group-open:hidden" aria-hidden="true" />
                <X className="hidden size-5 group-open:block" aria-hidden="true" />
              </summary>
              <ul className="absolute right-0 top-full z-50 mt-2 w-56 max-w-[calc(100vw-2rem)] origin-top-right rounded-xl border border-nfg/10 bg-nbg/95 p-1.5 text-sm text-nfg/70 opacity-0 shadow-2xl ring-1 ring-black/5 backdrop-blur-xl transition duration-150 ease-out group-open:translate-y-0 group-open:scale-100 group-open:opacity-100">
                {NAV.map((n) => (
                  <li key={n.label}><Link href={n.href} className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-nfg/5 hover:text-nfg focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-naccent">{n.label}</Link></li>
                ))}
                <li className="my-1 border-t border-nfg/10" aria-hidden="true" />
                {MORE_NAV.map(({ label, href }) => (
                  <li key={label}><Link href={href} className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-nfg/5 hover:text-nfg focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-naccent">{label}</Link></li>
                ))}
              </ul>
            </details>
            <ThemeToggle />
          </div>
        </nav>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pb-8">{children}</main>
      <footer className="mx-auto flex w-full max-w-5xl flex-wrap justify-between gap-2 px-4 pb-10 text-sm text-nfg/40">
        <span>Designed &amp; developed by Ankit Pandey</span>
        <span>© {new Date().getFullYear()} All rights reserved.</span>
      </footer>
    </div>
  );
}
