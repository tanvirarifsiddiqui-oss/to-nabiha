import Hero from './components/Hero.jsx';
import BAUSection from './components/BAUSection.jsx';
import Gallery from './components/Gallery.jsx';
import LetterSection from './components/LetterSection.jsx';
import Ending from './components/Ending.jsx';
import AmbientCursor from './components/AmbientCursor.jsx';

export default function App() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-midnight text-white">
      <AmbientCursor />
      <Hero />
      <BAUSection />
      <Gallery />
      <LetterSection />
      <Ending />
    </main>
  );
}
