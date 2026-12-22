import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { ShopWindow } from './shop-window';

describe(ShopWindow, () => {
  it('places every slot once', async () => {
    mountTemplate(ShopWindow, 'landing');

    await expect.poll(readPlaced).toEqual(['hero', 'main', 'extra', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(ShopWindow, 'landing', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('keeps the height and the place a market chose', async () => {
    mountTemplate(ShopWindow, 'landing', {
      options: { heroHeight: 'full', extra: 'beside' },
    });

    const host = (await screen.findByText('the hero')).closest<HTMLElement>(
      'layout-landing-shop-window',
    );

    await expect
      .poll(() => host?.dataset)
      .toMatchObject({ heroHeight: 'full', extra: 'beside' });
  });
});
