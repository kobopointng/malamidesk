'use client';
import { useEffect, useRef } from 'react';
import { sample } from '@/components/FlyerDemo';
import { assets, drawFlyer, STYLES } from '@/lib/flyer';
/** Three finished flyers fanned out like prints. Drawn only when they come near the screen. */
export default function FlyerFan() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); assets().then((a) => { const pic = sample(); box.current?.querySelectorAll('canvas').forEach((c, i) => drawFlyer(c, a, { style: STYLES[i].id, format: 'post', slogan: i, name: ['Musa', 'Aisha', 'Bello'][i], place: '', pic })); box.current?.classList.add('ready'); }).catch(() => {}); }, { rootMargin: '400px' });
    io.observe(box.current!); return () => io.disconnect();
  }, []);
  return <div className="fan" ref={box} aria-hidden="true">{STYLES.map((s) => <canvas key={s.id} width={1080} height={1350} />)}</div>;
}
