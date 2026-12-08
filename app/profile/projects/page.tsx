import type { Metadata } from 'next';
import { PROJECTS } from '@/components/sections/content/portfolio-content';
import { NormalShell } from '@/components/normal/normal-shell';
import { ProjectList } from '@/components/normal/project-list';
import { Section } from '@/components/normal/normal-portfolio';

export const metadata: Metadata = { title: 'Projects' };

export default function NormalProjects() {
  return (
    <NormalShell>
      <Section title="Projects">
        <ProjectList projects={PROJECTS} />
      </Section>
    </NormalShell>
  );
}
