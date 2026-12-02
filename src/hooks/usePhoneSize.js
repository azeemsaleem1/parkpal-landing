import { useEffect, useState } from 'react';

/** Phone frame height (px) for the story slider, and the scale that fits a 390x844 screen inside it. */
function measure() {
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  const ph = vw <= 860
    ? Math.max(250, Math.min(vh - (vh < 700 ? 322 : 372), ((vw - 36) * 844) / 390, 640))
    : Math.max(430, Math.min(vh - 150, 940, ((vw * 0.42) * 844) / 390));
  return { ph, scale: (ph - 2 * ph * 0.012) / 844 };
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
