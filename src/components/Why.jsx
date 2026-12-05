const SIDES = [
  {
    id: 'drivers',
    kick: 'For drivers',
    title: 'Get your time back',
    items: [
      ['Less circling', 'See which lots have space before you leave, then drive straight to one.'],
      ['Less gas', 'Every lap around a full lot burns fuel. Skip the laps.'],
      ['Less stress', 'No last-minute hunt for a space before a game, a show or an appointment.'],
    ],
  },
  {
    id: 'places',
    kick: 'For businesses',
    title: 'Give customers one less worry',
    items: [
      ['An easy arrival', 'People come more readily when they know parking will not be a hassle.'],
      ['More repeat visits', 'A smooth start is part of a good visit, and people return to places that are easy to get to.'],
      ['Calmer front doors', 'Fewer cars circling, fewer late and frustrated customers walking in.'],
    ],
  },
];

export default function Why() {
  return (
    <section className="why" id="why" aria-labelledby="wh">
      <div className="why-head">
        <div className="kick rv"><i />Why it matters</div>
        <h2 className="rv" id="wh"><span>Less circling.</span> <em>More coming back.</em></h2>
        <p className="rv">Good for the people parking, and for the places they are going.</p>
      </div>

      <div className="why-stat rv">
        <div className="why-num">17<small>hours</small></div>
        <p>
          The average US driver spends about 17 hours a year looking for parking, worth roughly
          <b> $345 per driver</b> in wasted time, fuel and emissions.
          <span className="why-src">Source: INRIX parking study, 2017</span>
        </p>
      </div>

      <div className="why-grid">
        {SIDES.map((side) => (
          <article key={side.id} className={`why-card rv ${side.id}`}>
            <div className="why-kick">{side.kick}</div>
            <h3>{side.title}</h3>
            <ul>
              {side.items.map(([h, p]) => (
                <li key={h}>
                  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg>
                  <div><b>{h}</b><span>{p}</span></div>
                </li>
              ))}
            </ul>
            {side.id === 'places' ? <a className="why-link" href="#business">How it works for your lot</a> : null}
          </article>
        ))}
      </div>
    </section>
  );
}
