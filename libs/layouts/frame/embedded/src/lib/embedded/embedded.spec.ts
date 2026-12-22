import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Embedded } from './embedded';

describe(Embedded, () => {
  it('places every slot once', async () => {
    mountTemplate(Embedded, 'frame');

    await expect
      .poll(readPlaced)
      .toEqual(['header', 'navigation', 'main', 'aside', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Embedded, 'frame', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('shows the menu as a row', async () => {
    mountTemplate(Embedded, 'frame', { options: { menu: 'row' } });

    const menu = await screen.findByRole('navigation', { name: 'Main menu' });
    expect(menu.textContent).toBe('the navigation');
    expect(screen.queryByText('Menu')).toBeNull();
  });
});
