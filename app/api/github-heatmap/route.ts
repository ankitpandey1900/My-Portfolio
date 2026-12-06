import { NextResponse } from 'next/server';
import { GITHUB_STATS } from '@/components/sections/content/portfolio-content';

// Public contribution data (GitHub has no token-free API); cached a day so we hit the upstream rarely.
export const revalidate = 86400;

export async function GET() {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_STATS.username}?y=last`,
      { next: { revalidate: 86400 } }
    );
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    const data = await res.json();
    return NextResponse.json({ total: data.total?.lastYear ?? 0, contributions: data.contributions ?? [] });
  } catch (error) {
    console.error('[github-heatmap]', error);
    return NextResponse.json({ error: 'Unavailable' }, { status: 502 });
  }
}
