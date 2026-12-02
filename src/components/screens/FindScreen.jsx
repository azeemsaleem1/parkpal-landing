// [x, y, free spaces] for each lot on the map.
const PINS = [[96, 214, 14], [262, 196, 6], [318, 352, 3], [128, 430, 9], [262, 600, 2], [96, 690, 11]];

function Pin({ x, y, n, lit }) {
  const w = n >= 10 ? 72 : 62;
  const fill = lit ? '#0B7A43' : '#B9BBC2';
  return (
    <g transform={`translate(${x} ${y})`} className="pc">
      <rect x={-w / 2} y="-48" width={w} height="38" rx="19" fill={fill} stroke="#fff" strokeWidth="3" />
      <path d="M-8 -11.5 L0 0 L8 -11.5Z" fill={fill} />
      <text x={-w / 2 + 14} y="-23" fontSize="14" fontWeight="500" fill="#fff" opacity=".85" style={{ fontFamily: 'var(--body)' }}>P</text>
      <text x={-w / 2 + 30} y="-22" fontSize="19" fontWeight="700" fill="#fff" style={{ fontFamily: 'var(--body)' }}>{lit ? n : '–'}</text>
    </g>
  );
}

export default function FindScreen({ u }) {
  const lit = PINS.map((_, k) => u > (k + 0.4) / (PINS.length + 0.6));
  const lots = lit.filter(Boolean).length;

  return (
    <>
      <svg width="390" height="844" viewBox="0 0 390 844">
        <rect width="390" height="844" fill="#E9E8E4" />
        <g fill="none" stroke="#fff" strokeLinecap="round">
          <path d="M-20 300 C 80 260 160 340 260 290 S 380 250 420 280" strokeWidth="16" />
          <path d="M60 -20 C 90 200 40 420 120 880" strokeWidth="14" />
          <path d="M-20 560 L420 500" strokeWidth="12" />
          <path d="M300 -20 L 280 880" strokeWidth="12" />
          <path d="M-20 130 L420 160" strokeWidth="9" />
          <path d="M190 -20 L 200 880" strokeWidth="6" />
          <path d="M-20 420 L420 440" strokeWidth="6" />
        </g>
        <circle cx="195" cy="470" r="22" fill="#111" opacity=".12">
          <animate attributeName="r" values="12;30;12" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle cx="195" cy="470" r="9" fill="#111" stroke="#fff" strokeWidth="3" />
        <g>{PINS.map(([x, y, n], k) => <Pin key={k} x={x} y={y} n={n} lit={lit[k]} />)}</g>
      </svg>
      <div className="chip search">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5" fill="none" stroke="#111" strokeWidth="2.2" /><path d="M15 15l5 5" stroke="#111" strokeWidth="2.2" strokeLinecap="round" /></svg>
        <span className="ph">Where are you parking?</span>
        <span className="av">JD</span>
      </div>
      <div className="peek">
        <div className="grab"><span /></div>
        <b>Nearby</b>
        <small>{lots} {lots === 1 ? 'lot' : 'lots'}</small>
      </div>
    </>
  );
}
