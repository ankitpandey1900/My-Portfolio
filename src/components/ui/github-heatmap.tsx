'use client';

import * as React from 'react';

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

// Opacity steps of one green so it reads on both the light and dark Profile themes.
const LEVEL_COLOR = ['bg-current/10', 'bg-emerald-500/30', 'bg-emerald-500/55', 'bg-emerald-500/80', 'bg-emerald-500'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** GitHub-style contribution graph for the last year, sized to fit its container. Renders nothing if the data is unavailable. */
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
  const weeks = Math.ceil(cells.length / 7);
  const cellSize = 10;
  const gap = 3;
  const minWidth = weeks * cellSize + (weeks - 1) * gap;
  const cols = {
    gridTemplateColumns: `repeat(${weeks}, minmax(${cellSize}px, 1fr))`,
    minWidth,
  };

  // Label a column when its month differs from the previous label, skipping labels that would overlap.
  const labels: { col: number; text: string }[] = [];
  let lastMonth = -1;
  let lastCol = -10;
  for (let w = 0; w < weeks; w++) {
    const day = cells.slice(w * 7, w * 7 + 7).find(Boolean);
    if (!day) continue;
    const month = new Date(`${day.date}T00:00:00Z`).getUTCMonth();
    if (month !== lastMonth && w - lastCol >= 3) {
      labels.push({ col: w + 1, text: MONTHS[month] ?? '' });
      lastMonth = month;
      lastCol = w;
    }
  }

  return (
    <div>
      <div
        className="overflow-x-auto pb-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-naccent"
        role="region"
        aria-label="GitHub contributions calendar"
        tabIndex={0}
      >
        <div className="grid gap-[3px] text-[11px] opacity-50 mb-1.5" style={cols}>
          {labels.map((l) => (
            <span
              key={l.col}
              className="whitespace-nowrap"
              style={{
                gridColumnStart: l.col,
                gridColumnEnd: `span ${Math.min(3, weeks - l.col + 1)}`,
                justifySelf: l.col === weeks ? 'end' : undefined,
              }}
            >
              {l.text}
            </span>
          ))}
        </div>
        <div
          className="grid grid-flow-col grid-rows-7 gap-[3px]"
          style={cols}
          role="img"
          aria-label={`${data.total} GitHub contributions in the last year`}
        >
          {cells.map((d, i) => (
            <div
              key={i}
              title={d ? `${d.count} contributions on ${d.date}` : undefined}
              className={`aspect-square rounded-[2px] ${d ? LEVEL_COLOR[d.level] : ''}`}
            />
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-col gap-2 text-xs opacity-60 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <span>{data.total.toLocaleString()} contributions in the last year</span>
        <span className="flex items-center gap-1.5" aria-label="Contribution intensity: less to more">
          Less
          {LEVEL_COLOR.map((c) => (
            <span key={c} className={`size-[11px] rounded-[2px] ${c}`} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}
