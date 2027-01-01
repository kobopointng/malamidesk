'use client';
import { useEffect, useRef, useState } from 'react';
import { LGAS } from '@/lib/data';
import { assets, drawFlyer, FORMATS, save, SLOGANS, STYLES, type Assets, type Format, type Pic, type Style } from '@/lib/flyer';

export default function FlyerMaker() {
  const cv = useRef<HTMLCanvasElement>(null), [a, setA] = useState<Assets | null>(null);
  const [style, setStyle] = useState<Style>('rally'), [format, setFormat] = useState<Format>('post'), [slogan, setSlogan] = useState(0);
  const [name, setName] = useState(''), [place, setPlace] = useState(''), [pic, setPic] = useState<Pic | null>(null), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);
  const looks = useRef<HTMLFieldSetElement>(null), drag = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    assets().then(setA, () => setMsg('The flyer images did not load. Refresh the page to try again.'));
    try { const s = JSON.parse(localStorage.getItem('malami-me') || '{}'); if (s.name) setName(String(s.name).slice(0, 26)); if (LGAS.includes(s.lga)) setPlace(s.lga); } catch { /* storage is optional */ }
  }, []);
  useEffect(() => { if (a && cv.current) drawFlyer(cv.current, a, { style, format, slogan, name, place, pic }); }, [a, style, format, slogan, name, place, pic]);
  // The small previews wait for a pause in typing or dragging.
  useEffect(() => { if (!a) return; const t = setTimeout(() => looks.current?.querySelectorAll('canvas').forEach((c, i) => drawFlyer(c, a, { style: STYLES[i].id, format: 'post', slogan, name, place, pic })), 180); return () => clearTimeout(t); }, [a, slogan, name, place, pic]);

  async function choose(file?: File) {
    if (!file) return; setMsg('');
    if (!file.type.startsWith('image/')) return setMsg('That file is not a picture. Choose a JPG or PNG.');
    if (file.size > 25e6) return setMsg('That picture is over 25 MB. Choose a smaller one.');
    try {
      const b = await createImageBitmap(file, { imageOrientation: 'from-image' }), k = Math.min(1, 1600 / Math.max(b.width, b.height));
      const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k)); c.getContext('2d')!.drawImage(b, 0, 0, c.width, c.height); b.close();
      setPic({ img: c, w: c.width, h: c.height, zoom: 1.05, x: 0, y: 0 });
    } catch { setMsg('This phone could not open that picture. Try a JPG or a screenshot of it.'); }
  }
  async function out(share: boolean) {
    if (!cv.current) return; if (!pic) return setMsg('Add your picture first.'); if (!name.trim()) return setMsg('Add your name first.');
    setBusy(true); setMsg('');
    try { const r = await save(cv.current, `sai-malami-${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'flyer'}.png`, share); setMsg(r === 'saved' ? 'Saved. Look in your downloads, then post it on WhatsApp.' : r === 'shared' ? 'Shared. Thank you!' : ''); }
    catch { setMsg('The flyer could not be saved. Try again.'); } finally { setBusy(false); }
  }
  const clamp = (n: number) => Math.max(-1, Math.min(1, n));
  return (
    <div className="maker">
      <div className="stage">
        <canvas ref={cv} width={1080} height={1350} role="img" aria-label="Preview of your campaign flyer" className={pic ? 'grab' : ''}
          onPointerDown={(e) => { if (!pic) return; drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { const d = drag.current; if (!d) return; const dx = (e.clientX - d.x) / 110, dy = (e.clientY - d.y) / 110; drag.current = { x: e.clientX, y: e.clientY }; setPic((p) => p && { ...p, x: clamp(p.x + dx), y: clamp(p.y + dy) }); }}
          onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)} />
      </div>
      <div className="tools">
        <label className="drop" htmlFor="photo" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); choose(e.dataTransfer.files[0]); }}>
          <strong>{pic ? 'Change your picture' : 'Add your picture'}</strong><span>It stays on your phone. We never upload it.</span>
          <input id="photo" type="file" accept="image/*" onChange={(e) => { choose(e.target.files?.[0]); e.target.value = ''; }} />
        </label>
        {pic && <label className="field" htmlFor="zoom">Picture size<input id="zoom" type="range" min="1" max="3" step="0.01" value={pic.zoom} onChange={(e) => setPic({ ...pic, zoom: +e.target.value })} /><small>Drag on the flyer to move your picture.</small></label>}
        <label className="field" htmlFor="fname">Your name<input id="fname" value={name} maxLength={26} autoComplete="name" onChange={(e) => setName(e.target.value)} /></label>
        <fieldset className="looks" ref={looks}><legend>Design</legend>{STYLES.map((s) => <button type="button" key={s.id} aria-pressed={s.id === style} onClick={() => setStyle(s.id)}><canvas width={1080} height={1350} aria-hidden="true" /><span>{s.label}</span></button>)}</fieldset>
        <details className="more"><summary>Change message, size or place</summary>
        <label className="field" htmlFor="fplace">Local government<select id="fplace" value={place} onChange={(e) => setPlace(e.target.value)}><option value="">Kebbi 2027</option>{LGAS.map((l) => <option key={l}>{l}</option>)}</select></label>
        <Pick title="Message" items={SLOGANS.map((s, i) => [i, `${s.small} ${s.big === 'MALAMI' ? 'Malami' : '· Sai Malami'}`] as const)} on={slogan} set={setSlogan} />
        <Pick title="Size" items={(Object.keys(FORMATS) as Format[]).map((f) => [f, FORMATS[f].label] as const)} on={format} set={setFormat} />
        </details>
        <div className="row"><button className="btn dark" disabled={!a || busy} onClick={() => out(false)}>Download flyer</button><button className="btn line" disabled={!a || busy} onClick={() => out(true)}>Share</button></div>
        <p className="msg" role="status">{msg}</p>
      </div>
    </div>
  );
}
function Pick<K extends string | number>({ title, items, on, set }: { title: string; items: (readonly [K, string])[]; on: K; set: (k: K) => void }) {
  return <fieldset className="pick"><legend>{title}</legend>{items.map(([k, l]) => <button type="button" key={k} aria-pressed={k === on} onClick={() => set(k)}>{l}</button>)}</fieldset>;
}
