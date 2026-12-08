import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import App from '../App';

describe('ProjectHub authentication flow', () => {
  it('redirects an anonymous guest to login and returns to the requested route after sign-in', async () => {
    const user = userEvent.setup();
    window.history.pushState({}, '', '/projects/new');
    render(<App />);

    expect(screen.getByRole('status')).toHaveTextContent(/Checking session/i);

    expect(
      await screen.findByRole('heading', { name: 'Sign in' }),
    ).toBeInTheDocument();
    expect(window.location.pathname).toBe('/login');
    expect(
      new URLSearchParams(window.location.search).get('returnTo'),
    ).toBe('/projects/new');

    await user.type(screen.getByLabelText('Email'), 'student@projecthub.dev');
    await user.type(screen.getByLabelText('Password'), 'projecthub');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() => {
      expect(window.location.pathname).toBe('/projects/new');
    });

    expect(
      await screen.findByRole('form', { name: 'Create project' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Alex Morgan')).toBeInTheDocument();
  });
});
