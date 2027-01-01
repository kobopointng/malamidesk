'use client';
import { useEffect, useRef } from 'react';
import type * as T from 'three';

type P = { x: number; y: number; px: number; py: number };
const CARDS = [
  { word: 'SECURITY', line: 'Safe farms, safe roads, safe schools', a: '#0b7a45', b: '#04371f', ink: '#ffffff', gold: '#ffd35c' },
  { word: 'EDUCATION', line: 'Every child back in the classroom', a: '#fff6dc', b: '#f3dc9b', ink: '#0a3d25', gold: '#b3261e' },
  { word: 'HEALTH', line: 'Care that reaches all 21 LGAs', a: '#d3262b', b: '#7f0f16', ink: '#ffffff', gold: '#ffd35c' },
  { word: 'FARMING', line: 'Put Kebbi agriculture to work', a: '#e9fbf1', b: '#a9e3c3', ink: '#0a3d25', gold: '#0b7a45' },
];
const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

function guilloche(c: CanvasRenderingContext2D, w: number, h: number, col: string, cy: number, r0: number) {
  c.save(); c.strokeStyle = col; c.lineWidth = 1.1; c.globalAlpha = 0.3;
  for (let k = 0; k < 9; k++) {
    c.beginPath();
    for (let i = 0; i <= 360; i++) {
      const t = (i / 360) * Math.PI * 2, r = r0 + k * 11 + 20 * Math.sin(t * 12 + k * 0.5);
      c.lineTo(w / 2 + Math.cos(t) * r, cy + Math.sin(t) * r);
    }
    c.stroke();
  }
  for (let y = 0; y < h; y += 9) { c.beginPath(); for (let x = 0; x <= w; x += 8) c.lineTo(x, y + 5 * Math.sin(x / 26 + y / 40)); c.globalAlpha = 0.1; c.stroke(); }
  c.restore();
}
function face(k: (typeof CARDS)[number], back: boolean, man: HTMLImageElement, logo: HTMLImageElement, font: string) {
  const cv = document.createElement('canvas'); cv.width = 440; cv.height = 760;
  const c = cv.getContext('2d')!, g = c.createLinearGradient(0, 0, 440, 760);
  g.addColorStop(0, k.a); g.addColorStop(1, k.b); c.fillStyle = g; c.fillRect(0, 0, 440, 760);
  guilloche(c, 440, 760, k.ink, back ? 380 : 330, 110);
  c.strokeStyle = k.gold; c.lineWidth = 5; c.strokeRect(20, 20, 400, 720);
  c.textAlign = 'center'; c.fillStyle = k.ink;
  const fit = (s: string, y: number, size: number, max: number) => { do c.font = `${size}px ${font}`; while (c.measureText(s).width > max && --size > 12); c.fillText(s, 220, y); };
  if (!back) {
    fit('KEBBI 2027', 86, 46, 340);
    c.save(); c.beginPath(); c.ellipse(220, 328, 156, 208, 0, 0, 7); c.fillStyle = 'rgba(0,70,38,.92)'; c.fill(); c.clip();
    c.drawImage(man, 200, 0, 800, 1010, 46, 118, 348, 439); c.restore();
    c.beginPath(); c.ellipse(220, 328, 156, 208, 0, 0, 7); c.strokeStyle = k.gold; c.lineWidth = 7; c.stroke();
    c.fillStyle = k.ink; fit('MALAMI', 650, 104, 350);
    c.fillStyle = k.gold; fit(k.word, 712, 42, 340);
  } else {
    c.drawImage(logo, 120, 92, 200, 182);
    c.fillStyle = k.gold; fit(k.word, 400, 96, 360);
    c.fillStyle = k.ink; c.font = '600 32px system-ui, sans-serif';
    let line = '', y = 462;
    for (const w of k.line.split(' ')) { if (c.measureText(line + w).width > 320) { c.fillText(line.trim(), 220, y); line = ''; y += 42; } line += w + ' '; }
    c.fillText(line.trim(), 220, y); fit('SAI MALAMI', 690, 62, 340);
  }
  return cv;
}

export default function RopeStage() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, hero = canvas.parentElement!;
    let dead = false, stop = () => {};
    (async () => {
      const css = getComputedStyle(document.documentElement).getPropertyValue('--font-display').trim() || 'Impact';
      const [THREE, man, logo] = await Promise.all([import('three'), load('/img/malami.webp'), load('/img/adc.png'), document.fonts.load(`40px ${css}`).catch(() => null)]);
      if (dead) return;
      let gl: T.WebGLRenderer;
      try { gl = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch { return; } // the page is complete without the ropes
      gl.setPixelRatio(Math.min(devicePixelRatio, 2));
      const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 10, 8000);
      scene.add(new THREE.AmbientLight(0xffffff, 1.9));
      const sun = new THREE.DirectionalLight(0xffffff, 1.7); sun.position.set(-300, 500, 900); scene.add(sun);
      const calm = matchMedia('(prefers-reduced-motion: reduce)');
      const shape = (w: number, h: number, r: number) => {
        const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
        s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
      };
      const slab = (w: number, h: number, r: number, d: number, front: HTMLCanvasElement | HTMLImageElement, back: HTMLCanvasElement | HTMLImageElement) => {
        const grp = new THREE.Group(), s = shape(w, h, r);
        grp.add(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2), new THREE.MeshStandardMaterial({ color: 0xf4f1e6, roughness: 0.5 })));
        [front, back].forEach((img, i) => {
          const geo = new THREE.ShapeGeometry(s, 10), p = geo.attributes.position, uv = geo.attributes.uv;
          for (let n = 0; n < p.count; n++) uv.setXY(n, p.getX(n) / w + 0.5, p.getY(n) / h + 0.5);
          const tx = new THREE.Texture(img); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.needsUpdate = true;
          const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tx, roughness: 0.42, metalness: 0.05 }));
          m.position.z = (d / 2 + 0.4) * (i ? -1 : 1); if (i) m.rotation.y = Math.PI; grp.add(m);
        });
        return grp;
      };
      const sh = document.createElement('canvas'); sh.width = sh.height = 128;
      { const c = sh.getContext('2d')!, g = c.createRadialGradient(64, 64, 8, 64, 64, 64); g.addColorStop(0, 'rgba(0,18,10,.55)'); g.addColorStop(1, 'rgba(0,18,10,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }
      const shTex = new THREE.CanvasTexture(sh);
      const R = 12, SEG = 48, CW = 112, CH = 193, TILE = 62;
      const ropes = CARDS.map((k, i) => {
        const tile = slab(TILE, TILE * 0.91, 12, 7, logo, logo), card = slab(CW, CH, 11, 4, face(k, false, man, logo, css), face(k, true, man, logo, css));
        tile.userData = { i, part: 0 }; card.userData = { i, part: 1 };
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((SEG + 1) * 6), 3));
        const idx: number[] = []; for (let s = 0; s < SEG; s++) idx.push(s * 2, s * 2 + 1, s * 2 + 2, s * 2 + 1, s * 2 + 3, s * 2 + 2); geo.setIndex(idx);
        const line = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xdff7ea, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })); line.frustumCulled = false;
        const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }));
        scene.add(shadow, line, tile, card);
        return { tile, card, line, shadow, pts: [] as P[], rest: [] as number[], yaw: 0, vyaw: 0, face: 0, ax: 0, on: true, phase: i * 1.7 };
      });
      let W = 0, H = 0, S = 1;
      const layout = () => {
        const nw = hero.clientWidth, nh = hero.clientHeight; if (nw === W && nh === H) return;
        W = nw; H = nh; const small = W < 820; S = small ? 0.66 : Math.min(1.12, Math.max(0.8, W / 1360));
        gl.setSize(W, H, false); cam.aspect = W / H; cam.position.z = H / 2 / Math.tan((14 * Math.PI) / 180); cam.updateProjectionMatrix();
        const spot = small ? [[0.15, 0.36], [0, 0], [0, 0], [0.85, 0.3]] : [[0.085, 0.52], [0.235, 0.38], [0.775, 0.55], [0.915, 0.46]];
        ropes.forEach((r, i) => {
          r.on = !(small && (i === 1 || i === 2)); [r.tile, r.card, r.line, r.shadow].forEach((o) => (o.visible = r.on));
          r.ax = spot[i][0] * W; const L = spot[i][1] * H;
          r.rest = [...Array(R).fill(L / R), 44 * S, CH * S];
          let y = -12; const drop = calm.matches ? 0 : 1;
          r.pts = Array.from({ length: R + 3 }, (_, n) => { if (n) y += r.rest[n - 1] * (drop ? 0.3 : 1); const x = r.ax + drop * n * (i % 2 ? 7 : -7); return { x, y, px: x, py: y }; });
          r.tile.scale.setScalar(S); r.card.scale.setScalar(S);
        });
      };
      let grab: { r: (typeof ropes)[number]; n: number; dx: number; dy: number; x: number; y: number; id: number; sx: number; sy: number; moved: boolean } | null = null;
      let wind = 0, lastX = 0;
      const step = (dt: number, t: number) => {
        for (const r of ropes) {
          if (!r.on) continue;
          const p = r.pts, total = r.rest.reduce((a, b) => a + b, 0);
          for (let n = 1; n < p.length; n++) {
            const q = p[n], vx = (q.x - q.px) * 0.9955, vy = (q.y - q.py) * 0.9955; q.px = q.x; q.py = q.y;
            const air = calm.matches ? 0 : Math.sin(t * 0.9 + r.phase) * 26 + wind * (0.3 + n / p.length);
            q.x += vx + air * dt * dt; q.y += vy + 2300 * dt * dt;
          }
          for (let it = 0; it < 22; it++) {
            p[0].x = r.ax; p[0].y = -12;
            if (grab?.r === r) {
              let tx = grab.x - grab.dx, ty = grab.y - grab.dy; const ex = tx - r.ax, ey = ty + 12, d = Math.hypot(ex, ey), m = total * 1.06;
              if (d > m) { tx = r.ax + (ex / d) * m; ty = -12 + (ey / d) * m; } p[grab.n].x = tx; p[grab.n].y = ty;
            }
            for (let n = 0; n < p.length - 1; n++) {
              const a = p[n], b = p[n + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - r.rest[n]) / d;
              const wa = n === 0 ? 0 : n > R - 1 ? 0.35 : 0.5, wb = n === 0 ? 1 : 1 - wa;
              a.x += dx * f * wa; a.y += dy * f * wa; b.x -= dx * f * wb; b.y -= dy * f * wb;
            }
          }
          const e = p[R + 2], v = (e.x - e.px) / dt;
          r.vyaw += ((r.face + Math.max(-0.9, Math.min(0.9, v / 900)) + (calm.matches ? 0 : Math.sin(t * 0.7 + r.phase) * 0.16) - r.yaw) * 46 - r.vyaw * 7) * dt; r.yaw += r.vyaw * dt;
        }
        wind *= 0.985;
      };
      const draw = () => {
        const X = (x: number) => x - W / 2, Y = (y: number) => H / 2 - y;
        for (const r of ropes) {
          if (!r.on) continue; const p = r.pts, a = p[R - 1], m = p[R], t = p[R + 1], b = p[R + 2];
          r.tile.position.set(X(m.x), Y(m.y), 14); r.tile.rotation.set(0, r.yaw * 0.35, Math.atan2(t.x - a.x, t.y - a.y));
          const rot = Math.atan2(b.x - t.x, b.y - t.y);
          r.card.position.set(X((t.x + b.x) / 2), Y((t.y + b.y) / 2), 12); r.card.rotation.set(0, 0, rot); r.card.rotateY(r.yaw);
          r.shadow.position.set(X((t.x + b.x) / 2) + 14, Y((t.y + b.y) / 2) - 20, -40); r.shadow.rotation.z = rot; r.shadow.scale.set(CW * S * 1.7, CH * S * 1.45, 1);
          const pos = r.line.geometry.attributes.position as T.BufferAttribute, w = 1.3;
          for (let s = 0; s <= SEG; s++) {
            const u = (s / SEG) * (R + 1), n = Math.min(R, Math.floor(u)), f = u - n, g = (k: number) => p[Math.max(0, Math.min(R + 1, k))], c0 = g(n - 1), c1 = g(n), c2 = g(n + 1), c3 = g(n + 2);
            const cr = (q0: number, q1: number, q2: number, q3: number) => 0.5 * (2 * q1 + (q2 - q0) * f + (2 * q0 - 5 * q1 + 4 * q2 - q3) * f * f + (3 * q1 - q0 - 3 * q2 + q3) * f * f * f);
            const x = cr(c0.x, c1.x, c2.x, c3.x), y = cr(c0.y, c1.y, c2.y, c3.y), dx = c2.x - c1.x, dy = c2.y - c1.y, d = Math.hypot(dx, dy) || 1;
            pos.setXYZ(s * 2, X(x - (dy / d) * w), Y(y + (dx / d) * w), 2); pos.setXYZ(s * 2 + 1, X(x + (dy / d) * w), Y(y - (dx / d) * w), 2);
          }
          pos.needsUpdate = true;
        }
        gl.render(scene, cam);
      };
      const ray = new THREE.Raycaster();
      const at = (e: { clientX: number; clientY: number }) => { const b = canvas.getBoundingClientRect(); return { x: ((e.clientX - b.left) * W) / b.width, y: ((e.clientY - b.top) * H) / b.height }; };
      const hit = (e: { clientX: number; clientY: number }) => {
        const q = at(e); ray.setFromCamera(new THREE.Vector2((q.x / W) * 2 - 1, 1 - (q.y / H) * 2), cam);
        const h = ray.intersectObjects(ropes.filter((r) => r.on).flatMap((r) => [r.tile, r.card]), true)[0]; return h?.object.parent?.userData as { i: number; part: number } | undefined;
      };
      const free = (e: Event) => !(e.target as Element).closest('a,button');
      const down = (e: PointerEvent) => {
        if (!free(e) || (e.pointerType === 'mouse' && e.button)) return; const h = hit(e); if (!h) return;
        const r = ropes[h.i], q = at(e); let n = R; if (h.part) n = Math.hypot(q.x - r.pts[R + 1].x, q.y - r.pts[R + 1].y) < (CH * S) / 2.6 ? R + 1 : R + 2;
        grab = { r, n, dx: q.x - r.pts[n].x, dy: q.y - r.pts[n].y, x: q.x, y: q.y, id: e.pointerId, sx: q.x, sy: q.y, moved: false };
        hero.style.cursor = 'grabbing'; e.preventDefault(); run();
      };
      const move = (e: PointerEvent) => {
        const q = at(e);
        if (grab) { if (e.pointerId !== grab.id) return; grab.x = q.x; grab.y = q.y; if (Math.hypot(q.x - grab.sx, q.y - grab.sy) > 7) grab.moved = true; return; }
        if (e.pointerType === 'mouse' && q.y < H && q.y > 0) { wind = Math.max(-260, Math.min(260, wind + (q.x - lastX) * 1.6)); lastX = q.x; hero.style.cursor = free(e) && hit(e) ? 'grab' : ''; }
      };
      const up = (e: PointerEvent) => { if (!grab || e.pointerId !== grab.id) return; if (!grab.moved) grab.r.face += Math.PI; grab = null; hero.style.cursor = ''; };
      const touch = (e: TouchEvent) => { const t = e.touches[0]; if (free(e) && hit(t)) e.preventDefault(); }; // a finger on a card swings it; anywhere else scrolls
      hero.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
      hero.addEventListener('touchstart', touch, { passive: false });
      let raf = 0, prev = 0, acc = 0, seen = true;
      const tick = (ms: number) => {
        raf = 0; const dt = Math.min(0.05, (ms - prev) / 1000 || 0); prev = ms; acc += dt; layout();
        while (acc >= 1 / 120) { step(1 / 120, ms / 1000); acc -= 1 / 120; }
        draw(); if (seen && !document.hidden) raf = requestAnimationFrame(tick);
      };
      const run = () => { if (!raf && !dead) { prev = performance.now(); raf = requestAnimationFrame(tick); } };
      // The hero stays pinned under the page, so visibility follows the scroll position. Scrolling also stirs the ropes.
      let sy = scrollY; const scrolled = () => { wind = Math.max(-130, Math.min(130, wind + (scrollY - sy) * 0.7)); sy = scrollY; seen = scrollY < (H || innerHeight); if (seen) run(); };
      scrolled(); addEventListener('scroll', scrolled, { passive: true });
      document.addEventListener('visibilitychange', run);
      layout(); canvas.dataset.ready = '1'; run();
      stop = () => {
        cancelAnimationFrame(raf); removeEventListener('scroll', scrolled); document.removeEventListener('visibilitychange', run); hero.removeEventListener('pointerdown', down); hero.removeEventListener('touchstart', touch);
        removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
        scene.traverse((o) => { const m = o as T.Mesh; if (m.isMesh) { m.geometry.dispose(); const mt = m.material as T.MeshStandardMaterial; mt.map?.dispose(); mt.dispose(); } }); gl.dispose();
      };
    })().catch((e) => console.error('Ropes unavailable', e));
    return () => { dead = true; stop(); };
  }, []);
  return <canvas ref={ref} className="ropes" aria-hidden="true" />;
}
