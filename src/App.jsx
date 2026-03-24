import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LocomotiveScroll from 'locomotive-scroll';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Certifications from './components/Certifications/Certifications';
import CV from './components/CV/CV';
import Contact from './components/Contact/Contact';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Loader from './components/Loader/Loader';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      const locomotiveScroll = new LocomotiveScroll();
      return () => locomotiveScroll.destroy();
    }
  }, [isLoading]);

  return (
    <div className="App">
      <CustomCursor />
      <AnimatePresence mode="wait">
        {isLoading && <Loader key="loader" onLoadingComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      
      {!isLoading && (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <CV />
            <Contact />
          </main>
        </>
      )}
    </div>
  );
}

export default App;
