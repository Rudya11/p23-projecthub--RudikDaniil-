import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { ProjectAnalyticsView } from '../pages/ProjectAnalyticsPage';
import { mockProjects } from './server';

describe('ProjectAnalyticsView', () => {
  it('summarizes counts and filters case-insensitively by name and owner', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ProjectAnalyticsView projects={mockProjects} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Projects analytics' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Showing 3 of 3 projects')).toBeInTheDocument();

    const filterInput = screen.getByLabelText('Filter analytics');
    await user.type(filterInput, 'iryna');

    expect(await screen.findByText('Showing 1 of 3 projects')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Team onboarding' })).toBeInTheDocument();

    await user.clear(filterInput);
    await user.type(filterInput, 'nonexistent query');

    expect(
      await screen.findByRole('heading', { name: 'No projects match' }),
    ).toBeInTheDocument();
  });
});
