'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { assets, drawFlyer, STYLES, type Pic } from '@/lib/flyer';

const STEPS = [
  { tab: 'Photo', t: 'Add your picture.', p: 'Any photo on your phone. It never leaves your phone.' },
  { tab: 'Style', t: 'Pick a design.', p: 'Three posters, with Malami and the ADC logo ready.' },
  { tab: 'Share', t: 'Share it everywhere.', p: 'Straight to your WhatsApp status.' },
];
const BEATS = [2, 3, 1]; // how many small moments each step plays

/** A drawn stand-in supporter, so the demo never shows a real person. */
function sample(): Pic {
  const c = document.createElement('canvas'); c.width = c.height = 600; const x = c.getContext('2d')!;
  const g = x.createLinearGradient(0, 0, 600, 600); g.addColorStop(0, '#ffe08a'); g.addColorStop(1, '#f2a93b'); x.fillStyle = g; x.fillRect(0, 0, 600, 600);
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(300, 640, 250, 210, 0, 0, 7); x.fill();
  x.fillStyle = '#5d3a25'; x.beginPath(); x.roundRect(252, 360, 96, 110, 40); x.fill(); x.fillStyle = '#704a31'; x.beginPath(); x.ellipse(300, 290, 112, 138, 0, 0, 7); x.fill();
  x.fillStyle = '#0a7a45'; x.beginPath(); x.moveTo(184, 250); x.quadraticCurveTo(190, 120, 300, 116); x.quadraticCurveTo(410, 120, 416, 250); x.quadraticCurveTo(300, 200, 184, 250); x.fill();
  x.strokeStyle = '#ffd354'; x.lineWidth = 9; x.beginPath(); x.moveTo(188, 232); x.quadraticCurveTo(300, 182, 412, 232); x.stroke();
  x.fillStyle = '#2b1a10'; x.beginPath(); x.arc(262, 292, 9, 0, 7); x.arc(338, 292, 9, 0, 7); x.fill(); x.strokeStyle = '#2b1a10'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.arc(300, 334, 36, 0.35, Math.PI - 0.35); x.stroke();
  return { img: c, w: 600, h: 600, zoom: 1, x: 0, y: 0 };
}

export default function FlyerDemo() {
  const box = useRef<HTMLDivElement>(null), [step, setStep] = useState(0), [beat, setBeat] = useState(0), [auto, setAuto] = useState(false);
  useEffect(() => {
    let live = true; const el = box.current!;
    assets().then((a) => { if (!live) return; const pic = sample(); el.querySelectorAll<HTMLCanvasElement>('.screen canvas').forEach((c, i) => drawFlyer(c, a, { style: STYLES[Math.max(0, i - 1)].id, format: 'post', slogan: 0, name: i ? 'Musa' : '', place: '', pic: i ? pic : null })); }).catch(() => {});
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setBeat(1); return () => { live = false; }; }
    const io = new IntersectionObserver(([e]) => setAuto(e.isIntersecting), { threshold: 0.35 }); io.observe(el);
    return () => { live = false; io.disconnect(); };
  }, []);
  const held = useRef(false);
  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => { if (beat + 1 < BEATS[step]) setBeat(beat + 1); else if (held.current) setBeat(step === 0 ? 1 : 0); else { setStep((step + 1) % 3); setBeat(0); } }, step === 2 ? 3600 : 1700);
    return () => clearTimeout(t);
  }, [auto, step, beat]);
  const show = step === 0 ? beat : step === 1 ? 1 + beat : 3, S = STEPS[step];
  return (
    <div className={`demo s${step}`} ref={box}>
      <h2 className="hang" aria-label="Make your flyer">{'Make your flyer'.split(' ').map((w, i) => <span key={w} className={i === 2 ? 'on' : ''} aria-hidden="true">{w.split('').map((l, k) => <i key={k} style={{ '--d': `${(i * 5 + k) * -0.37}s` } as React.CSSProperties}>{l}</i>)}</span>)}</h2>
      <div className="word" aria-hidden="true" key={step}>{S.tab}</div>
      <div className="phone" aria-hidden="true"><div className="screen">
        <div className="bar"><img src="/img/adc.png" alt="" width="26" height="24" />Malami Desk</div>
        <div className="sheetpic">{[0, 1, 2, 3].map((i) => <canvas key={i} width={1080} height={1350} className={i === show ? 'in' : ''} />)}</div>
        <div className="ui u0"><b>{beat ? 'Looking good, Musa' : 'Add your picture'}</b></div>
        <div className="ui u1">{STYLES.map((s, i) => <u key={s.id} className={`${s.id} ${i === beat ? 'on' : ''}`} />)}</div>
        <div className="ui u2"><b>Shared to your status</b></div>
      </div></div>
      <div className="say" key={'t' + step}><h3>{S.t}</h3><p>{S.p}</p></div>
      <div className="ctl"><div className="steps">{STEPS.map((s, i) => <button key={s.tab} aria-pressed={i === step} onClick={() => { held.current = true; setStep(i); setBeat(0); }}>{i + 1}<span>{s.tab}</span></button>)}</div><Link className="btn dark" href="/flyer">Make mine now</Link></div>
    </div>
  );
}
