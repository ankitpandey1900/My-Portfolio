import type { Metadata } from 'next';
import { ExperienceList, Section } from '@/components/normal/normal-portfolio';
import { NormalShell } from '@/components/normal/normal-shell';

export const metadata: Metadata = { title: 'Experience' };

export default function NormalExperience() {
  return (
    <NormalShell>
      <Section title="Experience">
        <ExperienceList />
      </Section>
    </NormalShell>
  );
}
