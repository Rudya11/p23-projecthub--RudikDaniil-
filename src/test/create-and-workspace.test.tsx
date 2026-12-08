import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import App from '../App';
import { SESSION_STORAGE_KEY } from '../features/auth/authService';

describe('Create project form and workspace controls', () => {
  it('validates, resets, creates a project into shared cache, and navigates to its detail page', async () => {
    sessionStorage.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({
        id: 'student-1',
        name: 'Alex Morgan',
        email: 'student@projecthub.dev',
      }),
    );

    const user = userEvent.setup();
    window.history.pushState({}, '', '/projects/new');
    render(<App />);

    const form = await screen.findByRole('form', { name: 'Create project' });
    expect(form).toBeInTheDocument();
    expect(screen.getByText('0 / 240')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Create project' }));

    expect(
      await screen.findByText('Name must be at least 3 characters'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Summary must be at least 10 characters'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Description must be at least 20 characters'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Owner must be at least 2 characters'),
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText('Name'), 'Ab');
    await user.click(screen.getByRole('button', { name: 'Reset form' }));
    expect(screen.getByLabelText('Name')).toHaveValue('');
    expect(
      screen.queryByText('Name must be at least 3 characters'),
    ).not.toBeInTheDocument();

    await user.type(screen.getByLabelText('Name'), '  Orbital Garden  ');
    await user.type(
      screen.getByLabelText('Summary'),
      'Automated hydroponics dashboard.',
    );
    await user.type(
      screen.getByLabelText('Description'),
      'Track nutrients, lighting schedules, and sensor telemetry.',
    );
    await user.type(screen.getByLabelText('Owner'), 'Ada Lovelace');
    await user.selectOptions(screen.getByLabelText('Status'), 'In progress');

    await user.click(screen.getByRole('button', { name: 'Create project' }));

    await waitFor(() => {
      expect(window.location.pathname).toBe('/projects/orbital-garden');
    });

    expect(
      await screen.findByRole('heading', { name: 'Orbital Garden' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument();
  });

  it('filters by status, toggles favorites, switches compact view, persists, and resets', async () => {
    const user = userEvent.setup();
    window.history.pushState({}, '', '/projects');
    render(<App />);

    await screen.findByRole('link', { name: 'Team onboarding' });

    const gridBtn = screen.getByRole('button', { name: 'Grid view' });
    const compactBtn = screen.getByRole('button', { name: 'Compact view' });
    expect(gridBtn).toHaveAttribute('aria-pressed', 'true');
    expect(compactBtn).toHaveAttribute('aria-pressed', 'false');

    await user.click(compactBtn);
    expect(compactBtn).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('list', { name: 'Compact project list' }),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', {
        name: 'Add Team onboarding to favorites',
      }),
    );
    expect(screen.getByText('1 favorite')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Show favorites only' }),
    );
    expect(
      screen.getByRole('link', { name: 'Team onboarding' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'Design tokens audit' }),
    ).not.toBeInTheDocument();

    const stored = JSON.parse(
      localStorage.getItem('projecthub-workspace') ?? '{}',
    );
    expect(stored.state.favoriteIds).toEqual(['onboarding']);
    expect(stored.state.viewMode).toBe('compact');
    expect(stored.state.favoritesOnly).toBe(true);

    await user.click(screen.getByRole('button', { name: 'Reset workspace' }));
    expect(screen.getByText('0 favorites')).toBeInTheDocument();
    expect(
      screen.getByRole('list', { name: 'Project grid' }),
    ).toBeInTheDocument();
  });
});
