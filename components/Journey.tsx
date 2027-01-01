'use client';
import { useRef } from 'react';
import { JOURNEY } from '@/lib/data';
export default function Journey() {
  const r = useRef<HTMLOListElement>(null), go = (d: number) => r.current?.scrollBy({ left: d * 360, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return <><div className="arrows"><button aria-label="Earlier years" onClick={() => go(-1)}>←</button><button aria-label="Later years" onClick={() => go(1)}>→</button></div><ol className="journey" ref={r} tabIndex={0} aria-label="Timeline">{JOURNEY.map((j) => <li key={j.y}><b>{j.y}</b><h3>{j.t}</h3><p>{j.p}</p></li>)}</ol></>;
}
