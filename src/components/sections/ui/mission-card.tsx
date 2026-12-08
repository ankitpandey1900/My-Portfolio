'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface MissionCardProps {
  id?: string;
  status?: 'live' | 'building' | 'archived' | 'active' | 'signal';
  title: string;
  tagline?: string;
  body?: string;
  children?: React.ReactNode;
  className?: string;
}

export function MissionCard({
  id,
  status = 'active',
  title,
  tagline,
  body,
  children,
  className,
}: MissionCardProps) {
  return (
    <article
      className={cn(
        'border border-nfg/10 bg-nfg/[0.02] p-5 transition-colors hover:bg-nfg/[0.04] sm:p-6',
        className
      )}
      data-entry-id={id}
      data-status={status}
    >
      <h3 className="font-serif text-xl leading-snug text-nfg sm:text-2xl">{title}</h3>
      {tagline ? <p className="mt-1 text-xs text-nfg/45">{tagline}</p> : null}
      {body ? <p className="mt-3 text-sm leading-6 text-nfg/65">{body}</p> : null}
      {children}
    </article>
  );
}

interface MissionGridProps {
  children: React.ReactNode;
  columns?: 1 | 2;
}

export function MissionGrid({ children, columns = 2 }: MissionGridProps) {
  return (
    <div className={cn('grid grid-cols-1 gap-4', columns === 2 && 'sm:grid-cols-2')}>{children}</div>
  );
}

interface MissionTagsProps {
  items: string[];
}

export function MissionTags({ items }: MissionTagsProps) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-nfg/10 px-2.5 py-1 text-[11px] text-nfg/55">
          {item}
        </li>
      ))}
    </ul>
  );
}

interface MissionActionsProps {
  children: React.ReactNode;
}

export function MissionActions({ children }: MissionActionsProps) {
  return <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">{children}</div>;
}

export function MissionLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className="text-sm text-nfg/70 underline underline-offset-4 transition-colors hover:text-naccent"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

