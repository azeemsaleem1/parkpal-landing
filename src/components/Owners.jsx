import { MAIL } from '../data/site.js';

const STEPS = [
  ['Overhead cameras', 'Mounted on poles above the lot, as many as it takes to cover every bay. No construction.'],
  ['A live count', 'ParkPal combines every camera into one count of open bays and keeps it current, second by second.'],
  ['A sign and the app', 'Drivers see the count on a sign at the entrance and in the app before they arrive.'],
  ['A 30-day pilot', 'Run it on your lot for 30 days, then decide whether to keep it.'],
];

// Bays in the diagram: [column, row, taken?]
const BAYS = [[0, 0, 1], [1, 0, 0], [2, 0, 1], [3, 0, 0], [4, 0, 1], [0, 1, 0], [1, 1, 1], [2, 1, 1], [3, 1, 0], [4, 1, 1]];

/** Phone layout of the diagram: cameras over the bays, then the sign, then the app, stacked top to bottom. */
function VerticalFlow() {
  return (
    <svg className="flow-v" viewBox="0 0 400 780" aria-hidden="true">
      <defs>
        <linearGradient id="ocone-v" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#34D27B" stopOpacity=".38" />
          <stop offset="1" stopColor="#34D27B" stopOpacity=".03" />
        </linearGradient>
      </defs>
      <polygon className="cone" points="112,52 16,330 208,330" fill="url(#ocone-v)" />
      <polygon className="cone" points="288,52 192,330 384,330" fill="url(#ocone-v)" />
      <g transform="translate(24,98)">
        {BAYS.map(([c, r, taken]) => (
          <g key={`${c}${r}`}>
            <rect
              x={c * 72} y={r * 120} width="64" height="100" rx="9"
              fill={taken ? 'none' : 'rgba(52,210,123,.10)'}
              stroke={taken ? '#2a2d33' : '#34D27B'} strokeWidth="2"
            />
            {taken ? <use href="#tc" width="38" height="76" x={c * 72 + 13} y={r * 120 + 12} style={{ color: '#7b808b' }} /> : null}
          </g>
        ))}
      </g>
      {[112, 288].map((x) => (
        <g key={x} transform={`translate(${x},22)`}>
          <path d="M0 0 V22" stroke="#3a3f47" strokeWidth="3" />
          <rect x="-26" y="14" width="52" height="24" rx="7" fill="#1c1f24" stroke="#3a3f47" />
          <circle cx="0" cy="26" r="7" fill="#34D27B" />
        </g>
      ))}
      <path className="dash" d="M200 346 V 386" fill="none" stroke="#34D27B" strokeWidth="2.5" opacity=".8" />
      <rect x="90" y="392" width="220" height="156" rx="24" fill="#060708" stroke="#23262c" />
      <text x="200" y="492" textAnchor="middle" fontSize="104" fill="#34D27B" style={{ fontFamily: 'var(--display)', fontWeight: 'var(--dw)', letterSpacing: 'var(--ls-n)' }}>04</text>
      <text x="200" y="530" textAnchor="middle" fontSize="20" fill="#8a8d95" letterSpacing="6" style={{ fontFamily: 'var(--body)' }}>FREE</text>
      <path className="dash" d="M200 552 V 590" fill="none" stroke="#34D27B" strokeWidth="2.5" opacity=".8" />
      <rect x="122" y="594" width="156" height="180" rx="28" fill="#E9E8E4" stroke="#2a2d33" strokeWidth="3" />
      <g fill="none" stroke="#fff" strokeLinecap="round">
        <path d="M118 650 C 160 630 220 668 282 640" strokeWidth="10" />
        <path d="M178 598 C 196 660 168 710 188 772" strokeWidth="9" />
      </g>
      <g fill="#0B7A43" stroke="#fff" strokeWidth="2">
        <rect x="140" y="620" width="34" height="20" rx="10" />
        <rect x="218" y="656" width="34" height="20" rx="10" />
        <rect x="160" y="690" width="34" height="20" rx="10" />
      </g>
      <rect x="136" y="726" width="128" height="38" rx="19" fill="#fff" stroke="#ECEAE3" />
      <circle cx="156" cy="745" r="6" fill="#0B7A43" />
      <text x="170" y="752" fontSize="19" fontWeight="600" fill="#111" style={{ fontFamily: 'var(--body)' }}>4 free</text>
    </svg>
  );
}

export default function Owners() {
  return (
    <section className="owners" id="business" aria-labelledby="oh">
      <div className="own-head">
        <div>
          <div className="kick rv"><i />For businesses with parking</div>
          <h2 className="rv" id="oh"><span>Overhead cameras.</span> <em>Live counts.</em> <span>No construction.</span></h2>
        </div>
        <p className="rv">
          Theaters, arenas, car dealerships, offices, hotels, hospitals, campuses: anywhere drivers struggle to
          find a space. ParkPal turns overhead cameras covering the whole lot into one live count of open spaces, shown
          on a sign at the entrance and in the app before drivers arrive.
        </p>
      </div>

      <div className="own-flow rv" role="img" aria-label="Overhead cameras count open bays across the lot, then shows the number on a sign and in the app. Example only.">
        <VerticalFlow />
        <svg className="flow-h" viewBox="0 0 1000 340" aria-hidden="true">
          <defs>
            <linearGradient id="ocone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#34D27B" stopOpacity=".38" />
              <stop offset="1" stopColor="#34D27B" stopOpacity=".03" />
            </linearGradient>
          </defs>
          <polygon className="cone" points="105,60 4,330 206,330" fill="url(#ocone)" />
          <polygon className="cone" points="285,60 186,330 376,330" fill="url(#ocone)" />
          <g transform="translate(20,98)">
            {BAYS.map(([c, r, taken]) => (
              <g key={`${c}${r}`}>
                <rect
                  x={c * 72} y={r * 124} width="64" height="100" rx="9"
                  fill={taken ? 'none' : 'rgba(52,210,123,.10)'}
                  stroke={taken ? '#2a2d33' : '#34D27B'} strokeWidth="2"
                />
                {taken ? <use href="#tc" width="38" height="76" x={c * 72 + 13} y={r * 124 + 12} style={{ color: '#7b808b' }} /> : null}
              </g>
            ))}
          </g>
          <g transform="translate(105,30)">
            <path d="M0 0 V22" stroke="#3a3f47" strokeWidth="3" />
            <rect x="-26" y="14" width="52" height="24" rx="7" fill="#1c1f24" stroke="#3a3f47" />
            <circle cx="0" cy="26" r="7" fill="#34D27B" />
          </g>
          <g transform="translate(285,30)">
            <path d="M0 0 V22" stroke="#3a3f47" strokeWidth="3" />
            <rect x="-26" y="14" width="52" height="24" rx="7" fill="#1c1f24" stroke="#3a3f47" />
            <circle cx="0" cy="26" r="7" fill="#34D27B" />
          </g>
          <path className="dash" d="M392 230 C 436 230 436 170 480 170" fill="none" stroke="#34D27B" strokeWidth="2" opacity=".8" />
          <rect x="480" y="70" width="270" height="200" rx="24" fill="#060708" stroke="#23262c" />
          <text x="615" y="196" textAnchor="middle" fontSize="124" fill="#34D27B" style={{ fontFamily: 'var(--display)', fontWeight: 'var(--dw)', letterSpacing: 'var(--ls-n)' }}>04</text>
          <text x="615" y="242" textAnchor="middle" fontSize="20" fill="#8a8d95" letterSpacing="6" style={{ fontFamily: 'var(--body)' }}>FREE</text>
          <path className="dash" d="M752 170 H 808" fill="none" stroke="#34D27B" strokeWidth="2" opacity=".8" />
          <rect x="808" y="40" width="172" height="260" rx="30" fill="#E9E8E4" stroke="#2a2d33" strokeWidth="3" />
          <g fill="none" stroke="#fff" strokeLinecap="round">
            <path d="M796 120 C 850 100 900 150 996 110" strokeWidth="10" />
            <path d="M860 50 C 880 140 850 220 880 296" strokeWidth="9" />
          </g>
          <g fill="#0B7A43" stroke="#fff" strokeWidth="2">
            <rect x="830" y="84" width="36" height="22" rx="11" />
            <rect x="910" y="138" width="36" height="22" rx="11" />
            <rect x="862" y="184" width="36" height="22" rx="11" />
          </g>
          <rect x="824" y="238" width="140" height="44" rx="22" fill="#fff" stroke="#ECEAE3" />
          <circle cx="846" cy="260" r="6" fill="#0B7A43" />
          <text x="862" y="266" fontSize="19" fontWeight="600" fill="#111" style={{ fontFamily: 'var(--body)' }}>4 free</text>
        </svg>
      </div>

      <ol className="own-steps">
        {STEPS.map(([h, p], i) => (
          <li key={h} className="rv"><b>{String(i + 1).padStart(2, '0')}</b><h3>{h}</h3><p>{p}</p></li>
        ))}
      </ol>
      <p className="own-priv rv">
        <b>Privacy by design.</b>
        <span>The cameras look down at the bays. Footage is processed live, never recorded or stored, and never sold.</span>
        <a href="#privacy">Read the privacy policy</a>
      </p>
      <div className="own-cta rv">
        <a className="btn" href={MAIL.pilot}>Start a 30-day pilot</a>
        <a className="btn ghost" href="#story">See what drivers see</a>
      </div>
    </section>
  );
}
