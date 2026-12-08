import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import App from '../App';

describe('ProjectHub quick view dialog', () => {
  it('closes on Escape and restores focus to the trigger button', async () => {
    const user = userEvent.setup();
    window.history.pushState({}, '', '/projects');
    render(<App />);

    const trigger = await screen.findByRole('button', {
      name: 'Quick view Team onboarding',
    });

    await user.click(trigger);

    const dialog = await screen.findByRole('dialog', {
      name: 'Team onboarding',
    });
    expect(dialog).toHaveTextContent('Iryna Kovalchuk');
    expect(dialog).toHaveTextContent('In progress');

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(trigger).toHaveFocus();
  });
});
