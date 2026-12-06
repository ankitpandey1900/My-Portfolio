const hits = new Map<string, number[]>();

/**
 * Sliding-window limiter keyed by caller IP + route name. Returns true when the request is allowed.
 * shortcut: per-instance memory, resets on cold start; swap for a shared store (Upstash/KV) if abused.
 */
export function allowRequest(req: Request, route: string, max: number, windowMs: number): boolean {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anonymous';
  const key = `${route}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return false;
  }
  hits.set(key, [...recent, now]);
  if (hits.size > 5000) hits.clear();
  return true;
}
