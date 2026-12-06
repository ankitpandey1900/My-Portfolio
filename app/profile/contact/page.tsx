import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/normal/contact-form';
import { NormalShell } from '@/components/normal/normal-shell';

export const metadata: Metadata = { title: 'Contact' };

export default function ProfileContact() {
  return (
    <NormalShell>
      <div className="flex items-center justify-between">
        <Link href="/profile" className="text-xs font-mono uppercase tracking-wider text-nfg/50 hover:text-nfg">← Home</Link>
        <span className="text-xs border border-nfg/15 rounded-lg px-3 py-1.5 text-nfg/70">Available for freelance &amp; remote</span>
      </div>
      <div>
        <h1 className="font-serif text-4xl md:text-5xl">Let&apos;s Connect</h1>
        <p className="text-nfg/50 text-lg mt-2">Let&apos;s talk about your next project</p>
      </div>
      <ContactForm />
    </NormalShell>
  );
}
