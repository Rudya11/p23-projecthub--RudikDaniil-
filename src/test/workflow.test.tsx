import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { createActor } from 'xstate';

import { ProjectWorkflowPanel } from '../features/project-workflow/ProjectWorkflowPanel';
import { projectWorkflowMachine } from '../features/project-workflow/projectWorkflowMachine';

describe('ProjectWorkflowMachine and Panel', () => {
  it('enforces the draft -> review -> draft -> review -> approved transitions', () => {
    const actor = createActor(projectWorkflowMachine).start();

    expect(actor.getSnapshot().value).toBe('draft');
    expect(actor.getSnapshot().context).toEqual({
      reviewNote: '',
      feedback: '',
      revision: 0,
    });

    actor.send({ type: 'UPDATE_NOTE', value: 'Too short' });
    actor.send({ type: 'SUBMIT' });
    expect(actor.getSnapshot().value).toBe('draft');

    actor.send({ type: 'UPDATE_NOTE', value: 'Ready for initial review' });
    actor.send({ type: 'SUBMIT' });
    expect(actor.getSnapshot().value).toBe('review');

    actor.send({ type: 'REQUEST_CHANGES', feedback: 'Add test results' });
    expect(actor.getSnapshot().value).toBe('draft');
    expect(actor.getSnapshot().context).toEqual({
      reviewNote: '',
      feedback: 'Add test results',
      revision: 1,
    });

    actor.send({ type: 'UPDATE_NOTE', value: 'Added test coverage results' });
    actor.send({ type: 'SUBMIT' });
    actor.send({ type: 'APPROVE' });
    expect(actor.getSnapshot().value).toBe('approved');
  });

  it('completes the review workflow in the panel UI', async () => {
    const user = userEvent.setup();
    render(
      <ProjectWorkflowPanel
        projectId="onboarding"
        projectName="Team onboarding"
      />,
    );

    expect(
      screen.getByRole('heading', { name: 'Workflow for Team onboarding' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Draft');

    const submitBtn = screen.getByRole('button', { name: 'Submit for review' });
    expect(submitBtn).toBeDisabled();

    await user.type(
      screen.getByLabelText('Review note'),
      'Completed all onboarding docs',
    );
    expect(submitBtn).toBeEnabled();
    await user.click(submitBtn);

    expect(screen.getByRole('status')).toHaveTextContent('In review');
    await user.click(screen.getByRole('button', { name: 'Approve' }));

    expect(screen.getByRole('status')).toHaveTextContent('Approved');
  });
});
