'use client';

import * as React from 'react';
import { Eye } from 'lucide-react';

/** Counts one visit per browser session, then shows the running total. Hidden if the counter is down. */
export function ViewCounter() {
  const [views, setViews] = React.useState<number | null>(null);

  React.useEffect(() => {
    const counted = sessionStorage.getItem('normal-view-counted');
    fetch('/api/views', { method: counted ? 'GET' : 'POST' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (typeof d?.value === 'number') {
          setViews(d.value);
          sessionStorage.setItem('normal-view-counted', '1');
        }
      })
      .catch(() => {});
  }, []);

  if (views === null) return null;
  return (
    <span className="shrink-0 inline-flex items-center gap-1.5 text-sm text-nfg/40" title="Total visits">
      <Eye className="size-4" strokeWidth={1.5} />
      {views.toLocaleString()}
    </span>
  );
}
