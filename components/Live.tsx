'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ELECTION, LGAS } from '@/lib/data';

type Stats = { total: number; lgas: Record<string, number>; recent: { name: string; lga: string }[] };
const subs = new Set<(s: Stats) => void>(); let last: Stats | null = null, timer: ReturnType<typeof setInterval> | undefined;
const pull = async () => { if (document.hidden) return; try { const r = await fetch('/api/stats'); if (r.ok) { last = await r.json(); subs.forEach((f) => f(last!)); } } catch { /* keep the last figure */ } };
function useStats() {
  const [s, set] = useState<Stats | null>(last);
  useEffect(() => { subs.add(set); if (subs.size === 1) { pull(); timer = setInterval(pull, 15000); } return () => { subs.delete(set); if (!subs.size) clearInterval(timer); }; }, []);
  return s;
}
function Num({ to }: { to: number }) {
  const [n, set] = useState(to), from = useRef(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { set(to); return; }
    const a = from.current, t0 = performance.now(); let raf = 0;
    const f = (t: number) => { const k = Math.min(1, (t - t0) / 1100), v = Math.round(a + (to - a) * (1 - (1 - k) ** 3)); from.current = v; set(v); if (k < 1) raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{n.toLocaleString('en-NG')}</>;
}
export function CountPill() {
  const s = useStats();
  return <Link href="/#support" className="countpill"><i aria-hidden="true" />{s && s.total > 0 ? <span><b><Num to={s.total} /></b> {s.total === 1 ? 'supporter' : 'supporters'} registered</span> : <span>{s ? 'Be the first to register' : 'Kebbi 2027'}</span>}</Link>;
}
export function SupportBoard() {
  const s = useStats(), [all, setAll] = useState(false), n = (l: string) => s?.lgas[l] || 0, max = Math.max(1, ...LGAS.map(n));
  const list = [...LGAS].sort((a, b) => n(b) - n(a)), shown = all ? list : list.slice(0, 5);
  return <div className="board">
    <div className="total"><div className="big">{s ? <Num to={s.total} /> : '–'}</div><p>{!s ? 'The live count is loading.' : s.total === 0 ? 'Be the first name on the list.' : s.total === 1 ? 'person has registered so far.' : 'people have registered so far.'}</p><Link className="btn light" href="/join">Add my name</Link></div>
    <div><ol className="lgas" id="lgas">{shown.map((l) => <li key={l}><span>{l}</span><i style={{ '--w': `${(n(l) / max) * 100}%` } as React.CSSProperties} /><b>{n(l).toLocaleString('en-NG')}</b></li>)}</ol><button className="btn glass sm" aria-expanded={all} aria-controls="lgas" onClick={() => setAll(!all)}>{all ? 'Show fewer' : 'See all 21 local governments'}</button></div>
  </div>;
}
export function Countdown() {
  const [d, set] = useState<number[] | null>(null);
  useEffect(() => { const end = new Date(ELECTION + 'T08:00:00+01:00').getTime(), f = () => { const s = Math.max(0, Math.floor((end - Date.now()) / 1000)); set([Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]); }; f(); const t = setInterval(f, 1000); return () => clearInterval(t); }, []);
  return <div className="clock" role="timer" aria-label="Time until election day">{['days', 'hours', 'min', 'sec'].map((l, i) => <div key={l}><b>{d ? String(d[i]).padStart(2, '0') : '--'}</b><span>{l}</span></div>)}</div>;
}
