import { mountOnListing } from '@marketplace/product/basics/testing';
import { HeadlineNumberWidget } from './headline-number-widget';

describe(HeadlineNumberWidget, () => {
  it('says how a camera compares to others', async () => {
    const { host, read } = mountOnListing(HeadlineNumberWidget, {
      says: { pixels: 45, weight: { value: 450, unit: 'g' } },
      fields: { pixels: { label: 'Resolution', unit: 'MP' } },
      options: {
        numbers: [
          { field: 'pixels', usual: 24, better: 'more' },
          { field: 'weight', name: 'Weight', usual: 600, better: 'more' },
        ],
      },
    });

    await expect
      .poll(read)
      .toBe(
        'Resolution 45 MP 88% more than usual 24 MP Weight 450 g 25% less than usual 600 g',
      );
    expect(host.querySelectorAll('.good')).toHaveLength(1);
    expect(host.querySelectorAll('.bad')).toHaveLength(1);
  });

  it('only shows how many copies there are of a print', async () => {
    const { read } = mountOnListing(HeadlineNumberWidget, {
      says: { edition: 25 },
      options: { numbers: [{ field: 'edition', name: 'Copies in the world' }] },
    });

    await expect.poll(read).toBe('Copies in the world 25');
  });

  it('gives its place back without a number', async () => {
    const { host } = mountOnListing(HeadlineNumberWidget, {
      says: { edition: 'Open' },
      options: { numbers: [{ field: 'edition' }] },
    });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
