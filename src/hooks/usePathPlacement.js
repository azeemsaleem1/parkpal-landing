import { useLayoutEffect, useState } from 'react';

/**
 * Returns an SVG transform that places an element at fraction `u` along the path in `pathRef`,
 * rotated to face the direction of travel.
 */
export function usePathPlacement(pathRef, u) {
  const [transform, setTransform] = useState('');

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    const t = Math.max(0, Math.min(1, u));
    const a = path.getPointAtLength(len * t);
    const b = path.getPointAtLength(Math.min(len, len * t + 2));
    const c = path.getPointAtLength(Math.max(0, len * t - 2));
    const ang = (Math.atan2(b.y - c.y, b.x - c.x) * 180) / Math.PI + 90;
    setTransform(`translate(${a.x} ${a.y}) rotate(${ang})`);
  }, [pathRef, u]);

  return transform;
}
