import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { SizeTableWidget } from './size-table-widget';

const BOOTS = {
  type: 'table',
  settings: {
    columns: [
      { name: 'eu', label: 'EU' },
      { name: 'uk', label: 'UK' },
      { name: 'foot', label: 'Foot', unit: 'cm' },
    ],
    standard: ['41 | 7 | 26', '42 | 8 | 26.7', '43 | 9 | 27.3'],
  },
};

describe(SizeTableWidget, () => {
  it('marks this pair and the size of whoever looks at it', async () => {
    mountOnListing(SizeTableWidget, {
      says: { size: '43' },
      fields: { 'size-table': BOOTS },
      remembers: { measures: { foot: 26.4 } },
    });

    await expect
      .poll(readRows)
      .toEqual([
        'EU UK Foot cm',
        '41 7 26',
        '42 Your size 8 26.7',
        '43 This one 9 27.3',
      ]);
  });

  it('shows what a seller of rings wrote, in inches', async () => {
    mountOnListing(SizeTableWidget, {
      says: { rings: ['S | 48-52', 'M | 52-56'] },
      fields: {
        rings: {
          type: 'table',
          settings: {
            columns: [
              { name: 'size', label: 'Size' },
              { name: 'finger', label: 'Finger', unit: 'mm' },
            ],
          },
        },
      },
      options: { field: 'rings', note: 'Between two? Take the larger one' },
    });

    await userEvent.click(await screen.findByRole('radio', { name: 'in' }));

    await expect
      .poll(readRows)
      .toEqual(['Size Finger in', 'S 1.89–2.05', 'M 2.05–2.2']);
    expect(screen.getByText('Between two? Take the larger one')).toBeTruthy();
  });

  it('gives its place back without sizes', async () => {
    const { host } = mountOnListing(SizeTableWidget, { says: { size: 'M' } });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readRows = () => wordsOfAll(screen.queryAllByRole('row'));
});
