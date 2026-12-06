import type { Metadata } from 'next';
import { EDUCATION, GITHUB_STATS, HACKATHONS } from '@/components/sections/content/portfolio-content';
import { ExperienceList, Section } from '@/components/normal/normal-portfolio';
import { NormalShell } from '@/components/normal/normal-shell';

export const metadata: Metadata = { title: 'Experience' };

export default function NormalExperience() {
  return (
    <NormalShell>
      <Section title="Experience">
        <ExperienceList />
      </Section>
      <Section title="Open Source">
        <ul className="space-y-2 text-sm">
          {HACKATHONS.map((h) => (
            <li key={h.name}><b>{h.name}.</b> <span className="text-nfg/60">{h.result} · {h.project}</span></li>
          ))}
        </ul>
        <a href={GITHUB_STATS.url} target="_blank" rel="noreferrer" className="inline-block mt-3 text-sm underline">All repositories on GitHub →</a>
      </Section>
      <Section title="Education">
        <ul className="space-y-4">
          {EDUCATION.map((e) => (
            <li key={e.degree}>
              <p className="text-xs text-nfg/40">{e.period}</p>
              <h3 className="font-serif text-xl">{e.degree}</h3>
              <p className="text-nfg/60 text-sm">{e.institution}</p>
            </li>
          ))}
        </ul>
      </Section>
    </NormalShell>
  );
}
