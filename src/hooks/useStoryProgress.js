import { useEffect, useState } from 'react';

const clamp = (x) => Math.max(0, Math.min(1, x));

/**
 * Tracks how far the user has scrolled through a tall section split into `n` chapters.
 * Returns { ch, lp }: the active chapter index and the local progress (0..1) inside it.
 */
export function useStoryProgress(ref, n) {
  const [state, setState] = useState({ ch: 0, lp: 0 });

  useEffect(() => {
    let ticking = false;
    const frame = () => {
      const el = ref.current;
      if (!el) return;
      const span = el.offsetHeight - window.innerHeight;
      const t = clamp(-el.getBoundingClientRect().top / span);
      const raw = t * n;
      let ch = Math.min(n - 1, Math.floor(raw));
      let lp = raw - ch;
      if (t >= 1) { ch = n - 1; lp = 1; }
      setState((s) => (s.ch === ch && s.lp === lp ? s : { ch, lp }));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; frame(); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    frame();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, n]);

  return state;
}

/** Progress (0..1) of chapter `i` given the current story state. */
export const chapterProgress = ({ ch, lp }, i) => (ch > i ? 1 : ch < i ? 0 : lp);
