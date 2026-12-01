import { useRef } from 'react';
import { usePathPlacement } from '../../hooks/usePathPlacement.js';

/** Chapter 5: the car pulls into the bay, then the "Parked" card appears. */
export default function ParkScreen({ u }) {
  const pathRef = useRef(null);
  const carTransform = usePathPlacement(pathRef, Math.min(1, u / 0.8));

  return (
    <>
      <svg width="390" height="844" viewBox="0 0 390 844">
        <rect width="390" height="844" fill="#F4F2EC" />
        <rect x="-10" y="330" width="410" height="120" fill="#ECE9E0" />
        <line x1="0" y1="390" x2="390" y2="390" stroke="#D5D2C8" strokeDasharray="12 10" strokeWidth="2" />
        <g stroke="#D5D2C8" strokeWidth="2">
          {[40, 125, 210, 295, 380].map((x) => <line key={x} x1={x} y1="450" x2={x} y2="580" />)}
        </g>
        <g style={{ color: '#B9BBC2' }}>
          {[67, 237, 322].map((x) => <use key={x} href="#car" width="30" height="60" x={x} y="475" />)}
        </g>
        <rect x="128" y="452" width="79" height="126" fill="#E4F6EC" stroke="#0B7A43" strokeWidth="2" strokeDasharray="6 5" />
        <path ref={pathRef} d="M-40 410 L140 410 C 168 410 168 424 168 460 L168 520" fill="none" stroke="none" />
        <g transform={carTransform} style={{ color: '#111' }}>
          <use href="#car" width="30" height="60" x="-15" y="-30" />
        </g>
      </svg>

      <div className={`done${u > 0.85 ? ' on' : ''}`}>
        <div className="row">
          <div className="badge">P</div>
          <div>
            <b>Parked in Bay 12</b>
            <span className="sub">Grand Ave Garage · Level 2</span>
          </div>
        </div>
        <div className="foot">Saved to your vehicle · Honda Civic</div>
      </div>
      <div className="chip entering">Entering Grand Ave Garage</div>
    </>
  );
}
