import { useCallback } from 'react';
import SvgDefs from './components/SvgDefs.jsx';
import Splash from './components/Splash.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Sign from './components/Sign.jsx';
import Story from './components/Story.jsx';
import Manifesto from './components/Manifesto.jsx';
import Owners from './components/Owners.jsx';
import Finale from './components/Finale.jsx';
import LegalPages from './components/LegalPages.jsx';
import { useReveal } from './hooks/useReveal.js';

export default function App() {
  useReveal();
  const markReady = useCallback(() => document.body.classList.add('ready'), []);

  return (
    <>
      <SvgDefs />
      <Splash onReady={markReady} />
      <Nav />
      <main id="top">
        <Hero />
        <Sign />
        <Story />
        <Manifesto />
        <Owners />
        <Finale />
      </main>
      <LegalPages />
    </>
  );
}
