import Image from 'next/image';
import Link from 'next/link';
import { getProjectBySlug } from '@/content/projects';
import { ProjectLogo } from '@/components/ui/project-logo';
import { PROJECTS } from '@/components/sections/content/portfolio-content';

const ext = { target: '_blank', rel: 'noreferrer' } as const;

export function ProjectList({ projects }: { projects: typeof PROJECTS }) {
  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {projects.map((p) => {
        const slug = p.name.toLowerCase().replace(/ /g, '-');
        const hasCase = !!getProjectBySlug(slug);
        const isSvg = !!p.preview?.endsWith('.svg');
        return (
          <li key={p.id} className="flex flex-col border border-nfg/10">
            {p.preview && (
              <div className="aspect-[8/5] overflow-hidden border-b border-nfg/10 bg-nfg/5">
                <Image
                  src={p.preview}
                  alt={`${p.name} preview`}
                  width={800}
                  height={500}
                  unoptimized={isSvg}
                  className={`size-full ${isSvg ? 'object-contain' : 'object-cover object-top'}`}
                />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <h3 className="flex items-center gap-2 font-serif text-xl">
                <ProjectLogo name={p.name} logo={p.logo} className="size-10" />
                {p.name}
                {p.status && (
                  <span className="inline-flex items-center gap-1.5 font-sans text-[11px] text-nfg/50">
                    <span className={`size-1.5 rounded-full ${p.status === 'live' ? 'bg-naccent' : 'bg-amber-500'}`} />
                    {p.status === 'live' ? 'Live' : p.status === 'building' ? 'Building' : 'Archived'}
                  </span>
                )}
              </h3>
              <p className="mt-2 text-sm text-nfg/60">{p.description}</p>
              {p.metric && <p className="mt-2 text-xs text-naccent">{p.metric}</p>}
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <li key={t} className="rounded-full border border-nfg/15 px-2 py-0.5 text-[11px] text-nfg/60">{t}</li>
                ))}
              </ul>
              <span className="mt-auto space-x-4 pt-4 text-sm">
                {hasCase && <Link href={`/projects/${slug}`} className="underline">Case study</Link>}
                {p.href && <a href={p.href} {...ext} className="underline">Live</a>}
                {p.github && <a href={p.github} {...ext} className="underline">GitHub</a>}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
