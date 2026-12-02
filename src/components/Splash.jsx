import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'pp-splash';
const DURATION_MS = 4000;
const READY_MS = 3300; // the curtain starts opening at 3.2s
const EASE_OUT = { calcMode: 'spline', keyTimes: '0;1', keySplines: '.4 0 .2 1', fill: 'freeze' };
const EASE_SNAP = { calcMode: 'spline', keyTimes: '0;1', keySplines: '.12 .75 .25 1', fill: 'freeze' };

function shouldShow() {
  if (typeof window === 'undefined') return false;
  const mobile = window.matchMedia('(max-width: 860px)').matches;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false;
  try { seen = sessionStorage.getItem(STORAGE_KEY) === '1'; } catch { /* storage blocked */ }
  return mobile && !reduce && !seen;
}

/** Fade-up text used for the wordmark and tagline. */
function RiseText({ begin, children, ...props }) {
  return (
    <text textAnchor="middle" fontSize="15" opacity="0" style={{ fontFamily: 'var(--body)' }} {...props}>
      {children}
      <animate attributeName="opacity" from="0" to="1" begin={begin} dur="0.8s" {...EASE_OUT} />
      <animateTransform attributeName="transform" type="translate" from="0 8" to="0 0" begin={begin} dur="0.8s" {...EASE_OUT} />
    </text>
  );
}

/**
 * One half of the curtain. Both halves draw the full intro (logo halves meeting, seam flash,
 * wordmark, tagline); each is clipped to its side, then slides off-screen to reveal the page.
 */
function Curtain({ clip, exitTo }) {
  return (
    <g clipPath={`url(#${clip})`}>
      <rect x="-200" y="-200" width="800" height="1300" fill="#0B0B0C" />
      {[['hl', -190], ['hr', 190]].map(([logoClip, from]) => (
        <g key={logoClip} opacity="0">
          <animate attributeName="opacity" from="0" to="1" begin="0.2s" dur="0.35s" {...EASE_OUT} />
          <g>
            <g transform="translate(111,322) scale(.4884)" fill="#fff">
              <g clipPath={`url(#${logoClip})`}><use href="#pp" /></g>
            </g>
            <animateTransform attributeName="transform" type="translate" from={`${from} 0`} to="0 0" begin="0.2s" dur="1.25s" {...EASE_SNAP} />
          </g>
        </g>
      ))}
      <rect x="194" y="322" width="2" height="117" fill="#34D27B" opacity="0">
        <animate attributeName="opacity" values="0;1;0" keyTimes="0;.25;1" begin="1.35s" dur=".7s" fill="freeze" />
      </rect>
      <RiseText x="197.5" y="488" fontWeight="500" letterSpacing="5.1" fill="#fff" begin="1.5s">PARKPAL</RiseText>
      <RiseText x="195" y="519" fill="#A1A1A6" begin="1.8s">Find a spot before you arrive.</RiseText>
      <animateTransform attributeName="transform" type="translate" from="0 0" to={`${exitTo} 0`} begin="3.2s" dur="1s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".75 0 .2 1" />
    </g>
  );
}

/**
 * Mobile-only intro: shown once per browser session, tap to skip.
 * Calls `onReady` as the curtain opens (or immediately when the splash is skipped).
 */
export default function Splash({ onReady }) {
  const [show, setShow] = useState(shouldShow);
  const svgRef = useRef(null);

  // Start the SMIL timeline from zero when the splash mounts.
  useLayoutEffect(() => {
    if (show) svgRef.current?.setCurrentTime?.(0);
  }, [show]);

  useEffect(() => {
    if (!show) { onReady(); return; }
    try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch { /* storage blocked */ }
    document.body.classList.add('lock');
    const ready = setTimeout(onReady, READY_MS);
    const t = setTimeout(() => setShow(false), DURATION_MS);
    return () => {
      clearTimeout(ready);
      clearTimeout(t);
      document.body.classList.remove('lock');
    };
  }, [show, onReady]);

  if (!show) return null;

  return (
    <div id="splash" aria-hidden="true" onClick={() => setShow(false)}>
      <svg ref={svgRef} viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" role="img" aria-label="ParkPal">
        <defs>
          <clipPath id="sl"><rect x="-200" y="-200" width="395" height="1300" /></clipPath>
          <clipPath id="sr"><rect x="195" y="-200" width="400" height="1300" /></clipPath>
        </defs>
        <Curtain clip="sl" exitTo={-440} />
        <Curtain clip="sr" exitTo={440} />
        <rect x="194.25" y="422" width="1.5" height="0" fill="#fff" opacity="0">
          <animate attributeName="height" from="0" to="1100" begin="2.8s" dur="0.4s" {...EASE_OUT} />
          <animate attributeName="y" from="422" to="-100" begin="2.8s" dur="0.4s" {...EASE_OUT} />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.2;.7;1" begin="2.8s" dur="1.3s" fill="freeze" />
        </rect>
      </svg>
    </div>
  );
}
