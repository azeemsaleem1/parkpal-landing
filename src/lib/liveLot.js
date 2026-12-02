import { svgEl, prefersReducedMotion } from './svg.js';

/*
 * The hero's live parking lot: a 3200x1500 SVG of 4 rows x 28 bays, tilted in 3D by CSS.
 * Cars randomly arrive (gliding in with a green halo) and leave (their bay flashes green).
 * The lot drifts slowly and follows the pointer on desktop.
 *
 * Imperative on purpose: ~110 bays plus moving cars animate every frame, which is cheaper to
 * drive directly than through React renders. Returns a cleanup function.
 */
const COLS = 28, PX = 110, X0 = 60, BW = 100, BH = 190, AISLE = [380, 1040];
const ROWS = [{ y: 100, a: 0, dir: 1 }, { y: 470, a: 0, dir: -1 }, { y: 760, a: 1, dir: 1 }, { y: 1130, a: 1, dir: -1 }];
const TONES = ['#3A3F49', '#464C58', '#2E323A', '#515764', '#363A43', '#5B616E', '#2A2D34', '#434955'];
const tone = () => TONES[(Math.random() * TONES.length) | 0];

/* Smooth a polyline with quadratic corners, sampled for arc-length lookup. */
function rounded(pts, r) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const [p0, p1, p2] = [pts[i - 1], pts[i], pts[i + 1]];
    const l1 = Math.hypot(p0[0] - p1[0], p0[1] - p1[1]), l2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const dd = Math.min(r, l1 / 2, l2 / 2);
    const a = [p1[0] + ((p0[0] - p1[0]) / l1) * dd, p1[1] + ((p0[1] - p1[1]) / l1) * dd];
    const b = [p1[0] + ((p2[0] - p1[0]) / l2) * dd, p1[1] + ((p2[1] - p1[1]) / l2) * dd];
    for (let t = 0; t <= 1.001; t += 0.08) {
      const u = 1 - t;
      out.push([u * u * a[0] + 2 * u * t * p1[0] + t * t * b[0], u * u * a[1] + 2 * u * t * p1[1] + t * t * b[1]]);
    }
  }
  out.push(pts[pts.length - 1]);
  const cum = [0];
  for (let k = 1; k < out.length; k++) cum.push(cum[k - 1] + Math.hypot(out[k][0] - out[k - 1][0], out[k][1] - out[k - 1][1]));
  return { p: out, c: cum, L: cum[cum.length - 1] };
}
function at(path, s) {
  s = Math.max(0, Math.min(path.L, s));
  const c = path.c;
  let i = 1;
  while (i < c.length - 1 && c[i] < s) i++;
  const f = (s - c[i - 1]) / Math.max(1e-6, c[i] - c[i - 1]), a = path.p[i - 1], b = path.p[i];
  return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f };
}
function pos(path, s) {
  const q = at(path, s), a = at(path, Math.max(0, s - 10)), b = at(path, Math.min(path.L, s + 10));
  return { x: q.x, y: q.y, ang: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90 };
}

export function createLiveLot({ hero, lot, svg, onCount }) {
  const reduce = prefersReducedMotion();
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
  let alive = true;

  /* build the lot */
  svg.setAttribute('width', '3200');
  svg.setAttribute('height', '1500');
  svgEl('rect', { x: 0, y: 0, width: 3200, height: 1500, fill: '#0E0F12' }, svg);
  let d = '';
  ROWS.forEach((r) => {
    for (let c = 0; c <= COLS; c++) { const x = X0 + c * PX - 5; d += `M${x} ${r.y}V${r.y + BH}`; }
    d += `M${X0 - 5} ${r.dir > 0 ? r.y : r.y + BH}H${X0 + COLS * PX - 5}`;
  });
  svgEl('path', { d, stroke: '#2B2F37', 'stroke-width': 4, fill: 'none' }, svg);
  AISLE.forEach((y) => {
    let s = '';
    for (let x = 140; x < 3100; x += 300) s += `M${x} ${y - 20}l22 20l-22 20`;
    svgEl('path', { d: s, stroke: '#1B1E24', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  });
  svgEl('rect', { id: 'scanbar', x: 0, y: 0, width: 520, height: 1500, fill: 'url(#scang)' }, svg);
  const layer = svgEl('g', {}, svg), moving = svgEl('g', {}, svg);
  const bays = [];
  ROWS.forEach((r, ri) => {
    for (let c = 0; c < COLS; c++) {
      const bx = X0 + c * PX, cx = bx + BW / 2, cy = r.y + BH / 2;
      const occ = Math.random() < 0.84;
      const mark = svgEl('rect', { x: bx + 4, y: r.y + 4, width: BW - 8, height: BH - 8, rx: 10, class: 'bay-free' }, layer);
      mark.style.opacity = occ ? 0 : 1;
      const car = svgEl('use', { href: '#tc', width: 60, height: 120, x: -30, y: -60 }, layer);
      const face = Math.random() < 0.5 ? 0 : 180;
      car.setAttribute('transform', `translate(${cx} ${cy}) rotate(${face}) scale(1.2)`);
      car.style.color = tone();
      car.style.opacity = occ ? 1 : 0;
      bays.push({ c, r: ri, cx, cy, aisle: AISLE[r.a], dir: r.dir, occ, busy: false, car, mark, face });
    }
  });
  const freeCount = () => bays.reduce((n, b) => n + (b.occ ? 0 : 1), 0);
  const report = () => onCount(freeCount());
  report();

  /* cars arriving and leaving */
  const movers = [];
  function spawn(b, kind) {
    b.busy = true;
    const side = b.cx < 1600 ? -1 : 1, off = 700 + Math.random() * 300;
    const ex = Math.max(-120, Math.min(3320, b.cx + side * off));
    const path = kind === 'arrive'
      ? rounded([[ex, b.aisle], [b.cx, b.aisle], [b.cx, b.cy]], 120)
      : rounded([[b.cx, b.cy], [b.cx, b.aisle], [ex, b.aisle]], 120);
    const g = svgEl('g', {}, moving);
    if (kind === 'arrive') svgEl('ellipse', { rx: 120, ry: 150, fill: 'url(#halo)' }, g);
    const u = svgEl('use', { href: '#tc', width: 60, height: 120, x: -30, y: -60, transform: 'scale(1.2)' }, g);
    u.style.color = kind === 'arrive' ? '#F2F2F0' : b.car.style.color;
    if (kind === 'leave') b.car.style.opacity = 0;
    movers.push({ g, b, kind, path, t0: performance.now(), T: path.L * (kind === 'arrive' ? 3.2 : 3.6) + 500, fresh: false });
  }
  function step(now) {
    for (let i = movers.length - 1; i >= 0; i--) {
      const m = movers[i], x = Math.min(1, (now - m.t0) / m.T);
      const e = m.kind === 'arrive' ? 1 - Math.pow(1 - x, 2.2) : Math.pow(x, 1.9);
      const p = pos(m.path, m.path.L * e);
      if (!(isFinite(p.x) && isFinite(p.y) && isFinite(p.ang))) continue;
      m.g.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${p.ang})`);
      m.g.style.opacity = m.kind === 'arrive' ? Math.min(1, x * 7) : Math.min(1, (1 - x) * 7);
      if (m.kind === 'leave' && !m.fresh && e > 0.06) {
        m.fresh = true;
        m.b.occ = false;
        m.b.mark.style.opacity = 1;
        m.b.mark.classList.remove('fresh');
        void m.b.mark.getBoundingClientRect(); // restart the flash animation
        m.b.mark.classList.add('fresh');
        report();
      }
      if (x >= 1) {
        if (m.kind === 'arrive') {
          const b = m.b;
          b.occ = true;
          b.mark.style.opacity = 0;
          b.car.style.color = '#F2F2F0';
          b.face = b.dir > 0 ? 0 : 180;
          b.car.setAttribute('transform', `translate(${b.cx} ${b.cy}) rotate(${b.face}) scale(1.2)`);
          b.car.style.opacity = 1;
          later(() => { b.car.style.color = tone(); }, 1400);
          report();
        }
        m.b.busy = false;
        moving.removeChild(m.g);
        movers.splice(i, 1);
      }
    }
  }

  let vis = true, rafId = 0;
  const loop = (now) => { if (!vis || !alive) { rafId = 0; return; } step(now); rafId = requestAnimationFrame(loop); };
  function event() {
    if (vis && movers.length < 3) {
      const f = freeCount(), arrive = f > 22 ? true : f < 9 ? false : Math.random() < 0.5;
      const pool = bays.filter((b) => !b.busy && b.c >= 7 && b.c <= 21 && (arrive ? !b.occ : b.occ));
      if (pool.length) spawn(pool[(Math.random() * pool.length) | 0], arrive ? 'arrive' : 'leave');
    }
    later(event, 1500 + Math.random() * 1700);
  }
  if (!reduce) { later(event, 1800); rafId = requestAnimationFrame(loop); }
  const io = new IntersectionObserver((es) => {
    vis = es[0].isIntersecting;
    if (vis && !rafId && !reduce) rafId = requestAnimationFrame(loop);
  }, { threshold: 0 });
  io.observe(hero);

  /* sizing */
  function size() {
    const w = window.innerWidth, m = w <= 860;
    lot.style.setProperty('--lsc', m ? Math.max(0.6, w / 720) : Math.max(0.62, Math.min(1.02, w / 1500)));
    lot.style.setProperty('--lb', m ? '33%' : '-10%');
  }
  window.addEventListener('resize', size);
  size();

  /* pointer parallax + slow drift */
  let tx = 0, ty = 0, cx = 0, cy = 0, run = false, driftId = 0;
  function par() {
    cx += (tx - cx) * 0.06;
    cy += (ty - cy) * 0.06;
    lot.style.setProperty('--rz', (-6 + cx * -5).toFixed(2));
    lot.style.setProperty('--rx', (60 + cy * -4).toFixed(2));
    if (alive && Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002) requestAnimationFrame(par);
    else run = false;
  }
  const onPointer = (e) => {
    tx = e.clientX / window.innerWidth - 0.5;
    ty = e.clientY / window.innerHeight - 0.5;
    if (!run) { run = true; requestAnimationFrame(par); }
  };
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (!reduce && finePointer) hero.addEventListener('pointermove', onPointer);
  if (!reduce) {
    const t0 = performance.now();
    const drift = (now) => {
      if (!alive) return;
      if (vis && !run) lot.style.setProperty('--rz', (-6 + Math.sin(((now - t0) / 1000) * 0.18) * 1.6).toFixed(3));
      driftId = requestAnimationFrame(drift);
    };
    driftId = requestAnimationFrame(drift);
  }

  return () => {
    alive = false;
    timers.forEach(clearTimeout);
    cancelAnimationFrame(rafId);
    cancelAnimationFrame(driftId);
    io.disconnect();
    window.removeEventListener('resize', size);
    hero.removeEventListener('pointermove', onPointer);
    svg.replaceChildren();
  };
}
