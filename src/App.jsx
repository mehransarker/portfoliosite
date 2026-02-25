import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import CV from './components/CV';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      <div className="noise-overlay" />
      <div className="fog-container" />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <CV />
        <Contact />
      </main>
    </>
  );
}
