'use client';

import { NormalBanner } from '@/components/normal/normal-banner';
import { ProjectList } from '@/components/normal/project-list';
import { PROJECTS } from '../content/portfolio-content';

export function ProjectsSection() {
  return (
    <div className="normal-root w-full px-4 py-6 text-nfg sm:px-6">
      <div className="border border-dashed border-nfg/10">
        <NormalBanner />
        <div className="p-5 sm:p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-nfg/40">Selected work</p>
          <h3 className="mt-2 font-serif text-2xl sm:text-3xl">Projects</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-nfg/60">
            Products and tools I have designed, built, and shipped.
          </p>
        </div>
      </div>
      <div className="mt-6">
        <ProjectList projects={PROJECTS} />
      </div>
    </div>
  );
}

