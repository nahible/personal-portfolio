import { useState, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative flex flex-col justify-center" style={{ minHeight: 'calc(100vh - 150px)', paddingBottom: '6rem' }}>
      <div className="flex flex-col justify-between">
        <div style={{ maxWidth: '800px' }}>
          <h1 className="mb-12">
            Software<br/>Engineer
          </h1>
          <div className="flex flex-wrap gap-4 mb-24">
            <span className="pill">⚛️ React</span>
            <span className="pill">🟢 Node.js</span>
            <span className="pill">🐍 Python</span>
            <span className="pill">⚡ Vite</span>
            <span className="pill">☁️ Next.js</span>
            <span className="pill">✨ Tailwind</span>
          </div>
        </div>

        <div className="flex justify-between items-end flex-wrap gap-8">
           <div style={{ maxWidth: '400px' }}>
             <p className="mb-4" style={{ fontWeight: 400, color: 'var(--text-main)' }}>
               Hi, I'm Bianca Blevins, a CS Student @ FSU and a Break Through Tech Fellow.
             </p>
             <p style={{ fontSize: '1rem' }}>
               I specialize in building elegant, intuitive digital experiences through clean architecture and modern web technologies.
             </p>
           </div>
           
           <div>
             <a href="mailto:biancablevins37@gmail.com" className="btn btn-primary">
               Let's Talk
             </a>
           </div>
        </div>
      </div>

      <div 
        className={`absolute left-0 right-0 text-center ${!isScrolled ? 'animate-bounce' : ''}`} 
        style={{ 
          bottom: '0',
          opacity: isScrolled ? 0 : 1,
          transition: 'opacity 0.4s ease',
          pointerEvents: isScrolled ? 'none' : 'auto'
        }}
      >
        <p className="font-handwritten mb-2" style={{ transform: 'rotate(-3deg)' }}>scroll for projects</p>
        <ArrowDown size={24} style={{ color: 'var(--text-muted)', margin: '0 auto' }} />
      </div>
    </section>
  );
}
