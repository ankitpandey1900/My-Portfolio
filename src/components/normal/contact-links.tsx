import Link from 'next/link';
import { ArrowUpRight, FileText, Mail, Send } from 'lucide-react';
import { CONTACT_INFO } from '@/components/sections/content/portfolio-content';

// lucide dropped brand icons, so these are the official simple-icons paths.
function Brand({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const GITHUB =
  'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12';
const LINKEDIN =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';
const X =
  'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z';

const ROWS = [
  { label: 'Send a message', sub: 'Use the contact form', href: '/profile/contact', icon: <Send className="size-[18px]" strokeWidth={1.5} /> },
  { label: 'Email', sub: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}`, icon: <Mail className="size-[18px]" strokeWidth={1.5} /> },
  { label: 'GitHub', sub: '@ankitpandey1900', href: 'https://github.com/ankitpandey1900', icon: <Brand d={GITHUB} /> },
  { label: 'LinkedIn', sub: 'Connect with me', href: CONTACT_INFO.linkedin, icon: <Brand d={LINKEDIN} /> },
  { label: 'X', sub: 'Follow along', href: CONTACT_INFO.twitter, icon: <Brand d={X} /> },
  { label: 'Resume', sub: 'View my resume', href: '/resume', icon: <FileText className="size-[18px]" strokeWidth={1.5} /> },
];

export function ContactLinks() {
  return (
    <ul className="grid sm:grid-cols-2 gap-3">
      {ROWS.map((r) => {
        const external = r.href.startsWith('http');
        const cls = 'group flex items-center gap-3 border border-nfg/10 rounded-xl p-3 hover:border-nfg/30 hover:bg-nfg/5 transition-colors';
        const body = (
          <>
            <span className="grid place-items-center size-10 shrink-0 rounded-lg border border-nfg/10 text-nfg/70 group-hover:text-nfg">{r.icon}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium">{r.label}</span>
              <span className="block text-xs text-nfg/50 truncate">{r.sub}</span>
            </span>
            <ArrowUpRight className="size-4 text-nfg/30 group-hover:text-nfg shrink-0" strokeWidth={1.5} />
          </>
        );
        return (
          <li key={r.label}>
            {r.href.startsWith('/') ? (
              <Link href={r.href} className={cls}>{body}</Link>
            ) : (
              <a href={r.href} className={cls} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{body}</a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
