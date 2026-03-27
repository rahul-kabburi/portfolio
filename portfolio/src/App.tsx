import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />

      </main>
      <footer className="footer">
        <p>
          Get in Touch -
          <a href="mailto:rahul.rkabburi@gmail.com" target="_blank" rel="noopener noreferrer">
            rahul.rkabburi@gmail.com
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
