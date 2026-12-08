import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';

import App from '../App';
import { mockProjects, server } from './server';

describe('ProjectHub projects catalog', () => {
  it('shows loading state and then renders server projects', async () => {
    window.history.pushState({}, '', '/projects');
    render(<App />);

    expect(screen.getByRole('status')).toHaveTextContent(/Loading projects/i);

    expect(
      await screen.findByRole('link', { name: 'Team onboarding' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Design tokens audit' }),
    ).toBeInTheDocument();
  });

  it('shows an accessible error on failure and recovers on retry', async () => {
    let shouldFail = true;
    server.use(
      http.get('/projects.json', () => {
        if (shouldFail) {
          return new HttpResponse(null, { status: 500 });
        }
        return HttpResponse.json(mockProjects);
      }),
    );

    const user = userEvent.setup();
    window.history.pushState({}, '', '/projects');
    render(<App />);

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/failed/i);

    shouldFail = false;
    await user.click(screen.getByRole('button', { name: /Try again|Retry/i }));

    expect(
      await screen.findByRole('link', { name: 'Team onboarding' }),
    ).toBeInTheDocument();
  });
});
