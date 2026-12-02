const LOTS = [
  { name: 'North Lot', addr: '120 Main St', dist: '0.2 mi', free: 14, total: 47, closest: true },
  { name: 'East Lot', addr: '48 Oak Ave', dist: '0.4 mi', free: 3, total: 30 },
  { name: 'South Deck', addr: '9 Elm St', dist: '0.6 mi', free: 0, total: 60 },
];

export default function ChooseScreen({ u }) {
  return (
    <>
      <svg width="390" height="844" viewBox="0 0 390 844">
        <rect width="390" height="844" fill="#E9E8E4" />
        <g fill="none" stroke="#fff" strokeLinecap="round">
          <path d="M-20 60 C 80 20 160 100 260 50 S 380 10 420 40" strokeWidth="16" />
          <path d="M60 -20 C 90 40 40 80 120 120" strokeWidth="14" />
        </g>
      </svg>
      <div className="sheet" />
      <div className="grabber"><span /></div>
      <div className="sheet-title">Nearby<small>3 lots</small></div>
      {LOTS.map((lot, i) => (
        <div
          key={lot.name}
          className={`card lotc${i === 0 && u > 0.35 ? ' sel' : ''}${lot.free === 0 ? ' full' : ''}`}
          style={{ top: 196 + i * 150 }}
        >
          <div className="lt">
            <div>
              <b>{lot.name}{lot.closest && <span className="tag">CLOSEST</span>}</b>
              <small>{lot.addr}</small>
              <small className="d">{lot.dist}</small>
            </div>
            <div className="n">
              <span>{lot.free ? lot.free : 'Full'}</span>
              {lot.free > 0 && <small>free</small>}
            </div>
          </div>
          <div className="bar">
            <i style={{ width: `${(lot.free / lot.total) * 100}%` }} />
            <small>{lot.free} of {lot.total} · Live</small>
          </div>
        </div>
      ))}
      <div className={`gobtn pair${u > 0.6 ? ' on' : ''}`}>
        <span className="go">Start</span>
        <span className="lv">Live view</span>
      </div>
    </>
  );
}
