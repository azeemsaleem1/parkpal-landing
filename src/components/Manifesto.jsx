import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/svg.js';

// Each row repeats one phrase; `dir` sets which way it drifts. `hi` = solid white, `gr` = green, none = outline.
const ROWS = [
  { dir: -1, items: [['No more circling.', ''], ['No more circling.', 'hi'], ['No more circling.', ''], ['No more circling.', 'hi']] },
  { dir: 1, items: [['No more guessing.', 'hi'], ['No more guessing.', ''], ['No more guessing.', 'hi'], ['No more guessing.', '']] },
  { dir: -1, items: [['No more late.', 'gr'], ['No more late.', ''], ['No more late.', 'gr'], ['No more late.', ''], ['No more late.', 'gr'], ['No more late.', '']] },
];

function Car({ carRef }) {
  return (
    <div className="lane">
      <svg ref={carRef} className="c" viewBox="-30 -60 60 120"><use href="#tc" width="60" height="120" x="-30" y="-60" /></svg>
    </div>
  );
}

/** Big drifting words with cars driving between rows; both speed up while you scroll. */
export default function Manifesto() {
  const secRef = useRef(null);
  const rowRefs = useRef([]);
  const carRefs = [useRef(null), useRef(null)];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const rows = rowRefs.current, cars = carRefs.map((r) => r.current);
    const pos = rows.map(() => 0), cp = [0.1, 0.55];
    let vis = false, lastY = window.scrollY, vel = 0, last = performance.now(), raf = 0;
    const io = new IntersectionObserver((es) => { vis = es[0].isIntersecting; }, { rootMargin: '200px' });
    io.observe(secRef.current);
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const y = window.scrollY;
      vel += (y - lastY - vel) * 0.12;
      lastY = y;
      if (vis) {
        rows.forEach((r, i) => {
          const h = r.firstElementChild.scrollWidth / 2;
          pos[i] += ROWS[i].dir * (70 + Math.min(900, Math.abs(vel) * 40)) * dt * (vel < 0 ? -1 : 1) * (i === 1 ? 1.25 : 1);
          if (h > 0) pos[i] = ((pos[i] % h) + h) % h;
          r.firstElementChild.style.transform = `translate3d(${-pos[i]}px,0,0)`;
        });
        cars.forEach((c, i) => {
          cp[i] = (cp[i] + dt * (0.075 + Math.min(0.5, Math.abs(vel) * 0.012)) * (i ? -1 : 1) + 1) % 1;
          const x = cp[i] * (window.innerWidth + 200) - 100;
          c.style.transform = `translate3d(${x}px,0,0) rotate(${i ? -90 : 90}deg)`;
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const row = (i) => (
    <div className="mrow" ref={(el) => { rowRefs.current[i] = el; }}>
      <div className="mt">
        {ROWS[i].items.map(([text, cls], k) => <span key={k} className={cls}>{text}</span>)}
      </div>
    </div>
  );

  return (
    <section className="manifesto" id="mani" ref={secRef} aria-hidden="true">
      {row(0)}
      <Car carRef={carRefs[0]} />
      {row(1)}
      <Car carRef={carRefs[1]} />
      {row(2)}
    </section>
  );
}
