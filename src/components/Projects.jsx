import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: "Coda Project",
    tech: "React, Node.js",
    year: "2026",
    description: "A collaborative workspace tool built to streamline team productivity and manage projects seamlessly.",
    color: "#f0f4ff",
    href: "/coda"
  },
  {
    title: "Dino Dex",
    tech: "Next.js, API",
    year: "Coming Soon",
    description: "A comprehensive digital encyclopedia for dinosaurs featuring rich historical data and facts.",
    color: "#fff0f0"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32">
      <div className="flex justify-between items-end mb-24">
        <div>
          <span className="pill mb-8" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Selected Work</span>
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3rem)' }}>Building at the intersection of <br/> design and engineering.</h2>
        </div>
        <span style={{ fontSize: '3rem', fontWeight: 300, color: 'var(--text-muted)' }}>+2</span>
      </div>
      
      <div className="grid grid-cols-2">
        {projects.map((p, i) => (
          <div key={i} className="flex flex-col">
             {/* Image placeholder block */}
             <div 
               style={{ 
                 width: '100%', 
                 aspectRatio: '4/3', 
                 backgroundColor: 'var(--pill-bg)', 
                 borderRadius: '24px', 
                 marginBottom: '1.5rem',
                 position: 'relative',
                 overflow: 'hidden'
               }}
             >
                {/* Simulated colorful gradients inside the cards */}
                <div style={{ position: 'absolute', inset: 0, background: p.color, opacity: 0.1 }}></div>
             </div>
             
             {/* Card meta */}
             <div className="flex justify-between items-start flex-grow">
               <div>
                 <h3 style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: '0.5rem' }}>{p.title}</h3>
                 <p style={{ fontSize: '1rem', maxWidth: '300px' }}>{p.description}</p>
               </div>
               <div className="flex flex-col items-end gap-2 text-right">
                  <span className="pill" style={{ background: 'transparent', fontSize: '0.75rem' }}>{p.year}</span>
                  {p.href ? (
                    <Link to={p.href} style={{ color: 'var(--text-main)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', border: '1px solid var(--pill-border)' }}>
                      <ArrowRight size={18} />
                    </Link>
                  ) : (
                    <a href="#" style={{ color: 'var(--text-main)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', border: '1px solid var(--pill-border)' }}>
                      <ArrowRight size={18} />
                    </a>
                  )}
               </div>
             </div>
          </div>
        ))}
      </div>
    </section>
  );
}
