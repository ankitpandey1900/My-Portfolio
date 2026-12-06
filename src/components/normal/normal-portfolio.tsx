import Image from 'next/image';
import { ArrowRight, MapPin, Quote } from 'lucide-react';
import Link from 'next/link';
import { getProjectBySlug } from '@/content/projects';
import { GithubHeatmap } from '@/components/ui/github-heatmap';
import { ProjectLogo } from '@/components/ui/project-logo';
import { ContactLinks } from './contact-links';
import { ViewCounter } from './view-counter';
import { NormalBanner } from './normal-banner';
import { NormalShell } from './normal-shell';
import { TechStack } from './tech-stack';
import {
  ABOUT_CONTENT,
  EXPERIENCE,
  PROJECTS,
  PROFILE_INFO,
} from '@/components/sections/content/portfolio-content';

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section id={title.toLowerCase()} className="border border-dashed border-nfg/10 p-6 md:p-8 scroll-mt-20">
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
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
                <ProjectLogo name={p.name} logo={p.logo} className="size-10" />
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
        <div className="border border-dashed border-nfg/10">
          <NormalBanner />
          <div className="flex min-h-28 items-center gap-3 p-3 sm:h-[9.5rem] sm:gap-7 sm:px-4 sm:py-0">
            <div className="size-[6.75rem] shrink-0 overflow-hidden rounded-full sm:size-[7.5rem]">
              <Image src="/assets/profile-avatar.webp" alt="Ankit Pandey" width={160} height={160} className="size-full rounded-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="font-serif text-[23px] leading-none sm:text-4xl">{PROFILE_INFO.name}</h1>
              <p className="mt-1 text-xs font-semibold text-nfg/50 sm:text-lg">{PROFILE_INFO.headline}</p>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-[9px] font-semibold text-nfg/40 sm:text-xs"><MapPin className="size-3" strokeWidth={1.5} />{PROFILE_INFO.location}</p>
            </div>
            <div className="self-stretch shrink-0 pt-2 sm:pr-3 sm:pt-3"><ViewCounter /></div>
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

        <Section title="Contact">
          <ContactLinks />
        </Section>

        <Section title="Projects">
          <ProjectList projects={PROJECTS.slice(0, 4)} />
          <Link href="/profile/projects" className="inline-block mt-4 text-sm underline">All {PROJECTS.length} projects →</Link>
        </Section>

        <TechStack />

        <Section title="GitHub">
          <GithubHeatmap />
          <a href="https://github.com/ankitpandey1900" {...ext} className="inline-block mt-3 text-sm underline">@ankitpandey1900 →</a>
        </Section>

        <section aria-label="Contact call to action" className="border-y border-dashed border-nfg/10 px-6 py-10 text-center sm:py-12">
          <p className="mx-auto max-w-xl text-base leading-relaxed text-nfg/60 sm:text-lg">
            Have an idea worth building? Let&apos;s make it happen.
          </p>
          <Link
            href="/profile/contact"
            className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-nfg px-6 py-3 text-sm font-semibold text-nbg transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-naccent"
          >
            Let&apos;s talk
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </section>

        <section aria-label="Personal motto" className="border-y border-dashed border-nfg/10 px-6 py-10 text-center sm:py-14">
          <Quote className="mx-auto mb-4 size-6 fill-current text-nfg/35" aria-hidden="true" />
          <blockquote className="mx-auto max-w-2xl text-xl font-medium italic leading-relaxed text-nfg/80 sm:text-2xl">
            I build products. Life? Still in debugging mode.
          </blockquote>
          <p className="mx-auto mt-5 flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-nfg/35">
            <span className="h-px w-8 bg-nfg/15" aria-hidden="true" />
            Ankit Pandey
            <span className="h-px w-8 bg-nfg/15" aria-hidden="true" />
          </p>
        </section>
    </NormalShell>
  );
}
