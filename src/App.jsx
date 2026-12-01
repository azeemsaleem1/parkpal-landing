import SvgDefs from './components/SvgDefs.jsx';
import Splash from './components/Splash.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Story from './components/Story.jsx';
import Marquee from './components/Marquee.jsx';
import Finale from './components/Finale.jsx';

export default function App() {
  return (
    <>
      <SvgDefs />
      <Splash />
      <Nav />
      <main id="top">
        <Hero />
        <Story />
        <Marquee />
        <Finale />
      </main>
      <footer>© ParkPal</footer>
    </>
  );
}
