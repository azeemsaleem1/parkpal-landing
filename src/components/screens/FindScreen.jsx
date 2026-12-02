const PINS = [[90, 210], [230, 200], [330, 330], [150, 420], [250, 640], [90, 700]];

/** Chapter 1: lots light up green on the map as `u` goes 0 → 1. */
export default function FindScreen({ u }) {
  const lit = PINS.map((_, k) => u > (k + 0.4) / (PINS.length + 0.6));
  const open = lit.filter(Boolean).length * 3;

  return (
    <>
      <svg width="390" height="844" viewBox="0 0 390 844">
        <rect width="390" height="844" fill="#F4F2EC" />
        <g fill="none" stroke="#E6E3DA" strokeLinecap="round">
          <path d="M-20 300 C 80 260 160 340 260 290 S 380 250 420 280" strokeWidth="16" />
          <path d="M60 -20 C 90 200 40 420 120 880" strokeWidth="14" />
          <path d="M-20 560 L420 500" strokeWidth="12" />
          <path d="M300 -20 L 280 880" strokeWidth="12" />
          <path d="M-20 130 L420 160" strokeWidth="9" />
        </g>
        <g>
          {PINS.map(([x, y], k) => (
            <g key={k} transform={`translate(${x} ${y})`}>
              <circle r="19" className="pc" fill={lit[k] ? '#0B7A43' : '#B9BBC2'} />
              <text y="6" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff" style={{ fontFamily: 'var(--body)' }}>P</text>
            </g>
          ))}
        </g>
        <circle cx="195" cy="470" r="9" fill="#0B63CE" stroke="#fff" strokeWidth="3" />
        <circle cx="195" cy="470" r="22" fill="#0B63CE" opacity=".15">
          <animate attributeName="r" values="12;30;12" dur="2.6s" repeatCount="indefinite" />
        </circle>
      </svg>
      <div className="chip search">Where to?&nbsp;<span>Navy Pier</span></div>
      <div className="chip bottom"><span className="dot" /><span>{open} open spots nearby</span></div>
    </>
  );
}
