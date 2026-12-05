import { useEffect, useRef, useState } from 'react';

const LINKS = [
  ['#why', 'Why it matters'],
  ['#sign', 'Live sign'],
  ['#story', 'How it works'],
  ['#business', 'For businesses'],
];

export default function Nav() {
  const [light, setLight] = useState(false);
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  // Dark text over the light finale section.
  useEffect(() => {
    const target = document.getElementById('get');
    if (!target || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => setLight(es[0].isIntersecting), { rootMargin: '-40px 0px -92% 0px' });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  // Once the page scrolls, the bar becomes a blurred translucent layer that content passes under.
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the phone menu on Escape or a tap outside it.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e) => { if (e.key === 'Escape') { setMenu(false); btnRef.current?.focus(); } };
    const onDown = (e) => {
      if (!menuRef.current?.contains(e.target) && !btnRef.current?.contains(e.target)) setMenu(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [menu]);

  return (
    <header className={`nav${light ? ' light' : ''}${solid || menu ? ' solid' : ''}`}>
      <a className="brand" href="#top" aria-label="ParkPal home">
        <svg viewBox="0 0 344 240" aria-hidden="true"><use href="#pp" /></svg>
        PARKPAL
      </a>
      <nav className="links" aria-label="Sections">
        {LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <div className="nav-end">
        <a className="btn" href="#get"><span className="full">Get early access</span><span className="short">Early access</span></a>
        <button
          ref={btnRef}
          className={`menu-btn${menu ? ' open' : ''}`}
          type="button"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu}
          aria-controls="nav-menu"
          onClick={() => setMenu((m) => !m)}
        >
          <i /><i />
        </button>
      </div>
      <div id="nav-menu" ref={menuRef} className={`nav-menu${menu ? ' open' : ''}`} aria-hidden={!menu}>
        {LINKS.map(([href, label]) => (
          <a key={href} href={href} tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)}>{label}</a>
        ))}
      </div>
    </header>
  );
}
