import Header from './components/Header';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Footer from './components/Footer';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[#191919]">
      <Header />
      <main>
        <Hero />
        <Experience />
        <TechStack />
        <Projects />
        <Contact/>
      </main>
      <Footer />
    </div>
  );
}

export default App;