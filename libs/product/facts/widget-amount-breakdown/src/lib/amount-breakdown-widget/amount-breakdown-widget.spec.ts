import { screen } from '@testing-library/dom';
import {
  mountOnListing,
  wordsOfAll,
} from '@marketplace/product/basics/testing';
import { AmountBreakdownWidget } from './amount-breakdown-widget';

describe(AmountBreakdownWidget, () => {
  it('knows how much wool there is in a coat', async () => {
    mountOnListing(AmountBreakdownWidget, {
      says: {
        'made-of': [
          { name: 'Polyamide', share: 15 },
          { name: 'Wool', share: 80 },
        ],
        weight: 1500,
      },
      fields: { weight: { unit: 'g' } },
      options: { whole: 'weight' },
    });

    expect(await readParts()).toEqual([
      'Wool 80% 1,200 g',
      'Polyamide 15% 225 g',
      'Not named 5% 75 g',
    ]);
  });

  it('works out the shares of what a room costs', async () => {
    mountOnListing(AmountBreakdownWidget, {
      says: {
        costs: ['Rent | 750 money', 'Heating | 200', 'Bins | 25', 'TV | 25'],
      },
      fields: {
        costs: {
          type: 'table',
          settings: {
            columns: [
              { label: 'What' },
              { label: 'How much', type: 'number', unit: 'money' },
            ],
          },
        },
      },
      options: { field: 'costs' },
    });

    expect(await readParts()).toEqual([
      'Rent 75% €750',
      'Heating 20% €200',
      'Others 5% €50 Show these 2 Bins 2.5% TV 2.5%',
    ]);
  });

  it('gives its place back when nobody said what it is made of', async () => {
    const { host } = mountOnListing(AmountBreakdownWidget, {
      says: { 'made-of': [] },
    });

    await expect.poll(() => host.hidden).toBe(true);
  });

  const readParts = async () =>
    wordsOfAll(await screen.findAllByRole('listitem'));
});
