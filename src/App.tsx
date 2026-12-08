import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { lazy, Suspense, useState } from 'react';
import {
  BrowserRouter,
  Link,
  NavLink,
  Outlet,
  Route,
  Routes,
} from 'react-router-dom';

import { RequireAuth } from './features/auth/RequireAuth';
import { SessionProvider, useSession } from './features/auth/SessionProvider';
import { CreateProjectPage } from './pages/CreateProjectPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';

const ProjectAnalyticsPage = lazy(
  () => import('./pages/ProjectAnalyticsPage'),
);

function AppLayout() {
  const { status, user, signOut } = useSession();

  return (
    <>
      <header className="app__header">
        <div className="app__brand-group">
          <Link to="/" className="app__brand">
            ProjectHub
          </Link>
          <span className="app__badge">P-23 · semester 2026</span>
        </div>

        <nav className="app__nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link nav-link--active' : 'nav-link'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive ? 'nav-link nav-link--active' : 'nav-link'
            }
          >
            Projects
          </NavLink>
          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              isActive ? 'nav-link nav-link--active' : 'nav-link'
            }
          >
            Analytics
          </NavLink>
        </nav>

        <div className="app__session">
          {status === 'authenticated' && user ? (
            <>
              <span className="app__user">{user.name}</span>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => void signOut()}
              >
                Sign out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn--secondary">
              Sign in
            </Link>
          )}
        </div>
      </header>

      <main className="app__main">
        <Outlet />
      </main>

      <footer className="app__footer">
        <p>ProjectHub — P-23 cumulative React practicum.</p>
      </footer>
    </>
  );
}

export default function App() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: false,
          },
        },
      }),
  );

  return (
    <div className="app">
      <QueryClientProvider client={queryClient}>
        <SessionProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<AppLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route element={<RequireAuth />}>
                  <Route path="/projects/new" element={<CreateProjectPage />} />
                </Route>
                <Route
                  path="/projects/:projectId"
                  element={<ProjectDetailPage />}
                />
                <Route
                  path="/analytics"
                  element={
                    <Suspense
                      fallback={
                        <div className="status-banner" role="status">
                          Loading analytics view…
                        </div>
                      }
                    >
                      <ProjectAnalyticsPage />
                    </Suspense>
                  }
                />
                <Route path="/login" element={<LoginPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </SessionProvider>
      </QueryClientProvider>
    </div>
  );
}
