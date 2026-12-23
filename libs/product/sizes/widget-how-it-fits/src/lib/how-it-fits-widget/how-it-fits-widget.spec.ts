import { screen } from '@testing-library/dom';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { HowItFitsWidget } from './how-it-fits-widget';

const sizes = (standard: readonly string[]) => ({
  'size-table': {
    type: 'table',
    settings: {
      columns: [
        { name: 'size', label: 'Size' },
        { name: 'length', label: 'Length', unit: 'cm' },
      ],
      standard,
    },
  },
});

describe(HowItFitsWidget, () => {
  it('tells somebody with size 42 to take 43 when it runs small', async () => {
    const { read } = mountOnListing(HowItFitsWidget, {
      says: { 'fits-like': 'Smaller' },
      fields: sizes(['41 | 26', '42 | 26.7', '43 | 27.3']),
      remembers: { 'usual-sizes': { thing: '42' } },
    });

    await expect.poll(read).toContain('Take 43 instead of your usual 42');
    expect(
      screen.getByText('Smaller').closest('li')?.getAttribute('aria-current'),
    ).toBe('true');
  });

  it('knows when there is no size left for somebody', async () => {
    const { read } = mountOnListing(HowItFitsWidget, {
      says: { 'fits-like': 'Smaller' },
      fields: sizes(['41 | 26', '42 | 26.7']),
      remembers: { 'usual-sizes': { thing: '42' } },
    });

    await expect.poll(read).toContain('In your size, this one won’t fit');
  });

  it('shows the dogs that wear a coat, with words of its own', async () => {
    const { read } = mountOnListing(HowItFitsWidget, {
      says: {
        cut: 'Roomy',
        dogs: ['Beagle | 38 | M', 'Whippet | 52 | L'],
      },
      fields: {
        dogs: {
          type: 'table',
          settings: {
            columns: [
              { name: 'who', label: 'Dog' },
              { name: 'back', label: 'Back', type: 'number', unit: 'cm' },
              { name: 'wears', label: 'Wears' },
            ],
          },
        },
      },
      options: {
        fit: 'cut',
        people: 'dogs',
        words: [
          { name: 'Snug', takes: 0 },
          { name: 'Roomy', takes: -1 },
        ],
      },
    });

    await expect.poll(read).toContain('Take a smaller size than usual');
    expect(wordsOfAll(screen.getAllByRole('listitem').slice(-2))).toEqual([
      'Dog Beagle Back 38 cm Wears M',
      'Dog Whippet Back 52 cm Wears L',
    ]);
  });

  it('gives its place back when nobody says how it fits', async () => {
    const { host } = mountOnListing(HowItFitsWidget, {
      says: { 'fits-like': 'Nice' },
    });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
