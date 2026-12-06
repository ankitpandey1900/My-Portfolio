import Image from 'next/image';
import Link from 'next/link';
import { getProjectBySlug } from '@/content/projects';
import { GithubHeatmap } from '@/components/ui/github-heatmap';
import { ProjectLogo } from '@/components/ui/project-logo';
import { ViewCounter } from './view-counter';
import { NormalBanner } from './normal-banner';
import { NormalShell } from './normal-shell';
import {
  ABOUT_CONTENT,
  CONTACT_INFO,
  EDUCATION,
  EXPERIENCE,
  PROJECTS,
  RESUME_PROFILE,
  SERVICES,
  SKILL_GROUPS,
} from '@/components/sections/content/portfolio-content';

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section id={title.toLowerCase()} className="border border-nfg/10 p-6 md:p-8 scroll-mt-20">
      <h2 className="font-serif text-3xl mb-5">{title}</h2>
      {children}
    </section>
  );
}

export function ExperienceList() {
  return (
    <ul className="space-y-4">
      {EXPERIENCE.map((e) => (
        <li key={e.period}>
          <p className="text-xs text-nfg/40">{e.period}</p>
          <h3 className="font-serif text-xl">{e.role} · {e.company}</h3>
          <p className="text-nfg/60 text-sm">{e.description}</p>
        </li>
      ))}
    </ul>
  );
}

export function ProjectList({ projects }: { projects: typeof PROJECTS }) {
  return (
    <ul className="grid sm:grid-cols-2 gap-5">
      {projects.map((p) => {
        const slug = p.name.toLowerCase().replace(/ /g, '-');
        const hasCase = !!getProjectBySlug(slug);
        const isSvg = !!p.preview?.endsWith('.svg');
        return (
          <li key={p.id} className="border border-nfg/10 flex flex-col">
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
            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-serif text-xl flex items-center gap-2">
                <ProjectLogo name={p.name} logo={p.logo} className="size-6" />
                {p.name}
                {p.status && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-sans text-nfg/50">
                    <span className={`size-1.5 rounded-full ${p.status === 'live' ? 'bg-naccent' : 'bg-amber-500'}`} />
                    {p.status === 'live' ? 'Live' : p.status === 'building' ? 'Building' : 'Archived'}
                  </span>
                )}
              </h3>
              <p className="text-nfg/60 text-sm mt-2">{p.description}</p>
              {p.metric && <p className="text-xs text-naccent mt-2">{p.metric}</p>}
              <ul className="flex flex-wrap gap-1.5 mt-3">
                {p.stack.map((t) => (
                  <li key={t} className="text-[11px] px-2 py-0.5 rounded-full border border-nfg/15 text-nfg/60">{t}</li>
                ))}
              </ul>
              <span className="text-sm space-x-4 mt-auto pt-4">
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

const ext = { target: '_blank', rel: 'noreferrer' } as const;

export function NormalPortfolio() {
  return (
<NormalShell>
        <div className="border border-nfg/10">
          <NormalBanner />
          <div className="p-6 md:p-8">
          <Image src="/assets/profile.webp" alt="Ankit Pandey" width={160} height={160} className="-mt-16 mb-4 size-24 rounded-full border-4 border-nbg object-cover" />
          <h1 className="font-serif text-4xl md:text-5xl">{RESUME_PROFILE.name}</h1>
          <p className="text-nfg/60 mt-2">{RESUME_PROFILE.headline}</p>
          <p className="text-sm text-nfg/40 mt-1 flex items-center gap-4">{RESUME_PROFILE.location} <ViewCounter /></p>
          <ul className="grid grid-cols-2 gap-4 mt-6 max-w-xs">
            {RESUME_PROFILE.metrics.map((m) => (
              <li key={m.label}><span className="block font-serif text-2xl tabular-nums">{m.value}</span><span className="block text-xs text-nfg/40 mt-1">{m.label}</span></li>
            ))}
          </ul>
          </div>
        </div>

        <Section title="About">
          <ul className="list-disc pl-5 space-y-3 text-nfg/80">
            {ABOUT_CONTENT.story.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <ul className="mt-5 grid sm:grid-cols-3 gap-4 text-sm">
            {ABOUT_CONTENT.values.map((v) => (
              <li key={v.label}><b>{v.label}.</b> <span className="text-nfg/60">{v.detail}</span></li>
            ))}
          </ul>
        </Section>

        <Section title="Projects">
          <ProjectList projects={PROJECTS.slice(0, 4)} />
          <Link href="/profile/projects" className="inline-block mt-4 text-sm underline">All {PROJECTS.length} projects →</Link>
        </Section>

        <Section title="GitHub">
          <GithubHeatmap />
          <a href="https://github.com/ankitpandey1900" {...ext} className="inline-block mt-3 text-sm underline">@ankitpandey1900 →</a>
        </Section>

        <Section title="Skills">
          <dl className="space-y-2 text-sm">
            {SKILL_GROUPS.map((g) => (
              <div key={g.label} className="flex gap-4">
                <dt className="w-32 shrink-0 text-nfg/40">{g.label}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Experience">
          <ExperienceList />
          <Link href="/profile/experience" className="inline-block mt-4 text-sm underline">Full experience →</Link>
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

        <Section title="Services">
          <ul className="space-y-3 text-sm">
            {SERVICES.map((s) => (
              <li key={s.title}><b>{s.title}.</b> <span className="text-nfg/60">{s.description}</span></li>
            ))}
          </ul>
          <Link href="/freelance" className="inline-block mt-4 text-sm underline">Hire me →</Link>
        </Section>

        <Section title="Contact">
          <ul className="space-y-1 text-sm">
            <li><Link className="underline" href="/profile/contact">Send a message</Link></li>
            <li><a className="underline" href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a></li>
            <li><a className="underline" href="https://github.com/ankitpandey1900" {...ext}>GitHub</a></li>
            <li><a className="underline" href={CONTACT_INFO.linkedin} {...ext}>LinkedIn</a></li>
            <li><a className="underline" href={CONTACT_INFO.twitter} {...ext}>X</a></li>
            <li><Link className="underline" href="/resume">Resume</Link></li>
          </ul>
        </Section>
    </NormalShell>
  );
}
