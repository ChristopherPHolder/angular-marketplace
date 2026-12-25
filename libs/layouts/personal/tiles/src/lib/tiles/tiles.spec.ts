import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Tiles } from './tiles';

describe(Tiles, () => {
  it('puts the page above the tiles', async () => {
    mountTemplate(Tiles, 'personal', { options: { mainFirst: true } });

    const host = (await screen.findByText('the main')).closest(
      'layout-personal-tiles',
    );

    await expect.poll(() => host?.className).toBe('main-first');
  });
});
