// [x, y, width, height, state] — state: 'free', 'taken' or 'acc' (accessible, free).
const SLOTS = [
  [24, 380, 86, 150, 'free'], [118, 380, 86, 150, 'taken'], [212, 380, 86, 150, 'taken'], [306, 380, 80, 150, 'acc'],
  [24, 548, 86, 150, 'taken'], [118, 548, 86, 150, 'free'], [212, 548, 86, 150, 'taken'], [306, 548, 80, 150, 'taken'],
];
const COLOR = { free: '#34D27B', taken: '#F0524A', acc: '#4C93FF' };
const CAM_Y0 = 360;
const CAM_Y1 = 710;

export default function SeeScreen({ u }) {
  const sy = CAM_Y0 + (CAM_Y1 - CAM_Y0) * u;
  const done = u >= 1;
  const seen = SLOTS.map(([, y, , h]) => y + h <= sy + 60 || done);
  const free = SLOTS.filter((s, i) => seen[i] && s[4] !== 'taken').length;
  const taken = SLOTS.filter((s, i) => seen[i] && s[4] === 'taken').length;

  return (
    <>
      <div className="lvhead">
        <span className="bk">‹</span>
        <div><b>North Lot</b><small>Level 2</small></div>
      </div>
      <svg className="feed" width="390" height="440" viewBox="0 300 390 440">
        <defs>
          <linearGradient id="cam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2A2D33" />
            <stop offset="1" stopColor="#1A1C20" />
          </linearGradient>
        </defs>
        <rect y="300" width="390" height="440" fill="url(#cam)" />
        <g stroke="#3A3E46" strokeWidth="2">
          <path d="M0 539 H390" />
          {[20, 114, 208, 302, 390].map((x) => <path key={x} d={`M${x} 372 V706`} />)}
        </g>
        <g style={{ color: '#8A8F99' }}>
          {SLOTS.map(([x, y, w, h, s], i) => s === 'taken' && (
            <use key={i} href="#tc" width="52" height="104" x={x + w / 2 - 26} y={y + h / 2 - 52} />
          ))}
        </g>
        <g>
          {SLOTS.map(([x, y, w, h, s], i) => (
            <rect key={i} x={x + 3} y={y + 3} width={w - 6} height={h - 6} rx="4" fill="none" stroke={COLOR[s]} strokeWidth="3" opacity={seen[i] ? 1 : 0} />
          ))}
        </g>
        <rect x="0" y={sy} width="390" height="2" fill="#34D27B" opacity={done ? 0 : 0.6} />
      </svg>
      <div className="lvpill"><span className="dot sm" />LIVE</div>
      <div className="tiles">
        <div className="t g"><small>Free</small><b>{free}</b><em>incl. {seen[3] ? 1 : 0} accessible</em></div>
        <div className="t"><small>Occupied</small><b>{taken}</b></div>
        <div className="t"><small>Total</small><b>{SLOTS.length}</b></div>
      </div>
      <div className="gobtn on">Navigate here</div>
    </>
  );
}
