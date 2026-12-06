'use client';

import * as React from 'react';

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const LEVEL_COLOR = ['bg-current/10', 'bg-emerald-900', 'bg-emerald-700', 'bg-emerald-500', 'bg-emerald-300'];

/** GitHub-style contribution graph for the last year. Renders nothing if the data is unavailable. */
export function GithubHeatmap() {
  const [data, setData] = React.useState<{ total: number; contributions: Day[] } | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();
    fetch('/api/github-heatmap', { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.contributions && setData(d))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  if (!data) return null;

  // Pad the first week so each column is Sunday → Saturday.
  const first = data.contributions[0];
  const pad = first ? new Date(`${first.date}T00:00:00Z`).getUTCDay() : 0;
  const cells: (Day | null)[] = [...Array<null>(pad).fill(null), ...data.contributions];

  return (
    <div>
      <p className="text-sm opacity-60 mb-3">{data.total.toLocaleString()} contributions in the last year</p>
      <div className="overflow-x-auto pb-2">
        <div className="grid grid-flow-col grid-rows-7 gap-[3px] w-max" role="img" aria-label={`${data.total} GitHub contributions in the last year`}>
          {cells.map((d, i) => (
            <div
              key={i}
              title={d ? `${d.count} on ${d.date}` : undefined}
              className={`size-[11px] rounded-[2px] ${d ? LEVEL_COLOR[d.level] : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
