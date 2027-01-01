import { db, unavailable } from '@/lib/db';
import { limited } from '@/lib/limit';
import { parse } from '@/lib/validate';
export const runtime = 'nodejs';

export async function POST(req: Request) {
  if (!req.headers.get('content-type')?.startsWith('application/json')) return Response.json({ error: 'Unsupported request.' }, { status: 415 });
  if (limited(req, 'join:', 60, 10 * 60e3)) return Response.json({ error: 'Too many registrations from this connection. Try again in ten minutes.' }, { status: 429 });
  const text = await req.text();
  if (text.length > 4000) return Response.json({ error: 'Request too large.' }, { status: 413 });
  let body: unknown;
  try { body = JSON.parse(text); } catch { /* handled below */ }
  if (!body || typeof body !== 'object') return Response.json({ error: 'Unreadable request.' }, { status: 400 });
  const r = parse(body as Record<string, unknown>);
  if (!r.value) return Response.json({ errors: r.errors }, { status: 422 });
  const v = r.value;
  if (!(body as { website?: string }).website) {
    const now = new Date().toISOString();
    try {
      await (await db()).execute({ sql: 'INSERT INTO supporters(name,phone,lga,ward,role,show_name,consent_at,created_at) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(phone) DO NOTHING', args: [v.name, v.phone, v.lga, v.ward, v.role, v.show ? 1 : 0, now, now] });
    } catch (e) { return unavailable(e); }
  }
  // Same answer whether or not the number was already there, so nobody can test who has registered.
  return Response.json({ ok: true });
}
