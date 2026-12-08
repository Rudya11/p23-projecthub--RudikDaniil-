import { useQuery } from '@tanstack/react-query';
import { useDeferredValue, useMemo, useState, type ReactElement } from 'react';
import { Link, useInRouterContext } from 'react-router-dom';

import type { Project, ProjectStatus } from '../features/projects/project';
import { projectsQuery } from '../features/projects/projectsQuery';

type StatusSummary = {
  total: number;
  byStatus: Record<ProjectStatus, number>;
};

export function ProjectAnalyticsView({
  projects,
}: {
  projects: Project[];
}): ReactElement {
  const inRouter = useInRouterContext();
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const summary = useMemo<StatusSummary>(() => {
    const byStatus: Record<ProjectStatus, number> = {
      Planned: 0,
      'In progress': 0,
      'On hold': 0,
    };

    for (const project of projects) {
      byStatus[project.status] += 1;
    }

    return {
      total: projects.length,
      byStatus,
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();
    if (!normalized) {
      return projects;
    }

    return projects.filter(
      (project) =>
        project.name.toLowerCase().includes(normalized) ||
        project.owner.toLowerCase().includes(normalized),
    );
  }, [projects, deferredQuery]);

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1 className="page-title">Projects analytics</h1>
          <p className="page-subtitle">
            Portfolio breakdown and fast search across project owners and names.
          </p>
        </div>
      </div>

      <section className="analytics-metrics" aria-label="Status summary">
        <div className="card metric-card">
          <span className="metric-card__label">Total projects</span>{' '}
          <strong className="metric-card__value">{summary.total}</strong>
        </div>
        <div className="card metric-card">
          <span className="metric-card__label">Planned</span>{' '}
          <strong className="metric-card__value">
            {summary.byStatus.Planned}
          </strong>
        </div>
        <div className="card metric-card">
          <span className="metric-card__label">In progress</span>{' '}
          <strong className="metric-card__value">
            {summary.byStatus['In progress']}
          </strong>
        </div>
        <div className="card metric-card">
          <span className="metric-card__label">On hold</span>{' '}
          <strong className="metric-card__value">
            {summary.byStatus['On hold']}
          </strong>
        </div>
      </section>

      <section className="card analytics-filter" aria-label="Analytics filter">
        <div className="field">
          <label htmlFor="analytics-filter">Filter analytics</label>
          <input
            id="analytics-filter"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by project name or owner"
          />
        </div>
        <p className="analytics-filter__count">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
      </section>

      {filteredProjects.length === 0 ? (
        <section className="card empty-state">
          <h2>No projects match</h2>
          <p>Adjust your search query to view matching projects.</p>
        </section>
      ) : (
        <ul className="project-list--compact" aria-label="Analytics projects">
          {filteredProjects.map((project) => (
            <li key={project.id} className="card project-card">
              <div className="project-card__header">
                <h2 className="project-card__title">
                  {inRouter ? (
                    <Link to={`/projects/${project.id}`}>{project.name}</Link>
                  ) : (
                    project.name
                  )}
                </h2>
                <span className="app__badge">{project.status}</span>
              </div>
              <p className="project-card__owner">Owner: {project.owner}</p>
              <p className="project-card__summary">{project.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ProjectAnalyticsPage(): ReactElement {
  const { data: projects, isPending, isError, refetch } =
    useQuery(projectsQuery);

  if (isPending) {
    return (
      <div className="status-banner" role="status">
        Loading projects…
      </div>
    );
  }

  if (isError && !projects) {
    return (
      <div className="error-banner" role="alert">
        <p>Loading projects analytics failed. Please try again.</p>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => void refetch()}
        >
          Try again
        </button>
      </div>
    );
  }

  return <ProjectAnalyticsView projects={projects ?? []} />;
}
