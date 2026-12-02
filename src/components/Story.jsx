import { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTERS } from '../data/chapters.js';
import { usePhoneSize } from '../hooks/usePhoneSize.js';
import { prefersReducedMotion } from '../lib/svg.js';
import FindScreen from './screens/FindScreen.jsx';
import ChooseScreen from './screens/ChooseScreen.jsx';
import GoScreen from './screens/GoScreen.jsx';
import SeeScreen from './screens/SeeScreen.jsx';
import ParkScreen from './screens/ParkScreen.jsx';

const SCREENS = [
  { Comp: FindScreen },
  { Comp: ChooseScreen },
  { Comp: GoScreen },
  { Comp: SeeScreen },
  { Comp: ParkScreen },
];
const N = CHAPTERS.length;
const pad = (n) => String(n).padStart(2, '0');
const ease = (x) => 1 - Math.pow(1 - x, 3);
const progressOf = ({ ch, lp }, i) => (ch > i ? 1 : ch < i ? 0 : lp);
const isMobile = () => window.matchMedia('(max-width: 860px)').matches;
const AUTO_ADVANCE_MS = 1500;
const PEEK_DELAY_MS = 700;
const PEEK_MS = 1100;
const FLICK_PX_S = 350; // release speed that counts as a flick
/** Apple's momentum projection: how far a throw at `v` px/s carries before it stops. */
const project = (v, rate = 0.998) => ((v / 1000) * rate) / (1 - rate);
/** Progressive resistance past an edge: the further you pull, the less it follows. */
const rubberband = (over, dim, c = 0.55) => (over * dim * c) / (dim + c * over);

export default function Story() {
  const { ph, scale } = usePhoneSize();
  const [prog, setProg] = useState({ ch: 0, lp: 1 });
  const [hintOff, setHintOff] = useState(false);
  const storyRef = useRef(null);
  const trackRef = useRef(null);
  const worldRef = useRef(null);
  const slideRefs = useRef([]);
  const curRef = useRef(0);
  const visibleRef = useRef(false);
  const rafRef = useRef(0);
  const autoRef = useRef(0);
  const userRef = useRef(false);
  const peekedRef = useRef(false);
  const [peek, setPeek] = useState(false);

  const go = useCallback((i) => {
    const track = trackRef.current;
    i = Math.max(0, Math.min(N - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, []);

  const markUser = useCallback(() => {
    if (userRef.current) return;
    userRef.current = true;
    clearTimeout(autoRef.current);
    setHintOff(true);
  }, []);

  const scheduleAuto = useCallback((i) => {
    clearTimeout(autoRef.current);
    if (userRef.current || i >= N - 1 || !isMobile() || prefersReducedMotion()) return;
    autoRef.current = setTimeout(() => {
      if (!userRef.current && visibleRef.current && curRef.current === i) go(i + 1);
    }, AUTO_ADVANCE_MS);
  }, [go]);

  const play = useCallback((i) => {
    cancelAnimationFrame(rafRef.current);
    clearTimeout(autoRef.current);
    if (prefersReducedMotion()) { setProg({ ch: i, lp: 1 }); return; }
    const t0 = performance.now();
    const step = (now) => {
      const x = Math.min(1, (now - t0) / CHAPTERS[i].duration);
      setProg({ ch: i, lp: ease(x) });
      if (x < 1) rafRef.current = requestAnimationFrame(step);
      else scheduleAuto(i);
    };
    setProg({ ch: i, lp: 0 });
    rafRef.current = requestAnimationFrame(step);
  }, [scheduleAuto]);

  const activate = useCallback((i) => {
    if (i === curRef.current) return;
    curRef.current = i;
    if (visibleRef.current) play(i);
    else setProg({ ch: i, lp: 1 });
  }, [play]);

  const userGo = (i) => { markUser(); go(i); };

  const onPhoneTap = (e) => {
    if (!isMobile()) return;
    const r = e.currentTarget.getBoundingClientRect();
    userGo(curRef.current + (e.clientX - r.left > r.width / 2 ? 1 : -1));
  };

  const parallax = useCallback(() => {
    const track = trackRef.current;
    const w = track.clientWidth || 1, sl = track.scrollLeft;
    slideRefs.current.forEach((s, k) => {
      if (!s) return;
      const o = Math.max(-1.3, Math.min(1.3, (k * w - sl) / w));
      s.style.setProperty('--o', o.toFixed(3));
      s.style.setProperty('--a', Math.min(1, Math.abs(o)).toFixed(3));
    });
    worldRef.current.style.setProperty('--sx', sl.toFixed(1));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    let ticking = false, drag = null;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        parallax();
        const i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== curRef.current) activate(i);
      });
    };
    const onKey = (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); markUser(); go(curRef.current + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); markUser(); go(curRef.current - 1); }
    };
    // Mouse drag (touch uses native scrolling): track 1:1 from the grab point, stretch with
    // resistance past either end, and on release land where the throw is heading.
    const onDown = (e) => {
      markUser();
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      track.style.transition = '';
      track.style.transform = '';
      drag = { x: e.clientX, l: track.scrollLeft, samples: [[e.clientX, performance.now()]] };
      track.classList.add('drag');
    };
    const onMove = (e) => {
      if (!drag) return;
      const max = track.scrollWidth - track.clientWidth;
      const raw = drag.l - (e.clientX - drag.x);
      const over = raw < 0 ? raw : raw > max ? raw - max : 0;
      track.scrollLeft = Math.max(0, Math.min(max, raw));
      track.style.transform = over ? `translateX(${-Math.sign(over) * rubberband(Math.abs(over), track.clientWidth)}px)` : '';
      drag.samples.push([e.clientX, performance.now()]);
      if (drag.samples.length > 6) drag.samples.shift();
    };
    const onUp = () => {
      if (!drag) return;
      const w = track.clientWidth;
      // Release velocity of the content, px/s (positive = moving toward later slides).
      const [x0, t0] = drag.samples[0], [x1, t1] = drag.samples[drag.samples.length - 1];
      const v = t1 - t0 > 0 && performance.now() - t1 < 100 ? -((x1 - x0) / (t1 - t0)) * 1000 : 0;
      const projected = track.scrollLeft + project(v);
      const cur = curRef.current;
      // A deliberate flick pages in its direction; otherwise land on the slide nearest the projected stop.
      const target = Math.abs(v) > FLICK_PX_S ? cur + Math.sign(v) : Math.round(projected / w);
      const i = Math.max(cur - 1, Math.min(cur + 1, target));
      drag = null;
      track.classList.remove('drag');
      if (track.style.transform) {
        track.style.transition = 'transform .45s cubic-bezier(.2, .8, .2, 1)';
        track.style.transform = '';
      }
      go(i);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('keydown', onKey);
    track.addEventListener('pointerdown', onDown);
    track.addEventListener('touchstart', markUser, { passive: true });
    track.addEventListener('wheel', markUser, { passive: true });
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('keydown', onKey);
      track.removeEventListener('pointerdown', onDown);
      track.removeEventListener('touchstart', markUser);
      track.removeEventListener('wheel', markUser);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [activate, go, parallax, markUser]);

  useEffect(() => {
    const track = trackRef.current;
    track.scrollLeft = curRef.current * track.clientWidth;
    parallax();
  }, [ph, parallax]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) { visibleRef.current = true; return; }
    const timers = [];
    const io = new IntersectionObserver((es) => {
      const v = es[0].isIntersecting;
      if (v && !visibleRef.current) {
        visibleRef.current = true;
        play(curRef.current);
        if (!peekedRef.current && isMobile() && !prefersReducedMotion() && !userRef.current && curRef.current === 0) {
          peekedRef.current = true;
          timers.push(setTimeout(() => setPeek(true), PEEK_DELAY_MS));
          timers.push(setTimeout(() => setPeek(false), PEEK_DELAY_MS + PEEK_MS));
        }
      } else if (!v && visibleRef.current) {
        visibleRef.current = false;
        cancelAnimationFrame(rafRef.current);
        clearTimeout(autoRef.current);
      }
    }, { threshold: 0.5 });
    io.observe(storyRef.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(rafRef.current);
      clearTimeout(autoRef.current);
      timers.forEach(clearTimeout);
    };
  }, [play]);

  const { ch } = prog;

  return (
    <section id="story" ref={storyRef} aria-label="How ParkPal works" aria-roledescription="carousel" style={{ '--ph': `${ph}px` }}>
      <div className="world" ref={worldRef} aria-hidden="true" />
      <div className={`track${peek ? ' peeking' : ''}`} ref={trackRef} tabIndex={0}>
        {CHAPTERS.map((c, i) => {
          const { Comp, dark } = SCREENS[i];
          return (
            <div
              key={c.label}
              ref={(el) => { slideRefs.current[i] = el; }}
              className={`slide${i === ch ? ' act' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${N}`}
            >
              <div className="bgnum" aria-hidden="true">{pad(i + 1)}</div>
              <div className="copy">
                <div className="kick"><b>{pad(i + 1)}</b> / {pad(N)} &nbsp;·&nbsp; {c.label}</div>
                <h2>{c.title}</h2>
                <p>{c.body}</p>
              </div>
              <div className="phone-wrap" onClick={onPhoneTap}>
                <div className="phone">
                  <div className="isle" />
                  <div className="screen">
                    <div className="scr">
                      <div className={`inner${dark ? ' dark' : ''}`} style={{ '--s': scale }}>
                        <Comp u={progressOf(prog, i)} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <button className="arrow prev" aria-label="Previous step" disabled={ch === 0} onClick={() => userGo(ch - 1)}>&#8592;</button>
      <button className="arrow next" aria-label="Next step" disabled={ch === N - 1} onClick={() => userGo(ch + 1)}>&#8594;</button>
      <div className={`hint${hintOff ? ' off' : ''}`} aria-hidden="true">
        <span className="hint-pill">Swipe to see how it works <i>&#8594;</i></span>
      </div>
      <div className="rail" aria-label="Steps">
        {CHAPTERS.map((c, i) => (
          <button key={c.label} className={i === ch ? 'on' : ''} aria-label={`Step ${i + 1}: ${c.label}`} onClick={() => userGo(i)}>
            <span className="b"><i style={{ transform: `scaleX(${progressOf(prog, i)})` }} /></span>
            <span className="lbl"><b>{pad(i + 1)}</b>{c.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
