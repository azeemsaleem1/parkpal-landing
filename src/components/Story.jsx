import { useRef } from 'react';
import { CHAPTERS } from '../data/chapters.js';
import { useStoryProgress, chapterProgress } from '../hooks/useStoryProgress.js';
import { usePhoneSize } from '../hooks/usePhoneSize.js';
import FindScreen from './screens/FindScreen.jsx';
import ChooseScreen from './screens/ChooseScreen.jsx';
import GoScreen from './screens/GoScreen.jsx';
import SeeScreen from './screens/SeeScreen.jsx';
import ParkScreen from './screens/ParkScreen.jsx';

const SCREENS = [
  { Comp: FindScreen },
  { Comp: ChooseScreen },
  { Comp: GoScreen },
  { Comp: SeeScreen, dark: true },
  { Comp: ParkScreen },
];
const N = CHAPTERS.length;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Story() {
  const storyRef = useRef(null);
  const progress = useStoryProgress(storyRef, N);
  const { ph, scale } = usePhoneSize();
  const { ch } = progress;

  const jumpTo = (i) => {
    const story = storyRef.current;
    const top = story.offsetTop + (story.offsetHeight - window.innerHeight) * ((i + 0.02) / N);
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <section id="story" ref={storyRef} aria-label="How ParkPal works">
      <div className="pin">
        <div className="copy">
          <div className="num">0<b>{ch + 1}</b></div>
          {CHAPTERS.map((c, i) => (
            <article key={i} className={`chap${i === ch ? ' on' : ''}${i < ch ? ' past' : ''}`} aria-hidden={i !== ch}>
              <h2>{c.title}</h2>
              <p>{c.body}</p>
            </article>
          ))}
          <div className="steps" role="tablist" aria-label="Chapters">
            {CHAPTERS.map((_, i) => (
              <button key={i} role="tab" aria-selected={i === ch} aria-label={`Chapter ${i + 1}`} onClick={() => jumpTo(i)}>
                <i style={{ transform: `scaleX(${chapterProgress(progress, i)})` }} />
              </button>
            ))}
          </div>
        </div>

        <div className="phone-wrap">
          <div className="phone" style={{ '--ph': `${ph}px` }}>
            <div className="isle" />
            <div className="screen">
              {SCREENS.map(({ Comp, dark }, i) => (
                <div key={i} className={`scr${i === ch ? ' on' : ''}`}>
                  <div className={`inner${dark ? ' dark' : ''}`} style={{ '--s': scale }}>
                    <Comp u={chapterProgress(progress, i)} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
