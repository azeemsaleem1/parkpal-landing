import { useEffect, useState } from 'react';

/** Phone frame height (px) and the scale that fits a 390x844 screen inside it. */
function measure() {
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  const mobile = vw <= 860;
  const ph = mobile
    ? Math.max(260, Math.min(vh * (vh < 700 ? 0.44 : 0.54), ((vw - 40) * 844) / 390, 560))
    : Math.min(vh * 0.8, 740);
  const scale = (ph - 2 * ph * 0.012) / 844;
  return { ph, scale };
}

export function usePhoneSize() {
  const [size, setSize] = useState(measure);
  useEffect(() => {
    const onResize = () => setSize(measure());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size;
}
