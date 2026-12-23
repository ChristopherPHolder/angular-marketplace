import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  readAnswer,
} from '@marketplace/product/basics/testing';
import { SizeFinderWidget } from './size-finder-widget';

const sizes = (columns: readonly object[], standard: readonly string[]) => ({
  'size-table': {
    type: 'table',
    settings: {
      columns: [{ name: 'size', label: 'Size' }, ...columns],
      standard,
    },
  },
});
const JACKET = sizes(
  [
    { name: 'chest', label: 'Chest', unit: 'cm' },
    { name: 'waist', label: 'Waist', unit: 'cm' },
  ],
  ['S | 86-94 | 70-78', 'M | 94-102 | 78-86', 'L | 102-110 | 86-94'],
);

describe(SizeFinderWidget, () => {
  it('finds a jacket, and knows where it is loose', async () => {
    const { recall } = mountOnListing(SizeFinderWidget, { fields: JACKET });

    await measure('Chest', '98');
    await measure('Waist', '74');

    await expect
      .poll(readAnswer)
      .toBe('Take size M Chest: just right Waist: loose');
    expect(recall('measures')).toEqual({ chest: 98, waist: 74 });
  });

  it('takes the next one for people who like it loose', async () => {
    mountOnListing(SizeFinderWidget, {
      fields: JACKET,
      remembers: { measures: { chest: 101 } },
    });
    await expect
      .poll(readAnswer)
      .toBe('Take size M You are close to L. Try both if you can');

    await userEvent.click(screen.getByRole('radio', { name: 'Loose' }));

    await expect
      .poll(readAnswer)
      .toBe('Take size L You are close to M. Try both if you can');
  });

  it('is honest about a collar for a very large dog', async () => {
    mountOnListing(SizeFinderWidget, {
      market: { language: 'en-US' },
      fields: sizes(
        [{ name: 'neck', label: 'Neck', unit: 'cm' }],
        ['S | 30-38', 'M | 38-46'],
      ),
      options: { asksWish: false, linksToPage: false },
    });

    await measure('Neck', '25');

    await expect
      .poll(readAnswer)
      .toBe('Even the largest size is too small for you');
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.queryByRole('radio', { name: 'Loose' })).toBeNull();
  });

  it('gives its place back where nothing can be measured', async () => {
    const { host } = mountOnListing(SizeFinderWidget, {
      fields: sizes([{ name: 'us', label: 'US' }], ['M | 8']),
    });

    await expect.poll(() => host.hidden).toBe(true);
  });

  async function measure(name: string, value: string) {
    const field = await screen.findByRole('textbox', {
      name: new RegExp(`^${name}`),
    });
    await userEvent.clear(field);
    await userEvent.type(field, `${value}{Tab}`);
  }
});
