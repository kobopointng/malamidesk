'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { LGAS, OUTSIDE } from '@/lib/data';
import { assets, save, type Assets } from '@/lib/flyer';

export default function JoinForm() {
  const [err, setErr] = useState<Record<string, string>>({}), [fail, setFail] = useState(''), [busy, setBusy] = useState(false), [live, setLive] = useState({ name: '', lga: '' }), [me, setMe] = useState<{ name: string; lga: string } | null>(null);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget), v = (k: string) => String(f.get(k) ?? '');
    const body = { name: v('name'), phone: v('phone'), lga: v('lga'), website: v('website'), adult: f.has('consent'), consent: f.has('consent'), show: f.has('show') };
    setBusy(true); setErr({}); setFail('');
    try {
      const r = await fetch('/api/supporters', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), j = await r.json();
      if (r.ok) { const m = { name: body.name.trim(), lga: body.lga }; try { localStorage.setItem('malami-me', JSON.stringify(m)); } catch { /* optional */ } setMe(m); scrollTo({ top: 0 }); }
      else if (j.errors) { setErr(j.errors); document.getElementById('j-' + Object.keys(j.errors)[0])?.focus(); } else setFail(j.error || 'Something went wrong. Try again.');
    } catch { setFail('No connection. Your details were not sent. Try again.'); } finally { setBusy(false); }
  }
  if (me) return <Card {...me} />;
  const E = ({ k }: { k: string }) => (err[k] ? <em id={'e-' + k}>{err[k]}</em> : null), bad = (k: string) => ({ 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? 'e-' + k : undefined });
  return (
    <div className="join"><div className="jl"><h1>Stand up and be counted.</h1><p>Your supporter card is ready. Just add your name.</p><Preview {...live} /></div>
    <form className="form" onSubmit={submit} noValidate>
      <label className="field" htmlFor="j-name">Full name<input id="j-name" name="name" autoComplete="name" maxLength={60} onChange={(e) => setLive({ ...live, name: e.target.value })} {...bad('name')} />{E({ k: 'name' })}</label>
      <label className="field" htmlFor="j-phone">Phone number<input id="j-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0803 000 0000" {...bad('phone')} />{E({ k: 'phone' })}</label>
      <label className="field" htmlFor="j-lga">Local government<select id="j-lga" name="lga" defaultValue="" onChange={(e) => setLive({ ...live, lga: e.target.value })} {...bad('lga')}><option value="" disabled>Choose</option>{LGAS.map((l) => <option key={l}>{l}</option>)}<option>{OUTSIDE}</option></select>{E({ k: 'lga' })}</label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="check"><input id="j-consent" name="consent" type="checkbox" {...bad('consent')} /><span>I am 18 or older. You may keep my details and contact me about this campaign. <Link href="/privacy">How we use them</Link>{E({ k: 'consent' })}</span></label>
      <label className="check"><input name="show" type="checkbox" /><span>Show my first name on the website (optional).</span></label>
      <button className="btn dark" disabled={busy}>{busy ? 'Registering…' : 'Register my support'}</button><p className="msg bad" role="alert">{fail}</p>
    </form></div>
  );
}
function paint(cv: HTMLCanvasElement, a: Assets, name: string, lga: string) {
  const c = cv.getContext('2d')!, W = 1080, H = 680; let g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#12a45c'); g.addColorStop(1, '#023a21'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(255,255,255,.13)'; c.lineWidth = 1; for (let k = 0; k < 26; k++) { c.beginPath(); for (let x = 0; x <= W; x += 12) c.lineTo(x, 60 + k * 24 + 26 * Math.sin(x / 90 + k / 3)); c.stroke(); }
  c.drawImage(a.man, 600, 70, 528, 611); g = c.createLinearGradient(0, 540, 0, H); g.addColorStop(0, 'rgba(1,32,18,0)'); g.addColorStop(1, 'rgba(1,32,18,.9)'); c.fillStyle = g; c.fillRect(0, 540, W, 140);
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(50, 46, 134, 123, 16); c.fill(); c.drawImage(a.logo, 56, 52, 122, 111); c.font = `40px ${a.display}`; c.fillText('MALAMI DESK', 204, 104); c.fillStyle = '#ffd84d'; c.font = `28px ${a.display}`; c.fillText('KEBBI 2027', 204, 146);
  c.font = `64px ${a.script}`; c.fillText('Registered supporter', 56, 320); let n = 92; const t = name.toUpperCase().slice(0, 40); do c.font = `${n}px ${a.display}`; while (c.measureText(t).width > 500 && --n > 24); c.fillStyle = '#fff'; c.fillText(t, 56, 436); c.font = `600 34px ${a.body}`; c.fillText(lga, 56, 496);
}
function useCard(name: string, lga: string, fail?: () => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { let live = true; assets().then((a) => { if (live && ref.current) paint(ref.current, a, name, lga); }).catch(() => fail?.()); return () => { live = false; }; }, [name, lga]); // eslint-disable-line react-hooks/exhaustive-deps
  return ref;
}
function Preview({ name, lga }: { name: string; lga: string }) { return <div className="tilt"><canvas ref={useCard(name.trim() || 'Your name', lga || 'Your local government')} width={1080} height={680} role="img" aria-label="Preview of your supporter card" /></div>; }
function Card({ name, lga }: { name: string; lga: string }) {
  const [msg, setMsg] = useState(''), ref = useCard(name, lga, () => setMsg('Your registration is saved, but the card picture did not load.'));
  return <div className="done"><h1>Thank you, {name.split(' ')[0]}.</h1><p>You’re on the list. This is your supporter card.</p><div className="tilt"><canvas ref={ref} width={1080} height={680} role="img" aria-label={`Supporter card for ${name}, ${lga}`} /></div><div className="row"><button className="btn light" onClick={() => ref.current && save(ref.current, 'malami-supporter-card.png', false).then(() => setMsg('Card saved to your downloads.'), () => setMsg('The card could not be saved.'))}>Download my card</button><Link className="btn glass" href="/flyer">Make my flyer</Link></div><p className="msg" role="status">{msg}</p></div>;
}
