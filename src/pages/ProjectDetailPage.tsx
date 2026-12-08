import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';

import { ProjectWorkflowPanel } from '../features/project-workflow/ProjectWorkflowPanel';
import { projectsQuery } from '../features/projects/projectsQuery';
import { useWorkspaceStore } from '../features/workspace/workspaceStore';

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const { data: projects, isPending, isError, refetch } =
    useQuery(projectsQuery);

  const favoriteIds = useWorkspaceStore((state) => state.favoriteIds);
  const toggleFavorite = useWorkspaceStore((state) => state.toggleFavorite);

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
        <p>Loading project failed. Please try again.</p>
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

  const project = projects?.find((item) => item.id === projectId);

  if (!project) {
    return (
      <section className="card empty-state">
        <h1>Project not found</h1>
        <p>No project matches the requested identifier.</p>
        <div>
          <Link to="/projects" className="btn btn--secondary">
            Back to projects
          </Link>
        </div>
      </section>
    );
  }

  const isFavorite = favoriteIds.includes(project.id);

  return (
    <div className="page-stack">
      <div className="breadcrumb">
        <Link to="/projects">← Back to projects</Link>
      </div>

      <article className="card project-detail">
        <div className="page-header">
          <div>
            <h1 className="page-title">{project.name}</h1>
            <p className="page-subtitle">{project.summary}</p>
          </div>
          <span className="app__badge">{project.status}</span>
        </div>

        <p>{project.description}</p>

        <dl className="meta-list">
          <div className="meta-list__item">
            <dt>Owner</dt>
            <dd>{project.owner}</dd>
          </div>
          <div className="meta-list__item">
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
        </dl>

        <div className="project-detail__actions">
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
        </div>
      </article>

      <ProjectWorkflowPanel
        key={project.id}
        projectId={project.id}
        projectName={project.name}
      />
    </div>
  );
}
