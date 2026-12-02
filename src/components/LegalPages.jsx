import { useEffect, useRef, useState } from 'react';
import { MAIL } from '../data/site.js';

const UPDATED = 'December 2, 2026';

const PAGES = {
  privacy: {
    title: 'Privacy policy',
    lead: 'ParkPal shows live parking availability. We collect as little as we can, and we never sell your data.',
    sections: [
      ['Camera footage', 'At participating lots, cameras mounted overhead look down at the parking bays so ParkPal can tell which spaces are open. Footage is processed live. It is never recorded or stored, and never sold. The live view in the app shows what the cameras see at that moment.'],
      ['Your account', 'To create an account we ask for your name, email address, phone number and a password. We use your email to send a one-time code that confirms it is yours, and to help you reset your password. We never store your password in readable form. We also keep your device type and a notification token so the app can work on your phone.'],
      ['Your location', 'If you allow it, the app uses your device location to show nearby lots and their distance. We save only your most recent location with your account, not a history of where you have been. You can turn location access off at any time in your device settings.'],
      ['Directions', 'When you tap Start, the app opens Apple Maps or Google Maps with the lot as the destination. Those apps have their own privacy policies.'],
      ['Messages you send us', 'If you contact us, we use what you send only to reply and to handle the request you asked about.'],
      ['Deleting your account', 'You can delete your account at any time from your profile in the app. Once deleted, it is closed and can no longer be used to sign in.'],
      ['Spots are not held', 'ParkPal does not hold or reserve parking spots. It only shows what is open.'],
      ['Changes', 'If this policy changes, we will update this page and the date above.'],
    ],
  },
  terms: {
    title: 'Terms of use',
    lead: 'ParkPal shows live parking availability at participating lots. Please read these short terms before you use it.',
    sections: [
      ['Availability, not a reservation', 'ParkPal does not hold, reserve or guarantee a spot. A space shown as open can fill before you arrive. Use ParkPal as you arrive.'],
      ['Accuracy', 'Counts come from overhead cameras and can be wrong or delayed. Information is provided as is, with no promise that it is complete or current.'],
      ['Using it safely and legally', 'Follow the posted rules at each lot, including signs, time limits and payment. Do not use the app while driving.'],
      ['Example screens', 'Screens, lot names and numbers on the ParkPal website are examples. They are not live data and do not describe coverage at any real location.'],
      ['Changes', 'We may update these terms. Using ParkPal after a change means you accept the updated terms.'],
    ],
  },
};

const currentPage = () => {
  const h = window.location.hash.slice(1);
  return PAGES[h] ? h : null;
};

export default function LegalPages() {
  const [open, setOpen] = useState(currentPage);
  const [leaving, setLeaving] = useState(false);
  const panelRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    const onHash = () => setOpen(currentPage());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('lp-lock', !!open);
    if (!open) return undefined;
    lastFocus.current = document.activeElement;
    panelRef.current?.scrollTo(0, 0);
    panelRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const finish = () => {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    setLeaving(false);
    setOpen(null);
    lastFocus.current?.focus?.();
  };

  // Leave the way it came in: play the entrance in reverse, then remove the page.
  const close = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
    else setLeaving(true);
  };

  if (!open) return null;
  const page = PAGES[open];
  return (
    <div
      className={`lp open${leaving ? ' leaving' : ''}`}
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lp-h"
      tabIndex={-1}
      onAnimationEnd={(e) => { if (leaving && e.target === e.currentTarget) finish(); }}
    >
      <div className="lp-bar"><b>PARKPAL</b><button className="lp-x" type="button" onClick={close}>Close</button></div>
      <div className="lp-in">
        <h2 id="lp-h">{page.title}</h2>
        <p className="upd">Last updated {UPDATED}</p>
        <p className="lead">{page.lead}</p>
        {page.sections.map(([h, p]) => (
          <div key={h}><h3>{h}</h3><p>{p}</p></div>
        ))}
        <h3>Contact</h3>
        <p>Questions? <a href={MAIL.contact}>Contact us</a>.</p>
      </div>
    </div>
  );
}
