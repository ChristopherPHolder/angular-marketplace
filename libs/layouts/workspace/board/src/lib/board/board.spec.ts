import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Board } from './board';

describe(Board, () => {
  it('opens the details', async () => {
    mountTemplate(Board, 'workspace');
    const button = await screen.findByRole('button', { name: 'Details' });
    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('false');

    await userEvent.click(button);

    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('the detail').closest('[inert]')).toBeNull();
  });
});
