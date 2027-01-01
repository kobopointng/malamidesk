import { db, unavailable } from '@/lib/db';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const d = await db();
    const [lgas, recent] = await d.batch(['SELECT lga, COUNT(*) n FROM supporters GROUP BY lga', 'SELECT name, lga FROM supporters WHERE show_name=1 ORDER BY id DESC LIMIT 12'], 'read');
    const counts = Object.fromEntries(lgas.rows.map((r) => [String(r.lga), Number(r.n)]));
    return Response.json({
      total: Object.values(counts).reduce((a, b) => a + b, 0), lgas: counts,
      recent: recent.rows.map((r) => ({ name: String(r.name).split(' ')[0], lga: String(r.lga) })),
    }, { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=5, stale-while-revalidate=10' } });
  } catch (e) { return unavailable(e); }
}
