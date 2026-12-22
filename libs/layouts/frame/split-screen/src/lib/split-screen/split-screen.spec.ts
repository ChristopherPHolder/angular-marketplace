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
    mountTemplate(SplitScreen, 'frame');

    await expect
      .poll(readPlaced)
      .toEqual(['header', 'navigation', 'main', 'footer', 'aside']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(SplitScreen, 'frame', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('starts at the chosen share and moves with the arrow keys', async () => {
    mountTemplate(SplitScreen, 'frame', { options: { share: 40 } });
    const line = await screen.findByRole('separator');
    await expect.poll(() => line.getAttribute('aria-valuenow')).toBe('40');

    line.focus();
    await userEvent.keyboard('{ArrowRight}');

    await expect.poll(() => line.getAttribute('aria-valuenow')).toBe('45');
  });

  it('follows the arrow when people read from right to left', async () => {
    document.body.dir = 'rtl';
    onTestFinished(() => document.body.removeAttribute('dir'));
    mountTemplate(SplitScreen, 'frame');
    const line = await screen.findByRole('separator');

    line.focus();
    await userEvent.keyboard('{ArrowRight}');

    await expect.poll(() => line.getAttribute('aria-valuenow')).toBe('45');
  });

  it('has no line to drag without a second half', async () => {
    mountTemplate(SplitScreen, 'frame', { filled: ['main'] });

    await screen.findByRole('main');

    expect(screen.queryByRole('separator')).toBeNull();
  });
});
