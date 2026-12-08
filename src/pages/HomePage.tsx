import { Link } from 'react-router-dom';

const CAPABILITIES = [
  'Browse the live project catalog backed by TanStack Query.',
  'Organize your personal workspace with Zustand filters, favorites, and layout modes.',
  'Create validated projects with React Hook Form, Zod, and protected routes.',
  'Inspect quick previews with Radix UI and track review workflows with XState.',
];

export function HomePage() {
  return (
    <div className="page-stack">
      <section className="hero" aria-labelledby="hero-title">
        <h1 className="hero__title" id="hero-title">
          ProjectHub
        </h1>
        <p className="hero__lead">
          One workspace where the team tracks projects, reviews deliverables, and
          inspects delivery analytics in one place.
        </p>
        <div className="hero__actions">
          <Link to="/projects" className="btn btn--primary">
            Explore projects
          </Link>
          <Link to="/analytics" className="btn btn--secondary">
            View analytics
          </Link>
        </div>
      </section>

      <div className="cards">
        <section className="card" aria-labelledby="capabilities-title">
          <h2 className="card__title" id="capabilities-title">
            Workspace capabilities
          </h2>
          <ul className="card__list">
            {CAPABILITIES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="card" aria-labelledby="get-started-title">
          <h2 className="card__title" id="get-started-title">
            Quick navigation
          </h2>
          <p>
            Open the projects catalog to filter by status, mark favorites, or
            submit a new project after signing in.
          </p>
          <p className="card__hint">
            Routes: <code>/projects</code>, <code>/projects/new</code>, and{' '}
            <code>/analytics</code>.
          </p>
        </section>
      </div>
    </div>
  );
}
