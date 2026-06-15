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

        <div className="hero-sigil" aria-hidden="true">
          <Sigil />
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

function Sigil() {
  return (
    <svg viewBox="0 0 280 360" className="sigil" role="img" aria-label="Decorative monogram">
      <defs>
        <pattern id="sigil-checker" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#0d0d0d" />
          <rect x="0" y="0" width="4" height="4" fill="#111009" />
          <rect x="4" y="4" width="4" height="4" fill="#111009" />
        </pattern>
        <pattern id="sigil-cross" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
          <line x1="2" y1="2" x2="6" y2="6" stroke="#2e2820" strokeWidth="1.2" />
          <line x1="6" y1="2" x2="2" y2="6" stroke="#2e2820" strokeWidth="1.2" />
          <rect x="3.5" y="3.5" width="1" height="1" fill="#4a4038" />
        </pattern>
        <clipPath id="sigil-clip">
          <ellipse cx="140" cy="180" rx="82" ry="110" />
        </clipPath>
      </defs>

      <ellipse cx="140" cy="180" rx="130" ry="155" fill="url(#sigil-checker)" />
      <ellipse cx="140" cy="180" rx="130" ry="155" fill="url(#sigil-cross)" opacity=".55" />
      <ellipse cx="140" cy="180" rx="118" ry="142" fill="none" stroke="#3a342e" strokeWidth=".8" />
      <ellipse
        cx="140"
        cy="180"
        rx="124"
        ry="148"
        fill="none"
        stroke="#3a342e"
        strokeWidth=".5"
        strokeDasharray="3 3"
      />

      <g stroke="#2e2820" strokeWidth=".7" fill="none">
        <path d="M140 18 Q126 12 120 22 Q114 32 126 36" />
        <path d="M140 18 Q154 12 160 22 Q166 32 154 36" />
        <path d="M120 22 Q108 16 104 26 Q100 36 112 40" />
        <path d="M160 22 Q172 16 176 26 Q180 36 168 40" />
        <path d="M104 26 Q92 20 88 32 Q86 42 98 46" />
        <path d="M176 26 Q188 20 192 32 Q194 42 182 46" />
        <path d="M140 342 Q126 348 120 338 Q114 328 126 324" />
        <path d="M140 342 Q154 348 160 338 Q166 328 154 324" />
        <path d="M120 338 Q108 344 104 334 Q100 324 112 320" />
        <path d="M160 338 Q172 344 176 334 Q180 324 168 320" />
        <path d="M104 334 Q92 340 88 328 Q86 318 98 314" />
        <path d="M176 334 Q188 340 192 328 Q194 318 182 314" />
      </g>

      <g fill="#2e2820">
        <circle cx="140" cy="18" r="4" />
        <circle cx="140" cy="342" r="4" />
        <circle cx="18" cy="180" r="4" />
        <circle cx="262" cy="180" r="4" />
        <circle cx="52" cy="56" r="3" />
        <circle cx="228" cy="56" r="3" />
        <circle cx="52" cy="304" r="3" />
        <circle cx="228" cy="304" r="3" />
      </g>

      <g fill="none" stroke="#1e1a14" strokeWidth=".6">
        <circle cx="140" cy="18" r="6" />
        <circle cx="140" cy="342" r="6" />
        <circle cx="18" cy="180" r="6" />
        <circle cx="262" cy="180" r="6" />
        <circle cx="52" cy="56" r="5" />
        <circle cx="228" cy="56" r="5" />
        <circle cx="52" cy="304" r="5" />
        <circle cx="228" cy="304" r="5" />
      </g>

      <ellipse cx="140" cy="180" rx="82" ry="110" fill="#0a0a08" />
      <ellipse cx="140" cy="180" rx="82" ry="110" fill="url(#sigil-checker)" opacity=".35" />
      <ellipse cx="140" cy="180" rx="82" ry="110" fill="none" stroke="#2a2420" strokeWidth=".8" />
      <ellipse
        cx="140"
        cy="180"
        rx="76"
        ry="104"
        fill="none"
        stroke="#1a1812"
        strokeWidth=".5"
        strokeDasharray="2 3"
      />

      <g fill="#c8bfae" clipPath="url(#sigil-clip)">
        <rect x="128" y="95" width="5" height="5" />
        <rect x="133" y="95" width="5" height="5" />
        <rect x="138" y="95" width="5" height="5" />
        <rect x="143" y="95" width="5" height="5" />
        <rect x="123" y="100" width="5" height="5" />
        <rect x="128" y="100" width="5" height="5" />
        <rect x="133" y="100" width="5" height="5" />
        <rect x="138" y="100" width="5" height="5" />
        <rect x="143" y="100" width="5" height="5" />
        <rect x="148" y="99" width="5" height="5" />
        <rect x="153" y="97" width="4" height="4" />
        <rect x="148" y="93" width="4" height="4" />
        <rect x="153" y="91" width="4" height="4" />
        <rect x="118" y="103" width="5" height="5" />
        <rect x="113" y="105" width="5" height="5" />
        <rect x="118" y="108" width="5" height="5" />
        <rect x="113" y="110" width="5" height="5" />
        <rect x="123" y="105" width="5" height="5" />
        <rect x="128" y="105" width="5" height="5" />
        <rect x="133" y="105" width="5" height="5" />
        <rect x="138" y="105" width="5" height="5" />
        <rect x="143" y="105" width="5" height="5" />
        <rect x="103" y="113" width="5" height="5" />
        <rect x="108" y="113" width="5" height="5" />
        <rect x="113" y="113" width="5" height="5" />
        <rect x="118" y="113" width="5" height="5" />
        <rect x="123" y="113" width="5" height="5" />
        <rect x="98" y="118" width="5" height="5" />
        <rect x="103" y="118" width="5" height="5" />
        <rect x="108" y="118" width="5" height="5" />
        <rect x="113" y="118" width="5" height="5" />
        <rect x="118" y="118" width="5" height="5" />
      </g>

      <text
        x="140"
        y="220"
        textAnchor="middle"
        fill="#3a342e"
        fontFamily="var(--monospace)"
        fontSize="7"
        letterSpacing="2"
      >
        BIANCA BLEVINS
      </text>
      <line x1="90" y1="223" x2="120" y2="223" stroke="#2e2820" strokeWidth=".5" />
      <line x1="160" y1="223" x2="190" y2="223" stroke="#2e2820" strokeWidth=".5" />
      <text
        x="140"
        y="238"
        textAnchor="middle"
        fill="#2a2420"
        fontFamily="var(--monospace)"
        fontSize="6"
        letterSpacing="1.5"
      >
        CS @ FSU
      </text>
    </svg>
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
