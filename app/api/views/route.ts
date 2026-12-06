import { NextResponse } from 'next/server';
import { allowRequest } from '@/lib/rate-limit';

// Free public counter service; the key is created on the first hit. No visitor data is sent.
const BASE = 'https://abacus.jasoncameron.dev';
const KEY = 'ankitpandey-portfolio/normal-visits';

async function call(action: 'get' | 'hit') {
  const res = await fetch(`${BASE}/${action}/${KEY}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`upstream ${res.status}`);
  const { value } = (await res.json()) as { value: number };
  return NextResponse.json({ value });
}

export async function GET() {
  return call('get').catch(() => NextResponse.json({ error: 'Unavailable' }, { status: 502 }));
}

export async function POST(request: Request) {
  if (!allowRequest(request, 'views', 30, 60 * 60 * 1000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }
  return call('hit').catch(() => NextResponse.json({ error: 'Unavailable' }, { status: 502 }));
}
