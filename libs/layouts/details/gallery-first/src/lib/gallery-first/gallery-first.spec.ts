import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { GalleryFirst } from './gallery-first';

describe(GalleryFirst, () => {
  it('keeps the bar in view where a market wants that', async () => {
    mountTemplate(GalleryFirst, 'details', { options: { stickyBar: true } });

    const host = (await screen.findByText('the summary')).closest(
      'layout-details-gallery-first',
    );

    await expect.poll(() => host?.className).toBe('sticky');
  });
});
