'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import ProjectVisual from './ProjectVisual';
import { experiences, projects, skillGroups, type Project } from './data';

const EMAIL = 'biancablevins37@gmail.com';

function Arrow({ down = false }: { down?: boolean }) {
  return <span className="arrow" aria-hidden="true">{down ? '↓' : '↗'}</span>;
}

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ThemeToggle() {
  useEffect(() => {
    const saved = window.localStorage.getItem('bb-theme');
    const initial = saved === 'light' || saved === 'dark'
      ? saved
      : window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    document.documentElement.dataset.theme = initial;
  }, []);

  function toggle() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem('bb-theme', next);
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label="Toggle color theme">
      <span aria-hidden="true" /><i aria-hidden="true"><b /></i>
    </button>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const links = ['Work', 'Experience', 'About', 'Contact'];

  return (
    <header className="site-nav-wrap">
      <div className="site-nav">
        <a href="#top" className="nav-mark" aria-label="Bianca Blevins — home">BB<span>°</span></a>
        <nav id="nav-links" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
          {links.map((label) => <a href={`#${label.toLowerCase()}`} key={label} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <ThemeToggle />
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          {open ? 'CLOSE' : 'MENU'}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  const glassRef = useRef<HTMLDivElement>(null);

  function moveGlass(event: React.PointerEvent<HTMLElement>) {
    if (reduced || !glassRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 14;
    glassRef.current.style.setProperty('--glass-x', `${x}px`);
    glassRef.current.style.setProperty('--glass-y', `${y}px`);
  }

  return (
    <section className="hero" id="top" onPointerMove={moveGlass}>
      <div className="hero-orbit" aria-hidden="true" />
      <div className="hero-topline"><span>PORTFOLIO / 2026</span><span>TALLAHASSEE, FL</span></div>
      <div className="hero-heading">
        <p>COMPUTER SCIENCE @ FLORIDA STATE UNIVERSITY</p>
        <h1><span>BIANCA</span><span>BLEVINS<em>.</em></span></h1>
      </div>
      <div className="hero-glass-object" ref={glassRef} aria-hidden="true"><i /><b /></div>
      <div className="hero-statement">
        <p>Building thoughtful software at the intersection of <strong>development, AI, and design.</strong></p>
        <a href="#work">EXPLORE SELECTED WORK <Arrow down /></a>
      </div>
      <div className="hero-disciplines"><span>FULL-STACK DEVELOPMENT</span><span>AI / ML</span><span>CLOUD</span></div>
    </section>
  );
}

function SectionIntro({ number, eyebrow, children }: { number: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <header className="section-intro">
      <div className="section-label"><span>{number}</span><p>{eyebrow}</p></div>
      <h2>{children}</h2>
    </header>
  );
}

function ProjectFeature({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal>
      <article className={`project ${index % 2 ? 'project-reverse' : ''}`}>
        <div className="project-copy">
          <div className="project-id"><span>{project.number}</span><p>{project.category}</p></div>
          <h3>{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <div className="project-result"><span>KEY RESULT</span><p>{project.result}</p></div>
          <p className="project-stack">{project.stack.join(' / ')}</p>
          <div className="project-links">
            {project.live && <a href={project.live} target="_blank" rel="noreferrer">VIEW PROJECT <Arrow /></a>}
            <a href="https://github.com/nahible" target="_blank" rel="noreferrer">GITHUB <Arrow /></a>
          </div>
        </div>
        <div className="project-frame">
          <div className="frame-reflection" aria-hidden="true" />
          <ProjectVisual type={project.visual} />
          <div className="project-meta">{project.meta.map((line) => <span key={line}>{line}</span>)}</div>
        </div>
      </article>
    </Reveal>
  );
}

function Experience() {
  return (
    <section className="experience section-shell" id="experience">
      <SectionIntro number="02" eyebrow="EXPERIENCE">Places I’ve<br /><em>built & learned.</em></SectionIntro>
      <div className="experience-list">
        {experiences.map((item, index) => (
          <Reveal key={item.org}>
            <article className="experience-row">
              <span className="experience-index">0{index + 1}</span>
              <span className="experience-date">{item.date}</span>
              <div><h3>{item.org}</h3><p>{item.role}</p></div>
              <p className="experience-focus">{item.focus}</p>
              <p className="experience-detail">{item.detail}</p>
              <Arrow />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function NeuralDiagram() {
  const points = [[5,52],[19,20],[22,74],[38,43],[52,14],[56,79],[71,48],[85,22],[94,65]];
  return (
    <div className="neural-diagram" aria-label="Abstract neural connection diagram">
      <svg viewBox="0 0 100 90" role="img">
        <g className="neural-lines"><path d="M5 52L19 20L38 43L52 14M5 52L22 74L38 43L56 79L71 48L85 22M52 14L71 48L94 65M85 22L71 48" /></g>
        <g className="neural-points">{points.map(([x,y], index) => <circle cx={x} cy={y} r={index === 3 || index === 6 ? 1.8 : 1} key={index} />)}</g>
      </svg>
      <span>SPIKING NEURAL NETWORK / BRIAN2</span>
    </div>
  );
}

function Research() {
  return (
    <section className="research section-shell" id="research">
      <div className="research-title"><span>03 / RESEARCH</span><h2>COMPUTATIONAL<br /><em>NEUROSCIENCE.</em></h2></div>
      <Reveal className="research-copy">
        <p className="research-lede">Reproducing published neural behavior through code.</p>
        <p>I model spiking neural networks in Brian2 to reproduce synaptic response behavior from Drosophila research—connecting Python simulation, data analysis, and scientific interpretation.</p>
        <div className="research-tags"><span>PYTHON</span><span>BRIAN2</span><span>DROSOPHILA</span><span>SNN</span></div>
      </Reveal>
      <NeuralDiagram />
    </section>
  );
}

function About() {
  return (
    <section className="about section-shell" id="about">
      <SectionIntro number="04" eyebrow="ABOUT">Technical range.<br /><em>Creative instinct.</em></SectionIntro>
      <div className="about-layout">
        <Reveal className="about-copy">
          <p className="about-lede">I’m a Florida State University Computer Science student interested in the space where rigorous engineering and strong visual ideas meet.</p>
          <p>I build across full-stack development, artificial intelligence, cloud computing, computational neuroscience, and creative web development.</p>
        </Reveal>
        <dl className="about-facts">
          <div><dt>LOCATION</dt><dd>Tallahassee, FL</dd></div>
          <div><dt>EDUCATION</dt><dd>Florida State University</dd></div>
          <div><dt>FOCUS</dt><dd>Full Stack / AI / Cloud</dd></div>
          <div><dt>GRADUATION</dt><dd>December 2027</dd></div>
        </dl>
      </div>
      <div className="skills-list">
        {skillGroups.map(([label, skills], index) => <div key={label}><span>0{index + 1}</span><h3>{label}</h3><p>{skills}</p></div>)}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch { window.location.href = `mailto:${EMAIL}`; }
  }

  return (
    <footer className="contact" id="contact">
      <span className="contact-label">05 / CONTACT</span>
      <h2>LET’S MAKE<br />SOMETHING<br /><em>INTERESTING.</em></h2>
      <div className="contact-glass">
        <p>Have a project, idea, or opportunity in mind?</p>
        <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}<Arrow /></a>
        <button type="button" onClick={copyEmail}>{copied ? 'EMAIL COPIED ✓' : 'COPY EMAIL'}</button>
      </div>
      <div className="contact-links">
        <a href="https://www.linkedin.com/in/bianca-blevins" target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a>
        <a href="https://github.com/nahible" target="_blank" rel="noreferrer">GITHUB <Arrow /></a>
        <a href="/resume">RESUME <Arrow /></a>
        <a href="/Bianca-Blevins-Resume.pdf" download>PDF <Arrow /></a>
      </div>
      <div className="footer-line"><span>DESIGNED + BUILT BY BIANCA BLEVINS</span><span>© 2026</span><a href="#top">BACK TO TOP ↑</a></div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main">
        <Hero />
        <section className="work section-shell" id="work">
          <SectionIntro number="01" eyebrow="SELECTED WORK">Selected projects,<br /><em>built with intention.</em></SectionIntro>
          <div className="projects-list">{projects.map((project, index) => <ProjectFeature key={project.slug} project={project} index={index} />)}</div>
        </section>
        <Experience />
        <Research />
        <About />
      </main>
      <Contact />
    </>
  );
}
