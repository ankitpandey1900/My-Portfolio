'use client';

import * as React from 'react';
import { SKILL_GROUPS } from '@/components/sections/content/portfolio-content';
import {
  IconBrandCss3,
  IconBrandFramerMotion,
  IconBrandGit,
  IconBrandHtml5,
  IconBrandJavascript,
  IconBrandMongodb,
  IconBrandNextjs,
  IconBrandPrisma,
  IconBrandPython,
  IconBrandReact,
  IconBrandSupabase,
  IconBrandTailwind,
  IconBrandTypescript,
  IconBrandVercel,
  IconBrandVite,
  IconCloud,
  IconCode,
  IconCube3dSphere,
  IconDatabase,
  IconDeviceDesktopCode,
  IconLockCode,
} from '@tabler/icons-react';

const FILTERS = ['All', 'Frontend', 'Backend', 'Design', 'Tools'] as const;
type TechCategory = (typeof FILTERS)[number];

const GROUP_CATEGORIES: Record<string, Exclude<TechCategory, 'All'>> = {
  Core: 'Frontend',
  Frontend: 'Frontend',
  'Backend & Data': 'Backend',
  '3D & Graphics': 'Design',
  'DevOps & Tools': 'Tools',
};

const SKILL_CATEGORIES: Record<string, Exclude<TechCategory, 'All'>> = {
  Python: 'Backend',
};

const TECH_ICONS: Record<string, typeof IconBrandJavascript> = {
  JavaScript: IconBrandJavascript,
  TypeScript: IconBrandTypescript,
  Python: IconBrandPython,
  HTML: IconBrandHtml5,
  CSS: IconBrandCss3,
  'Tailwind CSS': IconBrandTailwind,
  React: IconBrandReact,
  'Next.js': IconBrandNextjs,
  Vite: IconBrandVite,
  'shadcn/ui': IconCode,
  'Framer Motion': IconBrandFramerMotion,
  Supabase: IconBrandSupabase,
  PostgreSQL: IconDatabase,
  MongoDB: IconBrandMongodb,
  Prisma: IconBrandPrisma,
  'Better Auth': IconLockCode,
  'Three.js': IconCube3dSphere,
  'React Three Fiber': IconCube3dSphere,
  GLSL: IconCode,
  WebGL: IconDeviceDesktopCode,
  Git: IconBrandGit,
  Vercel: IconBrandVercel,
  Netlify: IconCloud,
  Cursor: IconCode,
  Claude: IconCode,
};

const TECH_LINKS: Record<string, string> = {
  JavaScript: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  TypeScript: 'https://www.typescriptlang.org/',
  Python: 'https://www.python.org/',
  HTML: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  CSS: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  'Tailwind CSS': 'https://tailwindcss.com/',
  React: 'https://react.dev/',
  'Next.js': 'https://nextjs.org/',
  Vite: 'https://vite.dev/',
  'shadcn/ui': 'https://ui.shadcn.com/',
  'Framer Motion': 'https://motion.dev/',
  Supabase: 'https://supabase.com/',
  PostgreSQL: 'https://www.postgresql.org/',
  MongoDB: 'https://www.mongodb.com/',
  Prisma: 'https://www.prisma.io/',
  'Better Auth': 'https://www.better-auth.com/',
  'Three.js': 'https://threejs.org/',
  'React Three Fiber': 'https://r3f.docs.pmnd.rs/',
  GLSL: 'https://www.khronos.org/opengl/wiki/Core_Language_(GLSL)',
  WebGL: 'https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API',
  Git: 'https://git-scm.com/',
  Vercel: 'https://vercel.com/',
  Netlify: 'https://www.netlify.com/',
  Cursor: 'https://cursor.com/',
  Claude: 'https://claude.ai/',
};

export function TechStack() {
  const [activeFilter, setActiveFilter] = React.useState<TechCategory>('All');
  const skills = SKILL_GROUPS.flatMap((group) =>
    group.items
      .filter((name) => activeFilter === 'All' || (SKILL_CATEGORIES[name] ?? GROUP_CATEGORIES[group.label]) === activeFilter)
      .map((name) => ({ name })),
  );

  return (
    <section className="border border-nfg/10 p-6 md:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-baseline gap-3">
          <h2 className="font-serif text-3xl">Tech Stack</h2>
          <span className="hidden font-mono text-[10px] text-nfg/35 sm:inline">( hover to play · click to visit )</span>
        </div>
        <div role="group" aria-label="Filter technologies" className="flex flex-wrap gap-1">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-sm border px-2.5 py-1 text-xs font-semibold transition-colors ${
                activeFilter === filter
                  ? 'border-nfg/15 bg-nfg/5 text-nfg'
                  : 'border-transparent text-nfg/50 hover:bg-nfg/5 hover:text-nfg'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      <ul className="flex flex-wrap gap-1.5 sm:gap-2">
        {skills.map(({ name }) => (
          <li key={name}>
            <a
              href={TECH_LINKS[name]}
              target="_blank"
              rel="noopener noreferrer"
              title={`Visit ${name} website`}
              className="group inline-flex h-7 items-center gap-1.5 rounded-sm border border-dotted border-nfg/10 bg-nfg/[0.03] pl-2 pr-3 text-xs text-nfg/55 transition-all duration-150 hover:-translate-y-0.5 hover:bg-nfg/[0.06] hover:text-nfg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-naccent"
            >
              <span aria-hidden="true" className="transition-transform duration-150 group-hover:scale-110 group-hover:text-naccent">
                {React.createElement(TECH_ICONS[name] ?? IconCode, { size: 16, stroke: 1.75 })}
              </span>
              {name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
