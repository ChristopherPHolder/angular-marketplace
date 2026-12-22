import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { SplitScreen } from './split-screen';

describe(SplitScreen, () => {
  it('places every slot once', async () => {
    mountTemplate(SplitScreen, 'details');

    await expect
      .poll(readPlaced)
      .toEqual(['media', 'summary', 'main', 'side', 'related', 'actions']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(SplitScreen, 'details', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('gives the pictures the whole screen and takes it back', async () => {
    mountTemplate(SplitScreen, 'details');
    const button = await screen.findByRole('button', {
      name: 'Larger pictures',
    });

    await userEvent.click(button);
    await expect.poll(() => button.getAttribute('aria-pressed')).toBe('true');

    await userEvent.click(button);
    await expect.poll(() => button.getAttribute('aria-pressed')).toBe('false');
  });
});
