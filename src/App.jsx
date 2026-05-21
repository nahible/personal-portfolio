import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import CodaPage from './components/CodaPage';

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <Router>
      <div className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/coda" element={<CodaPage />} />
        </Routes>
        
        <footer className="py-16 text-center" style={{ marginTop: 'auto' }}>
          <p style={{ fontSize: '0.875rem' }}>© 2026 Bianca Blevins. Break Through Tech Fellow.</p>
        </footer>
      </div>
    </Router>
  );
}

function Home() {
  return (
    <main>
      <Hero />
      <Projects />
    </main>
  );
}

export default App;
