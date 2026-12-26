import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { SingleProduct } from './single-product';

describe(SingleProduct, () => {
  it('unfolds the details from the start', async () => {
    mountTemplate(SingleProduct, 'landing', { options: { details: 'open' } });

    const details = await screen.findByRole<HTMLDetailsElement>('group');

    await expect.poll(() => details.open).toBe(true);
  });
});
