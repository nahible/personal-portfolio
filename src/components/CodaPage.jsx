import { Link } from 'react-router-dom';

export default function CodaPage() {
  return (
    <main className="py-24" style={{ display: 'grid', gap: '2rem' }}>
      <div className="flex justify-between items-center">
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Coda Project</h1>
        <Link to="/" className="pill" style={{ textDecoration: 'none' }}>
          Back Home
        </Link>
      </div>

      <section style={{ display: 'grid', gap: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem' }}>Demo Video</h2>
        <div style={{ width: '100%', aspectRatio: '16/9', borderRadius: '16px', border: '1px solid var(--pill-border)', overflow: 'hidden', background: 'var(--pill-bg)' }}>
          <iframe
            title="Coda demo video"
            src="https://www.youtube.com/embed/vzVrgfldFhU?si=fYSh098yp4ZFl03U"
            style={{ width: '100%', height: '100%', border: 0 }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      <section style={{ display: 'grid', gap: '0.75rem', maxWidth: '150ch' }}>
        <h2 style={{ fontSize: '1.25rem' }}>Description</h2>
        <p>
          Coda is a high-aesthetic, minimalist dashboard designed to kill tab fatigue.
          We took 5+ essential study tools like Spotify, Canvas, Pomodoro timers, and
          AI, then fused them into a single distraction-free interface.
        </p>
        <p>
          No more flipping through twenty tabs just to change a song or check a
          deadline.
        </p>
        <h3 style={{ fontSize: '1.05rem', marginTop: '0.5rem' }}>Key Features</h3>
        <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-muted)' }}>
          <li>
            Fully manipulatable bento grid: every widget is resizable and draggable to
            match your workflow.
          </li>
          <li>
            Deep personalization: custom themes and glassmorphism aesthetics to keep
            the vibe right.
          </li>
          <li>
            Smart focus logic: a synced Pomodoro timer that automates Spotify focus
            tracks and break alerts.
          </li>
          <li>
            Canvas integration: assignments and tasks in one place so you stay in the
            zone.
          </li>
        </ul>
        <h3 style={{ fontSize: '1.05rem', marginTop: '0.5rem' }}>Tech Stack</h3>
        <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-muted)' }}>
          <li>Frontend: React, TypeScript, Tailwind CSS</li>
          <li>Backend: Node.js, Express, Supabase (PostgreSQL)</li>
          <li>Auth/APIs: Google OAuth, Spotify Web API, Canvas API</li>
          <li>Deployment: Vercel (Frontend), Render (Backend)</li>
        </ul>
        <h3 style={{ fontSize: '1.05rem', marginTop: '0.5rem' }}>The Hustle</h3>
        <p>
          Building Coda was a crash course in full-stack development. We tackled
          cross-origin rules, API secrets, and multi-cloud deployment to ship a live
          product.
        </p>
        <p>
          We did not just build a project, we built a tool we actually use every day.
        </p>
        <h3 style={{ fontSize: '1.05rem', marginTop: '0.5rem' }}>What&apos;s Next</h3>
        <p>
          Integrating more study pain-point solutions and expanding UI customization
          even further.
        </p>
        <p>
          Built with React.js, TypeScript, Express.js, Supabase, Vercel, Spotify API,
          and Canvas API.
        </p>
      </section>

      <section style={{ display: 'grid', gap: '0.75rem' }}>
        <h2 style={{ fontSize: '1.25rem' }}>DevPost Link</h2>
        <a
          href="https://devpost.com/software/coda-sb27ao"
          target="_blank"
          rel="noreferrer"
          className="pill"
          style={{ width: 'fit-content', textDecoration: 'none' }}
        >
          Visit DevPost Site
        </a>
      </section>
    </main>
  );
}
