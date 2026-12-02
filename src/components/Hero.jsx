import { useEffect, useRef, useState } from 'react';
import { createLiveLot } from '../lib/liveLot.js';

const LINES = [<>Find a spot</>, <em>before</em>, <>you arrive.</>];

export default function Hero() {
  const heroRef = useRef(null);
  const lotRef = useRef(null);
  const svgRef = useRef(null);
  const [free, setFree] = useState(null);
  const [bump, setBump] = useState(false);

  useEffect(
    () => createLiveLot({ hero: heroRef.current, lot: lotRef.current, svg: svgRef.current, onCount: setFree }),
    []
  );

  // Nudge the counter up briefly whenever it changes.
  useEffect(() => {
    if (free === null) return;
    setBump(true);
    const t = setTimeout(() => setBump(false), 300);
    return () => clearTimeout(t);
  }, [free]);

  return (
    <section className="hero" id="hero" ref={heroRef} aria-labelledby="h1">
      <div className="stage" aria-hidden="true">
        <div className="lot" ref={lotRef}><svg ref={svgRef} viewBox="0 0 3200 1500" /></div>
      </div>
      <div className="shade" />

      <div className="hero-in">
        <div className="kick eyebrow fade"><i />Live parking availability</div>
        <h1 id="h1">
          {LINES.map((line, i) => (
            <span key={i} className="ln" style={{ '--i': i }}><span>{line}</span></span>
          ))}
        </h1>
        <div className="hero-bot">
          <p className="fade" style={{ '--i': 1 }}>
            ParkPal shows you open parking nearby, takes you straight to it, and lets you check the bay on a
            live camera before you pull in.
          </p>
          <div className="cta fade" style={{ '--i': 2 }}>
            <a className="btn" href="#get">Get the app</a>
            <a className="btn ghost" href="#sign">See it live</a>
          </div>
        </div>
      </div>

      <div className="hud fade" style={{ '--i': 3 }} aria-live="off">
        <div className={`hud-n${bump ? ' bump' : ''}`}>{free ?? ''}</div>
        <div className="hud-l"><b>spots open</b>in this lot, right now</div>
      </div>
    </section>
  );
}
