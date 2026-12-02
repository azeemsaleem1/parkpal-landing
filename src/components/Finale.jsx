import { MAIL } from '../data/site.js';

export default function Finale() {
  return (
    <section className="finale" id="get">
      <svg className="lg rv" viewBox="0 0 344 240" role="img" aria-label="ParkPal logo"><use href="#pp" /></svg>
      <h2 className="rv">See what is open<br />when you pull up.</h2>
      <p className="rv">
        ParkPal is coming to iPhone and Android. Ask for early access and we will let you know as soon as it is
        ready.
      </p>
      <div className="stores rv">
        <a className="btn dark" href={MAIL.ios}>Request iOS access</a>
        <a className="btn line" href={MAIL.android}>Request Android access</a>
      </div>

      <footer className="foot" id="contact">
        <div className="foot-grid">
          <div className="foot-brand">
            <svg viewBox="0 0 344 240" aria-hidden="true"><use href="#pp" /></svg>
            <p>Live parking availability. Spots are never held or reserved.</p>
          </div>
          <nav aria-label="Product">
            <h4>Product</h4>
            <a href="#sign">Live sign</a>
            <a href="#story">How it works</a>
            <a href="#business">For businesses</a>
          </nav>
          <nav aria-label="Businesses">
            <h4>Businesses</h4>
            <a href="#business">Cameras and live counts</a>
            <a href={MAIL.pilot}>Start a 30-day pilot</a>
          </nav>
          <nav aria-label="Company">
            <h4>Company</h4>
            <a href="#privacy">Privacy policy</a>
            <a href="#terms">Terms of use</a>
            <a href={MAIL.contact}>Contact</a>
          </nav>
        </div>
        <p className="foot-priv"><b>Privacy.</b> Camera footage is processed live, never recorded or stored, and never sold.</p>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} ParkPal</span>
          <span>Screens, lot names and numbers on this page are examples.</span>
        </div>
      </footer>
      <div className="wordmark" aria-hidden="true"><span>PARKPAL</span></div>
    </section>
  );
}
