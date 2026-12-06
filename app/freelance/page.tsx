import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { NormalShell } from '@/components/normal/normal-shell';
import { PortfolioReturnLink } from '@/components/normal/portfolio-return-link';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Freelance software engineering services from Ankit Pandey.',
};

const PROJECTS = [
  {
    title: 'Cue Junction & Darshan Cafe',
    type: 'Unified Management System',
    description:
      'A full-stack SaaS managing operations for a billiards club and cafe. Features robust billing, real-time table tracking, and analytical reporting hardcoded to IST. Engineered for absolute stability and zero-latency local operations.',
    tags: ['Next.js 16', 'React 19', 'Turbopack', 'PostgreSQL', 'Prisma 5', 'Better Auth', 'Tailwind 4', 'PWA'],
  },
  {
    title: 'Aesthetic Beauty & Hair',
    type: 'E-Commerce Architecture',
    description:
      'High-conversion e-commerce platform for beauty products. Implemented a fast catalog, seamless cart state management, and an admin dashboard for inventory control.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe', 'Supabase'],
  },
  {
    title: 'Monthly Meal Subscription System',
    type: 'Restaurant Platform',
    description:
      'Menu-driven web application for a restaurant featuring a complex monthly meal subscription model. Handled recurring billing, automated menu rotation, and a customer dashboard.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Payment Gateway'],
  },
];

const STATS = [
  { value: '05+', label: 'Client Projects' },
  { value: '02', label: 'SaaS Built' },
  { value: '2026', label: 'Active Since' },
  { value: '05+', label: 'Happy Clients' },
];

export default async function FreelancePage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string | string[] }>;
}) {
  const { from } = await searchParams;
  const returnHref = from === 'solar-system' ? '/solar-system' : '/profile';

  return (
    <NormalShell>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PortfolioReturnLink
          href={returnHref}
          className="text-sm text-nfg/55 transition-colors hover:text-nfg"
        >
          ← Back to portfolio
        </PortfolioReturnLink>
        <span className="inline-flex items-center gap-2 border border-dashed border-nfg/15 px-3 py-1.5 text-xs text-nfg/65">
          <span className="size-1.5 rounded-full bg-naccent" />
          Currently available
        </span>
      </div>

      <header className="border border-dashed border-nfg/10 p-6 md:p-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-nfg/45">Services</p>
        <h1 className="font-serif text-4xl leading-tight sm:text-5xl">Freelance Software Engineer</h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-nfg/65 sm:text-lg">
          I build full-stack SaaS applications, bespoke e-commerce platforms, and internal tools.
          Focused on Next.js, TypeScript, and PostgreSQL.
        </p>
      </header>

      <section aria-label="Project and client statistics" className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="border border-dashed border-nfg/10 p-4 text-center sm:p-6">
            <p className="font-serif text-3xl sm:text-4xl">{stat.value}</p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.12em] text-nfg/50 sm:text-xs">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      <section id="selected-work" className="border border-dashed border-nfg/10 p-6 md:p-8">
        <h2 className="mb-5 font-serif text-3xl">Selected Work</h2>
        <div className="space-y-3">
          {PROJECTS.map((project) => (
            <article key={project.title} className="border border-dashed border-nfg/10 p-5 sm:p-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="font-serif text-xl sm:text-2xl">{project.title}</h3>
                <p className="text-xs uppercase tracking-[0.12em] text-nfg/45">{project.type}</p>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-nfg/65 sm:text-base">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="border border-nfg/10 px-2.5 py-1 text-xs text-nfg/60">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-dashed border-nfg/10 px-6 py-10 text-center sm:py-12">
        <h2 className="font-serif text-3xl sm:text-4xl">Available for new projects.</h2>
        <p className="mx-auto mt-3 max-w-xl leading-relaxed text-nfg/60">
          Whether you need a full SaaS build or an architectural review, let&apos;s discuss your technical requirements.
        </p>
        <a
          href="mailto:ankit1pandey11@gmail.com"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-nfg px-6 py-3 text-sm font-semibold text-nbg transition-transform hover:scale-[1.03]"
        >
          Start a conversation
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </section>
    </NormalShell>
  );
}
