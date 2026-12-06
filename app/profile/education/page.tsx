import type { Metadata } from 'next';
import { EDUCATION } from '@/components/sections/content/portfolio-content';
import { NormalShell } from '@/components/normal/normal-shell';
import { Section } from '@/components/normal/normal-portfolio';

export const metadata: Metadata = { title: 'Education' };

export default function ProfileEducation() {
  return (
    <NormalShell>
      <Section title="Education">
        <ul className="space-y-6">
          {EDUCATION.map((entry) => (
            <li key={entry.degree}>
              <p className="text-xs text-nfg/40">{entry.period}</p>
              <h3 className="font-serif text-xl">{entry.degree}</h3>
              <p className="text-sm text-nfg/60">{entry.institution}</p>
              <p className="mt-2 text-sm text-nfg/50">{entry.detail}</p>
            </li>
          ))}
        </ul>
      </Section>
    </NormalShell>
  );
}
