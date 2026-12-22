import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { GalleryFirst } from './gallery-first';

describe(GalleryFirst, () => {
  it('places every slot once', async () => {
    mountTemplate(GalleryFirst, 'details');

    await expect
      .poll(readPlaced)
      .toEqual(['media', 'summary', 'actions', 'main', 'side', 'related']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(GalleryFirst, 'details', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('lets the bar scroll away', async () => {
    mountTemplate(GalleryFirst, 'details', { options: { stickyBar: false } });

    const host = (await screen.findByText('the summary')).closest(
      'layout-details-gallery-first',
    );

    await expect.poll(() => host?.className).toBe('');
  });
});
