import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Board } from './board';

describe(Board, () => {
  it('places every slot once', async () => {
    mountTemplate(Board, 'workspace');

    await expect
      .poll(readPlaced)
      .toEqual(['toolbar', 'navigation', 'main', 'detail']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Board, 'workspace', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('opens the details', async () => {
    mountTemplate(Board, 'workspace');
    const button = await screen.findByRole('button', { name: 'Details' });
    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('false');

    await userEvent.click(button);

    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByText('the detail').closest('[inert]')).toBeNull();
  });
});
