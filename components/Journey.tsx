'use client';
import { useEffect, useRef, useState } from 'react';
import { JOURNEY } from '@/lib/data';
export default function Journey() {
  const r = useRef<HTMLOListElement>(null), [at, setAt] = useState(0), [end, setEnd] = useState(false);
  const step = () => (r.current!.children[1] as HTMLElement).offsetLeft - (r.current!.children[0] as HTMLElement).offsetLeft;
  const sync = () => { const e = r.current!; setAt(Math.round(e.scrollLeft / step())); setEnd(e.scrollLeft + e.clientWidth >= e.scrollWidth - 4); };
  const go = (i: number) => r.current?.scrollTo({ left: i * step(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  useEffect(() => { sync(); addEventListener('resize', sync); return () => removeEventListener('resize', sync); }, []);
  return <><div className="wrap jhead"><h2 className="huge">His journey</h2><div className="arrows"><button aria-label="Earlier years" disabled={at === 0} onClick={() => go(at - 1)}>←</button><button aria-label="Later years" disabled={end} onClick={() => go(at + 1)}>→</button></div></div>
    <ol className="journey" ref={r} onScroll={sync} tabIndex={0} aria-label="Timeline">{JOURNEY.map((j) => <li key={j.y}><b>{j.y}</b><h3>{j.t}</h3><p>{j.p}</p></li>)}</ol></>;
}
