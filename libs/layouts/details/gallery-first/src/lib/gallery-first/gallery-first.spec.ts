import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { GalleryFirst } from './gallery-first';

describe(GalleryFirst, () => {
  it('lets the bar scroll away', async () => {
    mountTemplate(GalleryFirst, 'details', { options: { stickyBar: false } });

    const host = (await screen.findByText('the summary')).closest(
      'layout-details-gallery-first',
    );

    await expect.poll(() => host?.className).toBe('');
  });
});
