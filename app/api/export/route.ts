import { createHash, timingSafeEqual } from 'node:crypto';
import { db, unavailable } from '@/lib/db';
import { limited } from '@/lib/limit';
export const runtime = 'nodejs';
const decode = (s: string) => { try { return decodeURIComponent(s); } catch { return ''; } };
const h = (s: string) => createHash('sha256').update(s).digest();
// A leading = + - @ would run as a formula in Excel, so it is quoted as text.
const cell = (v: unknown) => { const s = String(v ?? ''); return '"' + (/^[=+\-@\t\r]/.test(s) ? "'" : '') + s.replace(/"/g, '""') + '"'; };

export async function POST(req: Request) {
  const key = process.env.ADMIN_KEY;
  if (!key || key.length < 12) return Response.json({ error: 'Admin is switched off. Set ADMIN_KEY (12 characters or more) on the server.' }, { status: 503 });
  if (limited(req, 'admin:', 8, 15 * 60e3)) return Response.json({ error: 'Too many tries. Wait 15 minutes.' }, { status: 429 });
  if (!timingSafeEqual(h(decode(req.headers.get('x-admin-key') || '')), h(key))) return Response.json({ error: 'Wrong key.' }, { status: 401 });
  const cols = ['id', 'name', 'phone', 'lga', 'ward', 'role', 'show_name', 'created_at'];
  let rows: Record<string, unknown>[];
  try { rows = (await (await db()).execute(`SELECT ${cols.join(',')} FROM supporters ORDER BY id`)).rows; } catch (e) { return unavailable(e); }
  return new Response('\ufeff' + [cols.join(','), ...rows.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\r\n'),
    { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Cache-Control': 'no-store' } });
}
