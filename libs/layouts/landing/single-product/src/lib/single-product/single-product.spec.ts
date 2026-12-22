import { screen } from '@testing-library/dom';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { SingleProduct } from './single-product';

describe(SingleProduct, () => {
  it('places every slot once', async () => {
    mountTemplate(SingleProduct, 'landing');

    await expect.poll(readPlaced).toEqual(['hero', 'main', 'extra', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(SingleProduct, 'landing', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('unfolds the details from the start', async () => {
    mountTemplate(SingleProduct, 'landing', { options: { details: 'open' } });

    const details = await screen.findByRole<HTMLDetailsElement>('group');

    await expect.poll(() => details.open).toBe(true);
  });
});
