import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { SideMenu } from './side-menu';

describe(SideMenu, () => {
  it('places every slot once', async () => {
    mountTemplate(SideMenu, 'frame');

    await expect
      .poll(readPlaced)
      .toEqual(['header', 'navigation', 'footer', 'main', 'aside']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(SideMenu, 'frame', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('starts folded and unfolds with the button', async () => {
    mountTemplate(SideMenu, 'frame', { options: { folded: true } });
    const button = await screen.findByRole('button', { name: 'Show the menu' });

    await userEvent.click(button);

    await expect
      .poll(() => button.getAttribute('aria-label'))
      .toBe('Fold the menu');
    expect(button.getAttribute('aria-expanded')).toBe('true');
  });

  it('folds with Ctrl+B', async () => {
    mountTemplate(SideMenu, 'frame');
    const button = await screen.findByRole('button', { name: 'Fold the menu' });

    await userEvent.keyboard('{Control>}b{/Control}');

    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('false');
  });
});
