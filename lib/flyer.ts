export type Style = 'rally' | 'royal' | 'bold';
export type Format = 'post' | 'square' | 'story';
export const FORMATS: Record<Format, { label: string; h: number }> = { post: { label: 'Post 4:5', h: 1350 }, square: { label: 'Square', h: 1080 }, story: { label: 'Status / Story', h: 1920 } };
export const STYLES: { id: Style; label: string }[] = [{ id: 'rally', label: 'Green rally' }, { id: 'royal', label: 'Royal gold' }, { id: 'bold', label: 'Bold red' }];
export const SLOGANS = [
  { small: 'My vote is for', big: 'MALAMI' }, { small: 'I stand with', big: 'MALAMI' }, { small: 'Kebbi is ready', big: 'SAI MALAMI' }, { small: 'My family votes', big: 'MALAMI' },
];
export type Pic = { img: CanvasImageSource; w: number; h: number; zoom: number; x: number; y: number };
export type Assets = { man: HTMLImageElement; logo: HTMLImageElement; display: string; script: string; body: string };
type C = CanvasRenderingContext2D;

const img = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(src)); i.src = src; });
let cache: Promise<Assets> | null = null;
export function assets() {
  return (cache ??= (async () => {
    const s = getComputedStyle(document.documentElement), v = (n: string, f: string) => s.getPropertyValue(n).trim() || f;
    const a = { display: v('--font-display', 'Impact'), script: v('--font-script', 'cursive'), body: v('--font-body', 'sans-serif') };
    const [man, logo] = await Promise.all([img('/img/malami.webp'), img('/img/adc.png'), document.fonts.load(`40px ${a.display}`), document.fonts.load(`40px ${a.script}`), document.fonts.load(`800 40px ${a.body}`)]);
    return { man, logo, ...a };
  })().catch((e) => { cache = null; throw e; }));
}

const LOOK = {
  rally: { bg: ['#17b866', '#06713d', '#02301b'], ray: 'rgba(255,255,255,.10)', big: ['#ffffff', '#d9ffe9'], edge: '#02381f', small: '#ffd84d', strip: '#ffd84d', stripInk: '#06351e', ring: ['#fff3b8', '#e0a100'], base: '#012415', ink: '#ffffff' },
  royal: { bg: ['#14523a', '#062a1c', '#01100a'], ray: 'rgba(255,214,98,.10)', big: ['#fff6c9', '#e2a81f'], edge: '#4a2f00', small: '#ffffff', strip: '#b3161d', stripInk: '#ffffff', ring: ['#fff3b8', '#c98d0c'], base: '#010d08', ink: '#ffffff' },
  bold: { bg: ['#f2363b', '#b80f18', '#4f0308'], ray: 'rgba(255,255,255,.09)', big: ['#ffffff', '#ffe9b5'], edge: '#3a0205', small: '#ffe05c', strip: '#0a8a4a', stripInk: '#ffffff', ring: ['#ffffff', '#ffd84d'], base: '#2c0104', ink: '#ffffff' },
};

function rr(c: C, x: number, y: number, w: number, h: number, r: number) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function size(c: C, text: string, font: (n: number) => string, max: number, start: number) { let n = start; for (; n > 14; n -= 2) { c.font = font(n); if (c.measureText(text).width <= max) break; } return n; }
function cover(c: C, p: Pic, x: number, y: number, w: number, h: number) {
  const k = Math.max(w / p.w, h / p.h) * p.zoom, dw = p.w * k, dh = p.h * k;
  c.drawImage(p.img, x + (w - dw) / 2 + (p.x * (dw - w)) / 2, y + (h - dh) / 2 + (p.y * (dh - h)) / 2, dw, dh);
}

/** Draws the whole poster on a 1080-wide canvas. Everything happens in the browser. */
export function drawFlyer(cv: HTMLCanvasElement, a: Assets, o: { style: Style; format: Format; slogan: number; name: string; place: string; pic: Pic | null }) {
  const W = 1080, H = FORMATS[o.format].h, L = LOOK[o.style], S = SLOGANS[o.slogan]; cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!, lower = o.format === 'square' ? 372 : o.format === 'story' ? 560 : 452, split = H - lower, u = lower / 452;
  const cx = 660, cy = split * 0.48;
  let g = c.createRadialGradient(cx, cy, 30, cx, cy, H * 0.78); g.addColorStop(0, L.bg[0]); g.addColorStop(0.5, L.bg[1]); g.addColorStop(1, L.bg[2]); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = L.ray; for (let i = 0; i < 28; i += 2) { const q = (i / 28) * Math.PI * 2 + 0.1, d = (1 / 28) * Math.PI * 2; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(q) * 2400, cy + Math.sin(q) * 2400); c.lineTo(cx + Math.cos(q + d) * 2400, cy + Math.sin(q + d) * 2400); c.fill(); }
  // halftone corner
  c.fillStyle = L.small; for (let y = 0; y < 22; y++) for (let x = 0; x < 20; x++) { const r = 8 - (x + y) * 0.38; if (r > 0.6) { c.globalAlpha = 0.5; c.beginPath(); c.arc(W - 18 - x * 23 - (y % 2) * 11, 18 + y * 20, r, 0, 7); c.fill(); } } c.globalAlpha = 1;
  // ghost word
  c.save(); c.globalAlpha = 0.1; c.fillStyle = '#fff'; c.textAlign = 'left'; c.font = `${Math.min(470, split * 0.43)}px ${a.display}`; c.translate(-16, split * 0.62); c.rotate(-0.09); c.fillText('KEBBI', 0, 0); c.restore();
  // slanted ribbons behind him
  c.save(); c.translate(0, split * 0.8); c.rotate(-0.16); c.fillStyle = L.strip; c.fillRect(-100, 0, W + 300, 22); c.fillStyle = '#fff'; c.fillRect(-100, 30, W + 300, 9); c.restore();
  // Malami
  const mh = split * (o.format === 'story' ? 0.8 : 0.9), mw = mh * (a.man.width / a.man.height), mx = o.format === 'story' ? W / 2 - mw / 2 + 110 : 1080 - mw + mw * 0.12, my = split + 70 * u - mh;
  c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 50; c.shadowOffsetX = -14; c.shadowOffsetY = 12; c.drawImage(a.man, mx, my, mw, mh); c.restore();
  g = c.createLinearGradient(0, split - 190 * u, 0, split + 90 * u); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, L.base); c.fillStyle = g; c.fillRect(0, split - 190 * u, W, 282 * u); c.fillStyle = L.base; c.fillRect(0, split + 88 * u, W, H);
  // party block
  rr(c, 52, 48, 138, 126, 20); c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 22; c.fillStyle = '#fff'; c.fill(); c.restore(); c.save(); rr(c, 59, 55, 124, 112, 14); c.clip(); c.drawImage(a.logo, 59, 55, 124, 112); c.restore();
  c.textAlign = 'left'; c.fillStyle = L.ink; c.font = `34px ${a.display}`; c.fillText('AFRICAN DEMOCRATIC', 212, 104); c.fillText('CONGRESS', 212, 146);
  // supporter photo: its own framed badge, separate from his portrait
  const r = o.format === 'square' ? 142 : o.format === 'story' ? 205 : 172, px = 80 + r, py = split - r - (o.format === 'square' ? 30 : 62);
  c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 36; c.shadowOffsetY = 14; g = c.createLinearGradient(px - r, py - r, px + r, py + r); g.addColorStop(0, L.ring[0]); g.addColorStop(0.5, L.ring[1]); g.addColorStop(1, L.ring[0]); c.fillStyle = g; c.beginPath(); c.arc(px, py, r + 13, 0, 7); c.fill(); c.restore();
  c.save(); c.beginPath(); c.arc(px, py, r, 0, 7); c.clip(); c.fillStyle = '#dff3e8'; c.fillRect(px - r, py - r, r * 2, r * 2);
  if (o.pic) cover(c, o.pic, px - r, py - r, r * 2, r * 2);
  else { c.fillStyle = '#8fc3a8'; c.beginPath(); c.arc(px, py - r * 0.2, r * 0.36, 0, 7); c.fill(); c.beginPath(); c.ellipse(px, py + r * 0.85, r * 0.68, r * 0.58, 0, 0, 7); c.fill(); }
  c.restore();
  const nm = (o.name.trim() || 'Your name').toUpperCase(), f = (n: number) => `${n}px ${a.display}`, ns = size(c, nm, f, r * 2 + 40, 44 * (r / 172)), nw = Math.max(c.measureText(nm).width + 54, r * 1.5), ny = py + r - 12;
  c.save(); c.translate(px, ny); c.rotate(-0.035); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 14; c.shadowOffsetY = 6; rr(c, -nw / 2, -6, nw, ns + 26, 10); c.fillStyle = L.strip; c.fill(); c.shadowColor = 'transparent'; c.fillStyle = L.stripInk; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(nm, 0, ns / 2 + 8); c.restore();
  // headline: brush line, then extruded block letters
  const base = H - 128 * u, bf = (n: number) => `${n}px ${a.display}`, bs = size(c, S.big, bf, W - 130, 262 * u);
  c.save(); c.translate(W / 2, base); c.transform(1, -0.035, -0.07, 1, 0, 0); c.font = bf(bs); c.textAlign = 'center'; c.lineJoin = 'round';
  for (let i = 16; i > 0; i--) { c.fillStyle = L.edge; c.fillText(S.big, i * 0.9, i); }
  c.strokeStyle = L.edge; c.lineWidth = 12; c.strokeText(S.big, 0, 0); g = c.createLinearGradient(0, -bs * 0.85, 0, 0); g.addColorStop(0, L.big[0]); g.addColorStop(1, L.big[1]); c.fillStyle = g; c.fillText(S.big, 0, 0); c.restore();
  const ss = 92 * u; c.save(); c.translate(W * 0.6, base - bs * 0.86 - 22 * u); c.rotate(-0.06); c.textAlign = 'center'; c.font = `${ss}px ${a.script}`; c.lineJoin = 'round'; c.strokeStyle = L.edge; c.lineWidth = 13; c.strokeText(S.small, 0, 0); c.fillStyle = L.small; c.fillText(S.small, 0, 0); c.restore();
  // footer
  const fh = 74 * u, fy = H - fh; c.fillStyle = L.strip; c.fillRect(0, fy, W, fh); c.fillStyle = L.stripInk; c.textBaseline = 'middle'; c.textAlign = 'left';
  const left = 'ABUBAKAR MALAMI, SAN  |  FOR GOVERNOR, KEBBI STATE', fs = size(c, left, f, 700, 36 * u); c.fillText(left, 44, fy + fh / 2 + 2);
  const place = (o.place || 'KEBBI 2027').toUpperCase(); c.textAlign = 'right'; size(c, place, f, 250, fs); c.fillText(place, W - 44, fy + fh / 2 + 2); c.textBaseline = 'alphabetic';
}

export async function save(cv: HTMLCanvasElement, file: string, share: boolean) {
  const blob = await new Promise<Blob>((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error('image'))), 'image/png'));
  const f = new File([blob], file, { type: 'image/png' });
  if (share && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f], text: 'Sai Malami! Make your own flyer at ' + location.origin + '/flyer' }); return 'shared'; } catch (e) { if ((e as Error).name === 'AbortError') return 'cancelled'; } }
  const url = URL.createObjectURL(blob), l = document.createElement('a'); l.href = url; l.download = file; l.click(); setTimeout(() => URL.revokeObjectURL(url), 4000); return 'saved';
}
