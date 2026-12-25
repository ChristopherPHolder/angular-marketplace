import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { ShopWindow } from './shop-window';

describe(ShopWindow, () => {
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
