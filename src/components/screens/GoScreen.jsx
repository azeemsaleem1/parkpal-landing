import { useRef } from 'react';
import { usePathPlacement } from '../../hooks/usePathPlacement.js';

const ROUTE = 'M70 800 L70 640 Q70 600 110 598 L262 580 Q296 578 296 544 L296 330';
const TURNS = ['Head north on Main St', 'Turn right on Oak Ave', 'Lot entrance on your right', 'You have arrived'];

export default function GoScreen({ u }) {
  const routeRef = useRef(null);
  const carTransform = usePathPlacement(routeRef, u);
  const turn = TURNS[Math.min(3, Math.floor(u * 3.99))];
  const eta = Math.max(0, Math.ceil(4 * (1 - u)));

  return (
    <>
      <svg width="390" height="844" viewBox="0 0 390 844">
        <rect width="390" height="844" fill="#E9E8E4" />
        <g fill="none" stroke="#fff" strokeLinecap="round">
          <path d="M-20 560 L420 500" strokeWidth="12" />
          <path d="M300 -20 L 280 880" strokeWidth="12" />
          <path d="M-20 300 C 80 260 160 340 260 290 S 380 250 420 280" strokeWidth="16" />
          <path d="M60 -20 C 90 200 40 420 120 880" strokeWidth="14" />
        </g>
        <path d={ROUTE} fill="none" stroke="#CFE0FA" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" pathLength="1000" />
        <path
          ref={routeRef}
          d={ROUTE}
          fill="none"
          stroke="#0B63CE"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1000"
          strokeDasharray="1000"
          strokeDashoffset={1000 * (1 - u)}
        />
        <g transform="translate(296 318)">
          <rect x="-36" y="-48" width="72" height="38" rx="19" fill="#0B7A43" stroke="#fff" strokeWidth="3" />
          <path d="M-8 -11.5 L0 0 L8 -11.5Z" fill="#0B7A43" />
          <text x="-22" y="-23" fontSize="14" fontWeight="500" fill="#fff" opacity=".85" style={{ fontFamily: 'var(--body)' }}>P</text>
          <text x="-6" y="-22" fontSize="19" fontWeight="700" fill="#fff" style={{ fontFamily: 'var(--body)' }}>14</text>
        </g>
        <g transform={carTransform} style={{ color: '#111' }}>
          <use href="#car" width="26" height="52" x="-13" y="-26" />
        </g>
      </svg>
      <div className="chip turn"><span>{turn}</span></div>
      <div className="chip bottom"><b style={{ fontWeight: 600 }}>{eta} min</b><span className="muted">· 0.2 mi · Maps</span></div>
    </>
  );
}
