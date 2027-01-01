'use client';
import { useState } from 'react';
import { Header } from '@/components/Chrome';
export default function Page() {
  const [key, setKey] = useState(''), [msg, setMsg] = useState('');
  async function go(e: React.FormEvent) { e.preventDefault(); setMsg('Checking…');
    try { const r = await fetch('/api/export', { method: 'POST', headers: { 'x-admin-key': encodeURIComponent(key) } }); if (!r.ok) return setMsg((await r.json()).error); const b = await r.blob(), u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = 'malami-supporters.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); setMsg('Downloaded. Keep this file private.'); } catch { setMsg('No connection.'); } }
  return <><Header solid /><main id="main" className="wrap page prose"><h1>Supporter list</h1><form className="form" onSubmit={go}><label className="field" htmlFor="key">Admin key<input id="key" type="password" autoComplete="current-password" value={key} onChange={(e) => setKey(e.target.value)} /></label><button className="btn dark">Download list (CSV)</button><p className="msg" role="status">{msg}</p></form></main></>;
}
