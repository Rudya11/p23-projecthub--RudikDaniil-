import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="card empty-state">
      <h1>404 — Page not found</h1>
      <p>The page you requested does not exist in ProjectHub.</p>
      <div>
        <Link to="/" className="btn btn--primary">
          Back to home
        </Link>
      </div>
    </section>
  );
}
