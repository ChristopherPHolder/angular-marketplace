import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { CompareWithMineWidget } from './compare-with-mine-widget';

const measured = (columns: readonly object[]) => ({
  measured: {
    type: 'table',
    settings: { columns: [{ name: 'size', label: 'Size' }, ...columns] },
  },
});

describe(CompareWithMineWidget, () => {
  it('finds the shirt that is most like a favourite one', async () => {
    const { recall } = mountOnListing(CompareWithMineWidget, {
      says: { measured: ['S | 50 | 68', 'M | 54 | 70', 'L | 58 | 73'] },
      fields: measured([
        { name: 'across', label: 'Across', unit: 'cm' },
        { name: 'long', label: 'Length', unit: 'cm' },
      ]),
    });

    await measure('Across', '54.5');
    await measure('Length', '73');

    await expect
      .poll(readSizes)
      .toEqual([
        'M Closest to yours Across the same Length 3 cm less',
        'L Across 3.5 cm more Length the same',
        'S Across 4.5 cm less Length 5 cm less',
      ]);
    expect(recall('one-i-like')).toEqual({ across: 54.5, long: 73 });
    expect(recall('measures')).toBeUndefined();
  });

  it('compares a ski in inches, and only what somebody measured', async () => {
    mountOnListing(CompareWithMineWidget, {
      market: { language: 'en-US' },
      says: { measured: ['165 | 165 | 7.8', '172 | 172 | 8'] },
      fields: measured([
        { name: 'ski', label: 'Ski', unit: 'cm' },
        { name: 'middle', label: 'Middle', unit: 'cm' },
      ]),
    });

    await measure('Ski', '68');

    await expect
      .poll(readSizes)
      .toEqual(['172 Closest to yours Ski the same', '165 Ski 3.04 in less']);
  });

  it('gives its place back when nobody measured it', async () => {
    const { host } = mountOnListing(CompareWithMineWidget);

    await expect.poll(() => host.hidden).toBe(true);
  });

  async function measure(name: string, value: string) {
    const field = await screen.findByRole('textbox', {
      name: new RegExp(`^${name}`),
    });
    await userEvent.type(field, `${value}{Tab}`);
  }

  const readSizes = () => wordsOfAll(screen.queryAllByRole('listitem'));
});
