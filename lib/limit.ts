const hits = new Map<string, number[]>();
/** Small in-memory limiter: one server process, sliding window. */
export function limited(req: Request, bucket: string, max: number, ms: number) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  const key = bucket + ip, now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < ms);
  if (hits.size > 20000) hits.clear();
  if (list.length >= max) { hits.set(key, list); return true; }
  list.push(now); hits.set(key, list);
  return false;
}
