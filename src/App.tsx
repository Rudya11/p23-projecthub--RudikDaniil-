/**
 * ProjectHub starter scaffold: a single placeholder page.
 *
 * There is deliberately no routing here; you add it in Practical 1.
 * The only contract requirement is a default-exported React component.
 */

const READY = [
  'React 19 and TypeScript are already wired through Vite.',
  'React Router DOM is installed; you design the routes yourself.',
  'Every push runs the automatic tests for all published practicals.',
];

export default function App() {
  return (
    <div className="app">
      <header className="app__header">
        <p className="app__brand">ProjectHub</p>
        <p className="app__badge">P-23 · semester 2026</p>
      </header>

      <main className="app__main">
        <section className="hero" aria-labelledby="hero-title">
          <h1 className="hero__title" id="hero-title">
            ProjectHub starter scaffold
          </h1>
          <p className="hero__lead">
            For now this is the only page. Step by step, you will turn it into an
            application where a team sees all projects in one place.
          </p>
        </section>

        <div className="cards">
          <section className="card" aria-labelledby="ready-title">
            <h2 className="card__title" id="ready-title">
              What is already set up
            </h2>
            <ul className="card__list">
              {READY.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="card" aria-labelledby="next-title">
            <h2 className="card__title" id="next-title">
              Next step
            </h2>
            <p>
              Open Practical 1, React Router, in the course repository. The
              contract fixes routes and visible behaviour; the internal
              component structure is your decision.
            </p>
            <p className="card__hint">
              Submission: <code>git commit</code> → <code>git push</code> → the
              result in the Actions tab.
            </p>
          </section>
        </div>
      </main>

      <footer className="app__footer">
        <p>Practical briefs and grading criteria are in the course repository.</p>
      </footer>
    </div>
  );
}
