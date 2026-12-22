import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { SideSheet } from './side-sheet';

describe(SideSheet, () => {
  it('places every slot once', async () => {
    mountTemplate(SideSheet, 'checkout');

    await expect
      .poll(readPlaced)
      .toEqual(['trust', 'progress', 'main', 'summary']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(SideSheet, 'checkout', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('grows to the full height and back', async () => {
    mountTemplate(SideSheet, 'checkout', { options: { tall: true } });
    const grip = await screen.findByRole('button', { name: 'Full height' });
    await expect.poll(() => grip.getAttribute('aria-expanded')).toBe('true');

    await userEvent.click(grip);

    await expect.poll(() => grip.getAttribute('aria-expanded')).toBe('false');
  });
});
