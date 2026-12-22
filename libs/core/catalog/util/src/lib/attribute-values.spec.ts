import { ListingType } from '@marketplace/core/configuration/util';
import {
  cardAttributes,
  groupAttributes,
  numberIn,
  rowsIn,
  textsIn,
} from './attribute-values';

const apartment: ListingType = {
  label: 'Apartment',
  attributes: [
    { name: 'rooms', label: 'Rooms', type: 'number', onCard: true },
    { name: 'heating', label: 'Heating', type: 'text', group: 'Energy' },
    { name: 'balcony', label: 'Balcony', type: 'yes-or-no', onCard: true },
    { name: 'energy', label: 'Class', type: 'text', group: 'Energy' },
    { name: 'area', label: 'Area', type: 'number', onCard: true },
  ],
};

describe(groupAttributes, () => {
  it('puts attributes of the same group together', () => {
    const values = { rooms: 3, heating: 'Gas', energy: 'B' };

    expect(groupAttributes(apartment, values)).toEqual([
      { label: undefined, attributes: [expect.objectContaining({ value: 3 })] },
      {
        label: 'Energy',
        attributes: [
          expect.objectContaining({ value: 'Gas' }),
          expect.objectContaining({ value: 'B' }),
        ],
      },
    ]);
  });

  it('leaves out a group without values', () => {
    expect(groupAttributes(apartment, { rooms: 0, heating: '' })).toEqual([
      expect.objectContaining({ label: undefined }),
    ]);
  });
});

describe(cardAttributes, () => {
  it('takes the first ones that say something', () => {
    const values = { balcony: false, area: 82, heating: 'Gas' };

    const names = cardAttributes(apartment, values, 1).map(
      ({ attribute }) => attribute.name,
    );

    expect(names).toEqual(['balcony']);
  });
});

describe(numberIn, () => {
  it('finds the amount of a price', () => {
    expect(numberIn({ amount: 12.5, currency: 'EUR' })).toBe(12.5);
  });
});

describe(rowsIn, () => {
  it('splits every line into its cells', () => {
    expect(rowsIn(['2024-03-01 | New brakes', '2023-02-11|Oil'])).toEqual([
      ['2024-03-01', 'New brakes'],
      ['2023-02-11', 'Oil'],
    ]);
  });
});

describe(textsIn, () => {
  it('leaves out what says nothing', () => {
    expect(textsIn(['Oak', ' ', null, 'Steel'])).toEqual(['Oak', 'Steel']);
  });

  it('takes a single text for a list of one', () => {
    expect(textsIn('Oak')).toEqual(['Oak']);
  });

  it('is empty without an answer', () => {
    expect(textsIn(undefined)).toEqual([]);
  });
});
