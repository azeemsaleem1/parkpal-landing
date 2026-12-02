// [x, y, width, height, free]
const SLOTS = [
  [24, 560, 86, 150, true], [118, 560, 86, 150, false], [212, 560, 86, 150, false], [306, 560, 80, 150, true],
  [20, 400, 58, 100, false], [96, 400, 52, 100, true], [166, 400, 48, 100, false], [232, 400, 46, 100, false],
];
const CAM_Y0 = 330;
const CAM_Y1 = 700;

/** Chapter 4: a scan line sweeps the live camera feed and labels each bay. */
export default function SeeScreen({ u }) {
  const sy = CAM_Y0 + (CAM_Y1 - CAM_Y0) * u;
  const done = u >= 1;
  const seen = SLOTS.map(([, y, , h]) => y + h <= sy + 60 || done);
  const freeCount = SLOTS.filter((s, i) => seen[i] && s[4]).length;

  return (
    <>
      <svg width="390" height="844" viewBox="0 0 390 844">
        <defs>
          <linearGradient id="cam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1D2027" />
            <stop offset="1" stopColor="#0E1013" />
          </linearGradient>
        </defs>
        <rect width="390" height="844" fill="url(#cam)" />
        <g stroke="#2A2E36" strokeWidth="2" fill="none">
          <path d="M0 330 L390 330" />
          <path d="M10 844 L150 330" />
          <path d="M110 844 L172 330" />
          <path d="M210 844 L218 330" />
          <path d="M310 844 L262 330" />
          <path d="M410 844 L286 330" />
          <path d="M-60 844 L100 330" />
        </g>
        <g>
          {SLOTS.map(([x, y, w, h, free], i) => {
            const c = free ? '#34D27B' : '#7D8391';
            const op = seen[i] ? 1 : 0;
            return (
              <g key={i}>
                <rect x={x} y={y} width={w} height={h} rx="8" fill={free ? 'rgba(52,210,123,.14)' : 'rgba(125,131,145,.12)'} stroke={c} strokeWidth="2" opacity={op} />
                <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize={h > 120 ? 15 : 12} fill={c} style={{ fontFamily: 'var(--body)' }} fontWeight="700" opacity={op}>
                  {free ? 'Free' : 'Taken'}
                </text>
              </g>
            );
          })}
        </g>
        <rect x="0" y={sy} width="390" height="2" fill="#34D27B" opacity={done ? 0 : 0.7} />
      </svg>
      <div className="chip cam camlive"><span className="dot sm" />Live · Level 2</div>
      <div className="chip cam camtxt"><span>{u >= 0.98 ? `${freeCount} free bays on this level` : 'Scanning bays…'}</span></div>
    </>
  );
}
