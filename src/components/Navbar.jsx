import { Sun, Moon } from 'lucide-react';
import logo from '../assets/f0b9f3db-edd3-4376-902a-6a87cfb904e2.png';

export default function Navbar({ isDark, toggleTheme }) {
  return (
    <nav className="flex items-center justify-between pt-16 pb-8">
      <div className="flex items-center gap-2">
        <img src={logo} alt="Bianca logo" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em', margin: 0 }}>Bianca.</h2>
      </div>
      
      <div className="flex gap-8 items-center" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
        <a href="https://github.com/nahible" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'var(--text-main)' }}>GitHub</a>
        <a href="https://www.linkedin.com/in/bianca-blevins" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'var(--text-main)' }}>LinkedIn</a>
        <a href="mailto:biancablevins37@gmail.com" style={{ textDecoration: 'none', color: 'var(--text-main)' }}>Email</a>
        
        <button onClick={toggleTheme} className="btn btn-outline" style={{ padding: '0.5rem', borderRadius: '50%', display: 'flex' }} aria-label="Toggle Theme">
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </nav>
  );
}
