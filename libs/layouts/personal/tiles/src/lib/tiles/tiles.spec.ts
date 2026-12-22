import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { Tiles } from './tiles';

describe(Tiles, () => {
  it('places every slot once', async () => {
    mountTemplate(Tiles, 'personal');

    await expect
      .poll(readPlaced)
      .toEqual(['header', 'navigation', 'side', 'main']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(Tiles, 'personal', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('puts the page above the tiles', async () => {
    mountTemplate(Tiles, 'personal', { options: { mainFirst: true } });

    const host = (await screen.findByText('the main')).closest(
      'layout-personal-tiles',
    );

    await expect.poll(() => host?.className).toBe('main-first');
  });
});
