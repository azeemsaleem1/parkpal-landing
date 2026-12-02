import { useEffect, useState } from 'react';

export default function Nav() {
  const [light, setLight] = useState(false);

  // Switch to dark text once the light finale section reaches the top of the screen.
  useEffect(() => {
    const target = document.getElementById('get');
    if (!target || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => setLight(es[0].isIntersecting), { rootMargin: '-40px 0px -92% 0px' });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <header className={`nav${light ? ' light' : ''}`}>
      <a className="brand" href="#top" aria-label="ParkPal home">
        <svg viewBox="0 0 344 240" aria-hidden="true"><use href="#pp" /></svg>
        PARKPAL
      </a>
      <nav className="links" aria-label="Sections">
        <a href="#sign">Live sign</a>
        <a href="#story">How it works</a>
      </nav>
      <a className="btn" href="#get">Get the app</a>
    </header>
  );
}
