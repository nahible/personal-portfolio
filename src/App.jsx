import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Link, Route, Routes } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';

const projectCards = [
  {
    tag: 'Web App',
    title: 'Coda Project',
    description:
      'A high-aesthetic, minimalist dashboard that folds Spotify, Canvas, Pomodoro timers, and AI into one distraction-free workspace.',
    year: '2026',
    href: '/coda',
    cta: 'Open case study',
  },
  {
    tag: 'Research / API',
    title: 'Dino Dex',
    description:
      'A digital encyclopedia for dinosaur data, designed to feel archival, tactile, and easy to explore.',
    year: 'In progress',
    href: 'mailto:biancablevins37@gmail.com',
    cta: 'Request preview',
  },
  {
    tag: 'UI Systems',
    title: 'Portfolio Refresh',
    description:
      'A complete visual reset toward dark, ornate, editorial layouts with stronger type and a hand-built feel.',
    year: '2026',
    href: 'mailto:biancablevins37@gmail.com',
    cta: 'Talk design',
  },
  {
    tag: 'Data / Build',
    title: 'Study Tools',
    description:
      'Experiments in tab reduction, task clarity, and small interfaces that keep focus intact.',
    year: 'Ongoing',
    href: 'mailto:biancablevins37@gmail.com',
    cta: 'Start a conversation',
  },
];

const focusNotes = [
  {
    title: 'What I build',
    body: 'Clean interfaces, dependable systems, and projects that feel deliberate instead of generic.',
  },
  {
    title: 'How I work',
    body: 'I like strong hierarchy, patient iteration, and visual details that reward a closer look.',
  },
  {
    title: 'Where I am',
    body: 'Computer science student at Florida State University, based in Tallahassee, Florida.',
  },
];

const codaHighlights = [
  'Fully movable bento layout for study widgets',
  'Integrated Spotify, Canvas, Pomodoro, and AI tools',
  'Minimal interface language tuned for focus',
  'Built to replace tab chaos with one calm workspace',
];

const codaStack = [
  'Frontend: React, TypeScript, Tailwind CSS',
  'Backend: Node.js, Express, Supabase',
  'APIs: Google OAuth, Spotify, Canvas',
  'Deployment: Vercel and Render',
];

function App() {
  return (
    <Router>
      <div className="site-shell">
        <div className="site-shell__glow" aria-hidden="true" />
        <div className="site-shell__grain" aria-hidden="true" />

        <div className="container">
          <Header />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/coda" element={<CodaPage />} />
          </Routes>

          <Footer />
        </div>
      </div>
    </Router>
  );
}

function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Bianca Blevins home">
        <span className="brand__mark">* BB</span>
        <span className="brand__text">
          Bianca Blevins
          <small>computer science student</small>
        </span>
      </Link>

      <nav className="site-nav" aria-label="Primary">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <Link to="/coda">Coda</Link>
        <a href="mailto:biancablevins37@gmail.com" className="site-nav__cta">
          Contact
        </a>
      </nav>
    </header>
  );
}

function HomePage() {
  return (
    <main className="page">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">* cs student - fsu - tallahassee, fl *</p>
          <h1 className="hero-title">
            Bianca
            <br />
            Blevins
          </h1>
          <p className="hero-subtitle">computer science student &amp; maker</p>
          <p className="hero-bio">
            Studying CS at Florida State University. I build software with a handmade
            feel, where code, UI, and atmosphere all belong to the same story.
          </p>

          <div className="hero-actions">
            <a className="button button--solid" href="#projects">
              View projects
            </a>
            <a className="button button--outline" href="mailto:biancablevins37@gmail.com">
              Contact me
            </a>
          </div>
        </div>

        <div className="hero-piece">
          <CenterPiece />
        </div>

        <aside className="tag-stack" aria-label="Focus areas">
          <span className="tag-pill">Software Dev</span>
          <span className="tag-pill">UI / UX</span>
          <span className="tag-pill">Data Structures</span>
          <span className="tag-pill">Web Design</span>
          <span className="tag-pill">FSU - 2027</span>
        </aside>
      </section>

      <OrnamentBand />

      <section id="projects" className="section-block">
        <SectionHeading label="Projects" />

        <div className="project-grid">
          {projectCards.map((project) => {
            const isInternal = project.href.startsWith('/');

            return (
              <article className="project-card" key={project.title}>
                <span className="project-card__tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-card__footer">
                  <span className="project-card__year">{project.year}</span>
                  {isInternal ? (
                    <Link className="project-card__link" to={project.href} aria-label={project.cta}>
                      <span>{project.cta}</span>
                      <ArrowRight size={16} />
                    </Link>
                  ) : (
                    <a className="project-card__link" href={project.href} aria-label={project.cta}>
                      <span>{project.cta}</span>
                      <ArrowRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="about" className="section-block section-block--tight">
        <SectionHeading label="About" />

        <div className="about-grid">
          <article className="note-card note-card--large">
            <p className="note-card__kicker">Studio note</p>
            <h3>Intentional systems with a crafted surface.</h3>
            <p>
              I like interfaces that feel quiet but memorable. The best work reads
              clearly, moves smoothly, and still has a little atmosphere.
            </p>
          </article>

          <div className="note-stack">
            {focusNotes.map((note) => (
              <article className="note-card" key={note.title}>
                <p className="note-card__kicker">{note.title}</p>
                <p>{note.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <OrnamentBand compact />
    </main>
  );
}

function CodaPage() {
  return (
    <main className="page case-study">
      <section className="case-study__hero">
        <div className="case-study__meta">
          <p className="eyebrow">* selected project *</p>
          <h1 className="case-study__title">Coda</h1>
          <p className="case-study__subtitle">
            A high-aesthetic workspace for study sessions, designed to kill tab
            fatigue and keep the whole workflow in one calm frame.
          </p>

          <div className="hero-actions">
            <a
              className="button button--solid"
              href="https://devpost.com/software/coda-sb27ao"
              target="_blank"
              rel="noreferrer"
            >
              Visit DevPost
            </a>
            <Link className="button button--outline" to="/">
              Back home
            </Link>
          </div>
        </div>

        <div className="case-study__panel">
          <p className="note-card__kicker">Overview</p>
          <p>
            Coda combines Spotify, Canvas, Pomodoro timers, AI, and a draggable bento
            layout into one distraction-free interface.
          </p>
          <p>
            The goal was simple: reduce tab chaos and make the workspace feel more
            like a single object than a pile of tools.
          </p>
        </div>
      </section>

      <OrnamentBand />

      <section className="case-study__layout">
        <article className="media-card">
          <p className="note-card__kicker">Demo video</p>
          <div className="video-frame">
            <iframe
              title="Coda demo video"
              src="https://www.youtube.com/embed/vzVrgfldFhU?si=fYSh098yp4ZFl03U"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </article>

        <div className="case-study__side">
          <article className="note-card">
            <p className="note-card__kicker">Key features</p>
            <ul className="list-card">
              {codaHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="note-card">
            <p className="note-card__kicker">Tech stack</p>
            <ul className="list-card">
              {codaStack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="note-card">
            <p className="note-card__kicker">Takeaway</p>
            <p>
              Coda was a full-stack crash course in cross-origin rules, API secrets,
              and multi-cloud deployment, but the bigger win was building something I
              actually wanted to use every day.
            </p>
          </article>
        </div>
      </section>

      <OrnamentBand compact />
    </main>
  );
}

function SectionHeading({ label }) {
  return (
    <div className="section-heading">
      <span className="section-heading__rule" />
      <span className="section-heading__label">* {label} *</span>
      <span className="section-heading__rule" />
    </div>
  );
}

function OrnamentBand({ compact = false }) {
  return (
    <div className={`ornament-band ${compact ? 'ornament-band--compact' : ''}`} aria-hidden="true">
      <span className="ornament-band__sigil" />
      <span className="ornament-band__sigil ornament-band__sigil--right" />
    </div>
  );
}

function CenterPiece() {
  const [frames, setFrames] = useState([]);
  const [frameIndex, setFrameIndex] = useState(0);
  const [knotMetrics, setKnotMetrics] = useState({ widthCh: 62, heightLh: 33 });

  useEffect(() => {
    let isMounted = true;

    const loadFrames = async () => {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}knot.go`);
        const source = await response.text();
        const knotMarker = 'var KnotFrames = []string{';
        const knotStart = source.indexOf(knotMarker);
        const knotSource = knotStart >= 0 ? source.slice(knotStart) : source;
        const parsedFrames = [...knotSource.matchAll(/`([\s\S]*?)`/g)].map((match) => match[1]);
        const nextMetrics = parsedFrames.reduce(
          (acc, frame) => {
            const lines = frame.split(/\r?\n/);
            const maxLineWidth = lines.reduce((max, line) => Math.max(max, line.length), 0);

            return {
              widthCh: Math.max(acc.widthCh, maxLineWidth),
              heightLh: Math.max(acc.heightLh, lines.length),
            };
          },
          { widthCh: 0, heightLh: 0 }
        );

        if (isMounted && parsedFrames.length > 0) {
          setFrames(parsedFrames);
          setKnotMetrics(nextMetrics);
          setFrameIndex(0);
        }
      } catch {
        if (isMounted) {
          setFrames([]);
        }
      }
    };

    loadFrames();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || frames.length < 2) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setFrameIndex((current) => (current + 1) % frames.length);
    }, 90);

    return () => window.clearInterval(timer);
  }, [frames]);

  return (
    <div
      className="group1"
      aria-label="Animated torus knot ASCII artwork"
      style={{
        '--knot-width': `${knotMetrics.widthCh}ch`,
        '--knot-height': `${knotMetrics.heightLh}lh`,
      }}
    >
      <pre className="group1__art group1__ascii" aria-hidden="true">
        {frames[frameIndex] ?? 'Loading knot...'}
      </pre>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__line" aria-hidden="true" />
      <div className="site-footer__content">
        <div>
          <p className="site-footer__brand">* Bianca Blevins</p>
          <p className="site-footer__meta">CS @ FSU * Tallahassee, FL * 2026</p>
        </div>

        <div className="site-footer__links">
          <a href="mailto:biancablevins37@gmail.com">
            <Mail size={16} />
            Email
          </a>
          <a href="https://github.com/nahible" target="_blank" rel="noreferrer">
            <ArrowRight size={16} />
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/bianca-blevins" target="_blank" rel="noreferrer">
            <ArrowRight size={16} />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default App;
