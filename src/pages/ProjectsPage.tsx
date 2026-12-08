import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';

import { PROJECT_STATUSES } from '../features/projects/project';
import { ProjectQuickView } from '../features/projects/ProjectQuickView';
import { projectsQuery } from '../features/projects/projectsQuery';
import { DisplaySettingsMenu } from '../features/workspace/DisplaySettingsMenu';
import {
  useWorkspaceStore,
  type StatusFilter,
} from '../features/workspace/workspaceStore';

export function ProjectsPage() {
  const { data: projects, isPending, isError, isFetching, refetch } =
    useQuery(projectsQuery);

  const statusFilter = useWorkspaceStore((state) => state.statusFilter);
  const favoriteIds = useWorkspaceStore((state) => state.favoriteIds);
  const favoritesOnly = useWorkspaceStore((state) => state.favoritesOnly);
  const viewMode = useWorkspaceStore((state) => state.viewMode);
  const setStatusFilter = useWorkspaceStore((state) => state.setStatusFilter);
  const toggleFavorite = useWorkspaceStore((state) => state.toggleFavorite);
  const toggleFavoritesOnly = useWorkspaceStore(
    (state) => state.toggleFavoritesOnly,
  );
  const setViewMode = useWorkspaceStore((state) => state.setViewMode);
  const resetWorkspace = useWorkspaceStore((state) => state.resetWorkspace);

  const favoriteCountLabel =
    favoriteIds.length === 1
      ? '1 favorite'
      : `${favoriteIds.length} favorites`;

  const visibleProjects = (projects ?? []).filter(
    (project) =>
      (statusFilter === 'All projects' || project.status === statusFilter) &&
      (!favoritesOnly || favoriteIds.includes(project.id)),
  );

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">
            Track team initiatives, filter by status, and save favorites.
          </p>
        </div>
        <div className="page-header__actions">
          <Link to="/projects/new" className="btn btn--primary">
            Create project
          </Link>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => void refetch()}
          >
            Refresh projects
          </button>
        </div>
      </div>

      <section className="card workspace" aria-label="Project workspace">
        <div className="workspace__row">
          <div className="workspace__filter">
            <label htmlFor="status-filter">Filter by status</label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as StatusFilter)
              }
            >
              <option value="All projects">All projects</option>
              {PROJECT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="workspace__controls">
            <button
              type="button"
              className="btn btn--secondary"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
            >
              Grid view
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              aria-pressed={viewMode === 'compact'}
              onClick={() => setViewMode('compact')}
            >
              Compact view
            </button>
            <button
              type="button"
              className="btn btn--secondary"
              aria-pressed={favoritesOnly}
              onClick={toggleFavoritesOnly}
            >
              {favoritesOnly ? 'Show all projects' : 'Show favorites only'}
            </button>
            <DisplaySettingsMenu />
          </div>
        </div>

        <div className="workspace__meta">
          <span className="workspace__count">{favoriteCountLabel}</span>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={resetWorkspace}
          >
            Reset workspace
          </button>
        </div>
      </section>

      {isPending ? (
        <div className="status-banner" role="status">
          Loading projects…
        </div>
      ) : null}

      {!isPending && isFetching ? (
        <div className="status-banner" role="status">
          Refreshing projects…
        </div>
      ) : null}

      {isError && !projects ? (
        <div className="error-banner" role="alert">
          <p>Loading projects failed. Please check your connection.</p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => void refetch()}
          >
            Try again
          </button>
        </div>
      ) : null}

      {isError && projects ? (
        <div className="error-banner" role="alert">
          <p>Refreshing projects failed. Showing cached results.</p>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => void refetch()}
          >
            Try again
          </button>
        </div>
      ) : null}

      {projects && projects.length === 0 ? (
        <section className="card empty-state">
          <h2>No projects</h2>
          <p>There are no projects in the catalog yet.</p>
        </section>
      ) : null}

      {projects && projects.length > 0 && visibleProjects.length === 0 ? (
        <section className="card empty-state">
          <h2>
            {favoritesOnly
              ? 'No favorite projects'
              : 'No projects match this view'}
          </h2>
          <p>
            {favoritesOnly
              ? 'Save one or more projects to view them here.'
              : 'Try selecting another status or resetting your workspace.'}
          </p>
        </section>
      ) : null}

      {visibleProjects.length > 0 ? (
        <ul
          aria-label={viewMode === 'grid' ? 'Project grid' : 'Compact project list'}
          className={viewMode === 'grid' ? 'project-grid' : 'project-list--compact'}
        >
          {visibleProjects.map((project) => {
            const isFavorite = favoriteIds.includes(project.id);
            return (
              <li key={project.id} className="card project-card">
                <div className="project-card__header">
                  <h2 className="project-card__title">
                    <Link to={`/projects/${project.id}`}>{project.name}</Link>
                  </h2>
                  <span className="app__badge">{project.status}</span>
                </div>
                <p className="project-card__summary">{project.summary}</p>
                <p className="project-card__owner">Owner: {project.owner}</p>
                <div className="project-card__actions">
                  <button
                    type="button"
                    className="btn btn--secondary"
                    aria-pressed={isFavorite}
                    onClick={() => toggleFavorite(project.id)}
                  >
                    {isFavorite
                      ? `Remove ${project.name} from favorites`
                      : `Add ${project.name} to favorites`}
                  </button>
                  <ProjectQuickView project={project} />
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
