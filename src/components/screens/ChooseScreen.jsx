const LOTS = [
  { name: 'Grand Ave Garage', meta: '0.2 mi · Covered', free: 14 },
  { name: 'Ohio St Lot', meta: '0.4 mi · Open air', free: 3 },
  { name: 'Wabash Deck', meta: '0.6 mi · Covered', free: 0 },
];

/** Chapter 2: the first lot gets selected, then the Navigate button slides up. */
export default function ChooseScreen({ u }) {
  return (
    <>
      <svg width="390" height="844" viewBox="0 0 390 844">
        <rect width="390" height="844" fill="#F4F2EC" />
        <g fill="none" stroke="#E6E3DA" strokeLinecap="round" opacity=".9">
          <path d="M-20 300 C 80 260 160 340 260 290 S 380 250 420 280" strokeWidth="16" />
          <path d="M60 -20 C 90 200 40 420 120 880" strokeWidth="14" />
        </g>
      </svg>
      <div className="sheet" />
      <div className="grabber"><span /></div>
      <div className="sheet-title">Nearby</div>
      {LOTS.map((lot, i) => (
        <div
          key={lot.name}
          className={`card${i === 0 && u > 0.35 ? ' sel' : ''}${lot.free === 0 ? ' full' : ''}`}
          style={{ top: 190 + i * 108 }}
        >
          <b>{lot.name}</b>
          <small>{lot.meta}</small>
          <span className={`pill ${lot.free ? 'g' : 'x'}`}>{lot.free ? `${lot.free} free` : 'Full'}</span>
        </div>
      ))}
      <div className={`gobtn${u > 0.6 ? ' on' : ''}`}>Navigate</div>
    </>
  );
}
