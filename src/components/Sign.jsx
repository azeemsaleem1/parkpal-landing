import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createMatrix } from '../lib/dotMatrix.js';
import { prefersReducedMotion } from '../lib/svg.js';

const INITIAL_LOTS = [
  { sign: 'NORTH LOT', name: 'North Lot', meta: '0.2 mi · Covered', v: 14 },
  { sign: 'EAST LOT', name: 'East Lot', meta: '0.4 mi · Open air', v: 3 },
  { sign: 'SOUTH DECK', name: 'South Deck', meta: '0.6 mi · Covered', v: 0 },
];
const CYCLE_MS = 5200;
const HOLD_MS = 14000;    // pause auto-advance after the user picks a lot

const fmt = (v) => (v <= 0 ? 'FULL' : String(v).padStart(3, '0'));

function nextValue(lot) {
  const r = Math.random();
  if (lot.v === 0) return r < 0.4 ? 1 : 0;
  if (lot.v === 1 && lot.name === 'South Deck' && r < 0.5) return 0;
  const step = (Math.random() < 0.5 ? -1 : 1) * (1 + (Math.random() < 0.3 ? 1 : 0));
  return Math.max(1, Math.min(29, lot.v + step));
}

export default function Sign() {
  const [lots, setLots] = useState(INITIAL_LOTS);
  const [cur, setCur] = useState(0);
  const nameRef = useRef(null);
  const numRef = useRef(null);
  const sectionRef = useRef(null);
  const barRefs = useRef([]);
  const matrix = useRef({});
  const curRef = useRef(0);
  const holdUntil = useRef(0);
  curRef.current = cur;

  useLayoutEffect(() => {
    matrix.current = { name: createMatrix(nameRef.current, 16), num: createMatrix(numRef.current, 4) };
  }, []);

  const value = lots[cur].v;
  useEffect(() => { matrix.current.name(lots[cur].sign); }, [cur]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    matrix.current.num(fmt(value));
  }, [cur, value]);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    let visible = false, started = false, raf = 0, t0 = 0;
    const timers = [];
    const setBars = (t) => {
      const held = Date.now() < holdUntil.current;
      barRefs.current.forEach((b, i) => { if (b) b.style.transform = `scaleX(${i === curRef.current && !held ? t : 0})`; });
    };
    const tickLive = () => {
      const i = (Math.random() * INITIAL_LOTS.length) | 0;
      setLots((prev) => {
        const v = nextValue(prev[i]);
        return prev.map((l, k) => (k === i ? { ...l, v } : l));
      });
      timers.push(setTimeout(tickLive, 2600 + Math.random() * 2600));
    };
    const cycle = (now) => {
      if (visible && !reduce) {
        if (Date.now() < holdUntil.current) { t0 = now; setBars(0); }
        else {
          const x = Math.min(1, (now - t0) / CYCLE_MS);
          setBars(x);
          if (x >= 1) { t0 = now; setCur((c) => (c + 1) % INITIAL_LOTS.length); }
        }
      } else t0 = now;
      raf = requestAnimationFrame(cycle);
    };
    const io = new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (visible && !started) {
        started = true;
        t0 = performance.now();
        timers.push(setTimeout(tickLive, 2500));
        raf = requestAnimationFrame(cycle);
      }
    }, { threshold: 0.25 });
    io.observe(sectionRef.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  const pick = (i) => {
    holdUntil.current = Date.now() + HOLD_MS;
    setCur(i);
  };

  return (
    <section className="signsec" id="sign" ref={sectionRef} aria-labelledby="sh">
      <h2 className="sign-h rv" id="sh">
        <div className="kick"><i />The idea</div>
        Read the sign <em>before</em> you get there.
      </h2>
      <div className="sign-grid">
        <div className={`board rv${value <= 0 ? ' full' : ''}`} role="img" aria-label="An example parking sign showing free spaces">
          <div className="board-top">
            <svg ref={nameRef} className="mx name" aria-hidden="true" />
            <span className="live"><i />Demo</span>
          </div>
          <svg ref={numRef} className="mx num" aria-hidden="true" />
          <div className="board-foot">
            <span>Spaces free</span>
            <span>Example data</span>
          </div>
        </div>
        <div>
          <div className="lots rv" role="tablist" aria-label="Nearby lots">
            {lots.map((l, i) => (
              <button
                key={l.name}
                className={`lot-b${l.v <= 0 ? ' zero' : ''}${i === cur ? ' on' : ''}`}
                role="tab"
                aria-selected={i === cur}
                onClick={() => pick(i)}
              >
                <span className="nm">{l.name}</span>
                <span className="sb">{l.meta}</span>
                <span className="st"><b>{l.v <= 0 ? 'Full' : l.v}</b>{l.v > 0 && <small>free</small>}</span>
                <u ref={(el) => { barRefs.current[i] = el; }} />
              </button>
            ))}
          </div>
          <div className="honest rv">
            <h3>It doesn't hold your spot.</h3>
            <p>
              Nothing is reserved and nothing is held. ParkPal shows what is open at this moment, the same number
              the sign at the entrance would show, and it changes as cars come and go. Use it as you arrive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
