import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Academic from './components/Academic';
import Projects from './components/Projects';
// removed Leadership import
import SWOT from './components/SWOT';
import Languages from './components/Languages';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Academic />
      <Projects />
      {/* removed Leadership component */}
      <SWOT />
      <Languages />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
