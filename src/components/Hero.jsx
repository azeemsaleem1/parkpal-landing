function SlideIn({ from, clip }) {
  return (
    <g clipPath={`url(#${clip})`}>
      <g>
        <use href="#pp" />
        <animateTransform
          attributeName="transform"
          type="translate"
          from={`${from} 0`}
          to="0 0"
          begin="0.15s"
          dur="1.4s"
          fill="freeze"
          calcMode="spline"
          keyTimes="0;1"
          keySplines=".12 .75 .25 1"
        />
      </g>
    </g>
  );
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="h1">
      <div>
        <h1 id="h1">Find a spot <em>before</em> you arrive.</h1>
        <p>
          ParkPal shows you open parking nearby, takes you straight to it, and lets you check the bay on a
          live camera before you pull in.
        </p>
        <div className="cta">
          <a className="btn" href="#get">Get the app</a>
          <a className="btn ghost" href="#story">Watch the drive</a>
        </div>
      </div>

      <div className="mark" role="img" aria-label="ParkPal logo">
        <svg viewBox="0 0 344 240" fill="#fff">
          <SlideIn from={-270} clip="hl" />
          <SlideIn from={270} clip="hr" />
          <rect x="170" y="0" width="4" height="240" fill="#34D27B" opacity="0">
            <animate attributeName="opacity" values="0;1;0" keyTimes="0;.25;1" begin="1.5s" dur=".8s" fill="freeze" />
          </rect>
        </svg>
      </div>

      <a className="scroll" href="#story">Scroll to drive ↓</a>
      <div className="lane" aria-hidden="true">
        <svg className="c" viewBox="-10 -20 20 40"><use href="#car" /></svg>
        <svg className="c two" viewBox="-10 -20 20 40"><use href="#car" /></svg>
      </div>
    </section>
  );
}
