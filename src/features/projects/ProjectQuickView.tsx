import * as Dialog from '@radix-ui/react-dialog';
import { Link } from 'react-router-dom';

import type { Project } from './project';

type ProjectQuickViewProps = {
  project: Project;
};

export function ProjectQuickView({ project }: ProjectQuickViewProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="btn btn--secondary"
          aria-label={`Quick view ${project.name}`}
        >
          Quick view
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog-content">
          <Dialog.Title className="dialog-title">{project.name}</Dialog.Title>
          <Dialog.Description className="dialog-description">
            {project.summary}
          </Dialog.Description>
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
          <p className="dialog-body">{project.description}</p>
          <div className="dialog-actions">
            <Link to={`/projects/${project.id}`} className="btn btn--primary">
              Open full project
            </Link>
            <Dialog.Close asChild>
              <button type="button" className="btn btn--secondary">
                Close quick view
              </button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
