import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import App from '../App';

describe('ProjectHub routing', () => {
  it('navigates between Home, Projects, and project details via accessible links', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /ProjectHub/i }),
    ).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: /Main navigation/i });
    const projectsLink = nav.querySelector('a[href="/projects"]');
    expect(projectsLink).not.toBeNull();

    await user.click(
      screen.getByRole('link', { name: 'Projects' }),
    );

    expect(window.location.pathname).toBe('/projects');
    expect(
      await screen.findByRole('link', { name: 'Team onboarding' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Team onboarding' }));

    expect(window.location.pathname).toBe('/projects/onboarding');
    expect(
      await screen.findByRole('heading', { name: 'Team onboarding' }),
    ).toBeInTheDocument();
  });

  it('renders a 404 heading for unknown routes', () => {
    window.history.pushState({}, '', '/does-not-exist');
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /404|not found/i }),
    ).toBeInTheDocument();
  });
});
