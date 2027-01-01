'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import type Lenis from 'lenis';
/** Gliding wheel scroll on computers. Phones keep their own native scrolling. */
export default function Smooth() {
  const ref = useRef<Lenis | null>(null), path = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
    let raf = 0, dead = false;
    import('lenis').then(({ default: L }) => {
      if (dead) return; const l = (ref.current = new L({ lerp: 0.11, anchors: true }));
      const f = (t: number) => { l.raf(t); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f);
    }).catch(() => {});
    return () => { dead = true; cancelAnimationFrame(raf); ref.current?.destroy(); ref.current = null; };
  }, []);
  useEffect(() => { ref.current?.resize(); if (!location.hash) ref.current?.scrollTo(0, { immediate: true, force: true }); }, [path]);
  return null;
}
