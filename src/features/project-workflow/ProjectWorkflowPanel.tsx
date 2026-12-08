import { useState } from 'react';
import { useMachine } from '@xstate/react';

import { projectWorkflowMachine } from './projectWorkflowMachine';

export type ProjectWorkflowPanelProps = {
  projectId: string;
  projectName: string;
};

export function ProjectWorkflowPanel({
  projectId,
  projectName,
}: ProjectWorkflowPanelProps) {
  const [snapshot, send] = useMachine(projectWorkflowMachine);
  const [feedbackDraft, setFeedbackDraft] = useState('');

  const statusLabel = snapshot.matches('draft')
    ? 'Draft'
    : snapshot.matches('review')
      ? 'In review'
      : 'Approved';

  const noteInputId = `review-note-${projectId}`;
  const feedbackInputId = `reviewer-feedback-${projectId}`;

  return (
    <section className="card workflow-panel" aria-labelledby={`workflow-title-${projectId}`}>
      <div className="workflow-panel__header">
        <h2 className="card__title" id={`workflow-title-${projectId}`}>
          Workflow for {projectName}
        </h2>
        <span className="app__badge" role="status">
          {statusLabel}
        </span>
      </div>

      <p className="workflow-panel__revision">
        Revision {snapshot.context.revision}
      </p>

      {snapshot.context.feedback ? (
        <div className="workflow-panel__feedback">
          <strong>Reviewer feedback:</strong> {snapshot.context.feedback}
        </div>
      ) : null}

      {snapshot.matches('draft') ? (
        <div className="workflow-panel__controls">
          <div className="field">
            <label htmlFor={noteInputId}>Review note</label>
            <textarea
              id={noteInputId}
              rows={3}
              value={snapshot.context.reviewNote}
              onChange={(event) =>
                send({ type: 'UPDATE_NOTE', value: event.target.value })
              }
              placeholder="Describe what is ready for review (at least 10 characters)"
            />
          </div>
          <div className="workflow-panel__actions">
            <button
              type="button"
              className="btn btn--primary"
              disabled={!snapshot.can({ type: 'SUBMIT' })}
              onClick={() => send({ type: 'SUBMIT' })}
            >
              Submit for review
            </button>
          </div>
        </div>
      ) : null}

      {snapshot.matches('review') ? (
        <div className="workflow-panel__controls">
          <p className="workflow-panel__note">
            <strong>Submitted note:</strong> {snapshot.context.reviewNote}
          </p>
          <div className="field">
            <label htmlFor={feedbackInputId}>Reviewer feedback</label>
            <textarea
              id={feedbackInputId}
              rows={3}
              value={feedbackDraft}
              onChange={(event) => setFeedbackDraft(event.target.value)}
              placeholder="Explain what should be updated before approval"
            />
          </div>
          <div className="workflow-panel__actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                send({ type: 'REQUEST_CHANGES', feedback: feedbackDraft });
                setFeedbackDraft('');
              }}
            >
              Request changes
            </button>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => send({ type: 'APPROVE' })}
            >
              Approve
            </button>
          </div>
        </div>
      ) : null}

      {snapshot.matches('approved') ? (
        <div className="workflow-panel__controls">
          <p className="workflow-panel__note">
            <strong>Approved note:</strong> {snapshot.context.reviewNote}
          </p>
        </div>
      ) : null}
    </section>
  );
}
